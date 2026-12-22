import type { RequestHandler } from "express";
import { verifyToken } from "../modules/auth/auth.service.js";
import { HttpError } from "../utils/http-error.js";

export const AUTH_COOKIE = "token";

export const requireAuth: RequestHandler = (req, res, next) => {
  const token: unknown = req.cookies[AUTH_COOKIE];
  if (typeof token !== "string") throw new HttpError(401, "Please log in");
  res.locals.user = verifyToken(token);
  next();
};

export const requireRole =
  (role: string): RequestHandler =>
  (_req, res, next) => {
    if (res.locals.user?.role !== role) throw new HttpError(403, "You do not have access");
    next();
  };
