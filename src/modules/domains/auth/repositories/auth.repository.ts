import { prisma } from "../../../../shared/db/prisma";
import type { User } from "@prisma/client";

export class AuthRepository {
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async createUser(email: string, password: string): Promise<User> {
    return prisma.user.create({
      data: { email, password },
    });
  }
}
