import { Application } from "express";
import { authRouter } from "./controllers/auth.controller";

export const registerAuthModule = (app: Application) => {
  app.use("/auth", authRouter);
};

export * from "./repositories/auth.repository";
export * from "./services/auth.service";
