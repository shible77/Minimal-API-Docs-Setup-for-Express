import { z } from "zod";

export const createUserSchema = z
  .object({
    name: z.string().openapi({ example: "John Doe" }),
    email: z.string().email().openapi({ example: "john@mail.com" }),
    password: z.string().min(6).openapi({ example: "password123" }),
    phone: z.string().optional().openapi({ example: "1234567890" }),
  })
  .openapi({ description: "Create a new user" });

export const loginSchema = z
  .object({
    email: z.string().email().openapi({ example: "john@mail.com" }),
    password: z.string().openapi({ example: "password123" }),
  })
  .openapi({ description: "Login request" });

export const userResponseSchema = z
  .object({
    id: z.number().openapi({ example: 1 }),
    name: z.string().openapi({ example: "John Doe" }),
    email: z.string().openapi({ example: "john@mail.com" }),
  })
  .openapi({ description: "User response" });
