import app from "./app.js";

import { env } from "./config/env.js";

import {
  connectDatabase,
  disconnectDatabase
} from "./config/database.js";

let server;

async function startServer() {
  try {
    await connectDatabase();

    server = app.listen(env.port, () => {
      console.log(
        `OneForAll API running at http://localhost:${env.port}`
      );

      console.log(
        `Health check: http://localhost:${env.port}/api/v1/health`
      );
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down...`);

  if (server) {
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  } else {
    await disconnectDatabase();
    process.exit(0);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();