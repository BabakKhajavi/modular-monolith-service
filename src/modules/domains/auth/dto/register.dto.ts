import { z } from "zod";
export interface RegisterDto {
  email: string;
  password: string;
}

export const RegisterSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});
