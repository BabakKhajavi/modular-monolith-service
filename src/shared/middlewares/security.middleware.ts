import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import express from "express";

export const applySecurity = (app: express.Application) => {
  // Secure HTTP headers
  app.use(helmet());

  // CORS configuration
  app.use(
    cors({
      origin: [
        "http://localhost:3000", // local dev
        "http://localhost:5173", // Vite dev
        "https://your-production-domain.com",
      ],
      credentials: true,
    })
  );

  // Rate limiting (global)
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP
    standardHeaders: true,
    legacyHeaders: false,
  });

  app.use(limiter);
};
