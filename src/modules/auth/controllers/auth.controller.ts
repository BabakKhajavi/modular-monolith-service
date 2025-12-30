import { Router } from "express";
import { AuthService } from "../services/auth.service";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";

export const authRouter = Router();
const service = new AuthService();

authRouter.post("/register", async (req, res) => {
  try {
    const body = req.body as RegisterDto;

    const user = await service.register(body.email, body.password);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body as LoginDto;

    const user = await service.login(email, password);

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});
