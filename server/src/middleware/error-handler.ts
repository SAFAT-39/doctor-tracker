import type { ErrorRequestHandler, RequestHandler } from "express";
import { z } from "zod";
import { HttpError } from "../utils/http-error.js";

export const notFound: RequestHandler = (req) => {
  throw new HttpError(404, `Route ${req.method} ${req.path} not found`);
};

// Express 5 forwards errors thrown in async handlers here, so controllers need no try/catch.
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof z.ZodError) {
    res.status(400).json({
      message: "Validation failed",
      errors: error.issues.map((issue) => ({ field: issue.path.join("."), message: issue.message })),
    });
    return;
  }
  if (error instanceof HttpError) {
    res.status(error.status).json({ message: error.message });
    return;
  }
  // MongoDB's duplicate key code, raised by unique indexes.
  if (error?.code === 11000) {
    res.status(409).json({ message: "A record with this email already exists" });
    return;
  }
  if (error?.type === "entity.parse.failed") {
    res.status(400).json({ message: "Request body is not valid JSON" });
    return;
  }
  console.error(error);
  res.status(500).json({ message: "Something went wrong" });
};
