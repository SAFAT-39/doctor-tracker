import { app } from "./app.js";
import { env } from "./config/env.js";

app.listen(env.port, (error) => {
  if (error) throw error;
  console.log(`API listening on port ${env.port}`);
});
