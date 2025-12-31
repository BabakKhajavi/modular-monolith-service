import { z } from "zod";
export const LoginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(1),
  }),
});
export interface LoginDto {
  email: string;
  password: string;
}
