import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { HttpError } from "../../utils/http-error.js";
import { User } from "./user.model.js";

export const SESSION_HOURS = 8;

// Compared against when the email is unknown, so response time does not reveal which emails exist.
const dummyHash = bcrypt.hashSync("no-such-user", 12);

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email }).select("+passwordHash").lean();
  const valid = await bcrypt.compare(password, user?.passwordHash ?? dummyHash);
  if (!user || !valid) throw new HttpError(401, "Invalid email or password");

  const authUser: AuthUser = { id: user._id.toString(), email: user.email, role: user.role };
  const token = jwt.sign(authUser, env.JWT_SECRET, { expiresIn: `${SESSION_HOURS}h` });
  return { user: authUser, token };
}

export function verifyToken(token: string): AuthUser {
  try {
    const { id, email, role } = jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] }) as AuthUser;
    return { id, email, role };
  } catch {
    throw new HttpError(401, "Session expired, please log in again");
  }
}
