import { User } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      user?: Pick<User, "id" | "email" | "role">; // adjust if you don’t have role yet
    }
  }
}
