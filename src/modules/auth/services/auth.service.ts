import bcrypt from "bcrypt";
import { AuthRepository } from "../repositories/auth.repository";

export class AuthService {
  private repo = new AuthRepository();

  async register(email: string, password: string) {
    const existing = await this.repo.findByEmail(email);
    if (existing) {
      throw new Error("Email already in use");
    }

    const hashed = await bcrypt.hash(password, 10);

    return this.repo.createUser(email, hashed);
  }

  async login(email: string, password: string) {
    const user = await this.repo.findByEmail(email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new Error("Invalid email or password");
    }

    return user;
  }
}
