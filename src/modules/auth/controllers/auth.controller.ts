import { Router } from "express";
import { AuthService } from "../services/auth.service";
import { RegisterDto, RegisterSchema } from "../dto/register.dto";
import { LoginDto, LoginSchema } from "../dto/login.dto";
import { validate } from "@shared/middlewares/validate.middleware";

export const authRouter = Router();
const service = new AuthService();

authRouter.post("/register", validate(RegisterSchema), async (req, res) => {
  const { email, password } = req.body;
  const user = await service.register(email, password);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: user.id,
      email: user.email,
    },
  });
});

authRouter.post("/login", validate(LoginSchema), async (req, res) => {
  const { email, password } = req.body;
  const user = await service.login(email, password);

  res.json({
    message: "Login successful",
    user: {
      id: user.id,
      email: user.email,
    },
  });
});
