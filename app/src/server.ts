import app from "./app.js";
import { config } from "./config.js";
import { checkDb, closeDb } from "./db.js";

await checkDb();
const server = app.listen(config.PORT, () => {
  console.log(`Server listening on port ${config.PORT}`);
});

function shutdown() {
  server.close(async (error) => {
    if (error) {
      console.error("Could not close the HTTP server:", error);
      process.exitCode = 1;
      return;
    }

    await closeDb();
  });
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
