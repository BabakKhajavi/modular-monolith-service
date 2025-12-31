import { ZodError, ZodType } from "zod";
import { Request, Response, NextFunction } from "express";

export const validate =
  (schema: ZodType<any>) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      Object.assign(req.body, parsed.body);
      Object.assign(req.query, parsed.query);
      Object.assign(req.params, parsed.params);

      next();
    } catch (err: any) {
      if (err instanceof ZodError) {
        return res.status(400).json({
          error: "Validation failed",
          details: Object.fromEntries(
            err.issues.map((issue) => [issue.path.join("."), issue.message])
          ),
        });
      }

      return res.status(500).json({
        error: "Internal validation error",
      });
    }
  };
