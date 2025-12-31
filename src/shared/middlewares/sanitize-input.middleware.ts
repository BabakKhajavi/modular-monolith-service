import xss from "xss";
import { Request, Response, NextFunction } from "express";

export const sanitizeInput = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const sanitize = (value: any): any => {
    if (typeof value === "string") return xss(value);
    if (Array.isArray(value)) return value.map(sanitize);
    if (value !== null && typeof value === "object") {
      const sanitized: any = {};
      for (const key in value) sanitized[key] = sanitize(value[key]);
      return sanitized;
    }
    return value;
  };

  req.body = sanitize(req.body);
  Object.assign(req.query, sanitize(req.query));
  Object.assign(req.params, sanitize(req.params));

  next();
};
