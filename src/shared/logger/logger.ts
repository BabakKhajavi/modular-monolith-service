import pino from "pino";

const isProd = process.env.NODE_ENV === "production";

export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  base: undefined,
  timestamp: pino.stdTimeFunctions.isoTime,
  formatters: {
    level(label) {
      return { level: label };
    },
  },
  transport: isProd
    ? undefined // pure JSON for CloudWatch
    : {
        target: "pino-pretty",
        options: { colorize: true },
      },
});
