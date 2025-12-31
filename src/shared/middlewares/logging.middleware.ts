import morgan from "morgan";
import express from "express";

export const applyHttpLogging = (app: express.Application) => {
  app.use(
    morgan("combined", {
      skip: () => process.env.NODE_ENV === "test",
    })
  );
};
