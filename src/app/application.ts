import express from "express";
import cookieParser from "cookie-parser";
import authenticationRouter from "./features/authentication/authentication-routes";
import { authenticate } from "./shared/middleware/authentication-middleware";

export function createApplication() {
  const app = express();

  app.use(express.json());
  app.use(cookieParser());
  app.use(authenticate());

  app.get("/", (_, res) => {
    return res.json({ message: "Welcome to Authentication Service" });
  });

  app.use("/auth", authenticationRouter);
  return app;
}
