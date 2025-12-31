import { Request, Response, NextFunction } from "express";

export const preventHpp = (req: Request, res: Response, next: NextFunction) => {
  const clean = (obj: any) => {
    for (const key in obj) {
      if (Array.isArray(obj[key])) {
        obj[key] = obj[key][obj[key].length - 1]; // keep last value
      }
    }
  };

  clean(req.query);
  clean(req.params);

  next();
};
