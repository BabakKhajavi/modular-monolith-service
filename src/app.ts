import express from "express";
import { registerAuthModule } from "@modules/auth";
export const createApp = () => {
  const app = express();
  app.use(express.json());
  registerAuthModule(app);
  // Temporary root route (we'll replace this later)
  app.get("/", (req, res) => {
    res.send("Modular Monolith Service is running");
  });

  return app;
};
