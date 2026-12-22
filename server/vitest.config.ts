import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // A separate database that the tests are free to drop.
    env: {
      NODE_ENV: "test",
      MONGODB_URI: "mongodb://127.0.0.1:27017/doctor_tracker_test",
      JWT_SECRET: "test-only-secret-that-is-at-least-32-characters",
    },
  },
});
