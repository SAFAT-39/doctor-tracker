import mongoose from "mongoose";
import { env } from "./env.js";

let connecting: Promise<unknown> | undefined;

// Safe to call on every request: the connection is opened once and then reused.
export async function connectDatabase() {
  if (mongoose.connection.readyState === mongoose.ConnectionStates.connected) return;
  connecting ??= mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  try {
    await connecting;
  } finally {
    // After a failure or a dropped connection, the next call tries again.
    connecting = undefined;
  }
}
