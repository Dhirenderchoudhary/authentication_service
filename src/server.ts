import http from "node:http";
import "dotenv/config";
import { createApplication } from "./app/application";

async function main() {
  try {
    const server = http.createServer(createApplication());
    const PORT = process.env.PORT || 8080;
    server.listen(PORT, () => {
      console.info(`Authentication Service is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting Authentication Service:", error);
    process.exit(1);
  }
}

main();
