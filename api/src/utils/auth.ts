// Login check. The website sends the Better Auth token in "Authorization: Bearer <token>".
// We check the signature with the public keys of the website, so nobody can fake it.
import { createRemoteJWKSet, jwtVerify } from "jose";
import { ObjectId } from "mongodb";
import type { NextFunction, Request, Response } from "express";
import { config } from "../config.ts";
import { db } from "../db.ts";
import { AppError } from "./appError.ts";

export type Role = "CUSTOMER" | "OPERATOR" | "ADMIN";
export type AuthUser = { id: string; role: Role; name: string; email: string; phone: string };

const keys = createRemoteJWKSet(new URL("/api/auth/jwks", config.clientUrl));

// The logged-in user of this request (set by login)
export const who = (res: Response) => res.locals.user as AuthUser;

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization ?? "";
  if (!header.startsWith("Bearer ")) throw new AppError(401, "Please log in");
  let id = "";
  try {
    const { payload } = await jwtVerify(header.slice(7), keys, { issuer: config.clientUrl, audience: config.clientUrl });
    id = String(payload.sub);
  } catch {
    throw new AppError(401, "Your login is not valid. Please log in again");
  }

  // The token can be up to 15 minutes old, so we load the user again: the role and the active status come from the database.
  const user = /^[a-f0-9]{24}$/i.test(id) ? await db.collection("user").findOne({ _id: new ObjectId(id) }) : null;
  if (!user) throw new AppError(401, "Your login is not valid. Please log in again");
  if (user.banned) throw new AppError(403, "This account is disabled");

  res.locals.user = {
    id,
    role: String(user.role ?? "CUSTOMER").toUpperCase() as Role,
    name: String(user.name ?? ""),
    email: String(user.email ?? ""),
    phone: String(user.phone ?? ""),
  } satisfies AuthUser;
  next();
};

// Use after login: only these roles may continue
export const allow = (...roles: Role[]) => (_req: Request, res: Response, next: NextFunction) => {
  if (!roles.includes(who(res).role)) throw new AppError(403, "You are not allowed to do this");
  next();
};
