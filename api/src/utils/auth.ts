// Login check. The website sends the Better Auth token in "Authorization: Bearer <token>".
// We check the signature with the public keys of the website, so nobody can fake it.
import { createRemoteJWKSet, jwtVerify } from "jose";
import type { NextFunction, Request, Response } from "express";
import { config } from "../config.ts";
import { AppError } from "./appError.ts";

export type Role = "CUSTOMER" | "OPERATOR" | "ADMIN";
export type AuthUser = { id: string; role: Role; name: string; email: string; phone: string };

const keys = createRemoteJWKSet(new URL("/api/auth/jwks", config.clientUrl));

// The logged-in user of this request (set by login)
export const who = (res: Response) => res.locals.user as AuthUser;

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization ?? "";
  if (!header.startsWith("Bearer ")) throw new AppError(401, "Please log in");
  try {
    const { payload } = await jwtVerify(header.slice(7), keys, { issuer: config.clientUrl, audience: config.clientUrl });
    res.locals.user = {
      id: String(payload.sub),
      role: (payload.role as Role) ?? "CUSTOMER",
      name: String(payload.name ?? ""),
      email: String(payload.email ?? ""),
      phone: String(payload.phone ?? ""),
    } satisfies AuthUser;
  } catch {
    throw new AppError(401, "Your login is not valid. Please log in again");
  }
  next();
};

// Use after login: only these roles may continue
export const allow = (...roles: Role[]) => (_req: Request, res: Response, next: NextFunction) => {
  if (!roles.includes(who(res).role)) throw new AppError(403, "You are not allowed to do this");
  next();
};
