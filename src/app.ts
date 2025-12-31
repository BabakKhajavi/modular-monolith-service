import express from "express";
import { registerAuthModule } from "@modules/domains/auth";
import { applySanitization } from "@shared/middlewares/sanitize.middleware";
import { applySecurity } from "@shared/middlewares/security.middleware";
import { errorHandler } from "@shared/middlewares/error.middleware";
import { applyHttpLogging } from "@shared/middlewares/logging.middleware";

export const createApp = () => {
  const app = express();
  // HTTP request logging
  applyHttpLogging(app);
  // 1. Parse JSON early
  app.use(express.json());

  // 2. Security middleware (Helmet, CORS, Rate Limit)
  applySecurity(app);

  // 3. Sanitization middleware (XSS, HPP, body limits)
  applySanitization(app);

  // 4. Health check route (YES, here)
  app.get("/health", (req, res) => {
    res.send("OK");
  });

  // 4. Register routes (with validation + auth inside them)
  registerAuthModule(app);

  // 6. Error handling middleware (last)
  app.use(errorHandler);

  return app;
};
