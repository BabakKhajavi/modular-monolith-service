import express from "express";
import { sanitizeInput } from "./sanitize-input.middleware";
import { preventHpp } from "./hpp.middleware";

export const applySanitization = (app: express.Application) => {
  // Limit JSON body size
  app.use(express.json({ limit: "10kb" }));

  // Limit URL-encoded body size
  app.use(express.urlencoded({ extended: true, limit: "10kb" }));

  // Prevent HTTP parameter pollution
  app.use(preventHpp);

  // Prevent XSS attacks
  app.use(sanitizeInput);
};
