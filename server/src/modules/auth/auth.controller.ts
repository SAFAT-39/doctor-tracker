import type { CookieOptions, RequestHandler } from "express";
import { z } from "zod";
import { env } from "../../config/env.js";
import { AUTH_COOKIE } from "../../middleware/auth.js";
import { email } from "../../utils/schemas.js";
import { login, SESSION_HOURS } from "./auth.service.js";

const loginSchema = z.object({ email, password: z.string().min(1).max(100) });

// httpOnly hides the token from page scripts; sameSite blocks it on cross-site POSTs.
const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: env.NODE_ENV === "production",
  path: "/",
};

export const loginHandler: RequestHandler = async (req, res) => {
  const body = loginSchema.parse(req.body);
  const { user, token } = await login(body.email, body.password);
  res.cookie(AUTH_COOKIE, token, { ...cookieOptions, maxAge: SESSION_HOURS * 60 * 60 * 1000 });
  res.json({ user });
};

export const logoutHandler: RequestHandler = (_req, res) => {
  res.clearCookie(AUTH_COOKIE, cookieOptions);
  res.status(204).end();
};

export const meHandler: RequestHandler = (_req, res) => {
  res.json({ user: res.locals.user });
};
