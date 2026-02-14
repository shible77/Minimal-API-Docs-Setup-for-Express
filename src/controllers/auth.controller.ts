import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../middlewares/auth.middleware";

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}
const users: User[] = [];

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser: User = { id: users.length + 1, name, email, password: hashedPassword };
  users.push(newUser);
  res.status(201).json({ id: newUser.id, name: newUser.name, email: newUser.email });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
}

export async function me(req: Request, res: Response) {
  const user = (req as any).user;
  res.json({ id: user.id, email: user.email });
}

export async function getUserById(req: Request, res: Response) {
  const id = Number(req.params.id);
  res.json({ id, name: "John Doe", email: "john@mail.com" });
}

export async function searchUsers(req: Request, res: Response) {
  const q = req.query.q as string;
  res.json([
    { id: 1, name: "John Doe", email: "john@mail.com" },
    { id: 2, name: "Jane Doe", email: "jane@mail.com" },
  ]);
}

export async function filterUsers(req: Request, res: Response) {
  const { role, active, page, limit } = req.query;
  res.json([
    { id: 1, name: "John Doe", email: "john@mail.com" },
    { id: 2, name: "Jane Doe", email: "jane@mail.com" },
  ]);
}
