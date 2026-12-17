import { AppError } from "./appError.ts";

export const text = (value: unknown, field: string) => {
  if (typeof value !== "string" || !value.trim()) throw new AppError(400, `${field} is required`);
  return value.trim();
};

export const positive = (value: unknown, field: string) => {
  if (typeof value !== "number" || !(value > 0)) throw new AppError(400, `${field} must be more than 0`);
  return value;
};
