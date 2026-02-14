import { Router } from "express";
import { register, login, me, getUserById, searchUsers, filterUsers } from "../controllers/auth.controller";
import { registerRoute } from "../docs/registerRoute";
import { createUserSchema, loginSchema, userResponseSchema } from "../schemas/user.schema";
import { z } from "zod";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Express routes
router.post("/users/register", register);
router.post("/users/login", login);
router.get("/users/me", authenticateToken, me);
router.get("/users/:id", getUserById);
router.get("/users/search", searchUsers);
router.get("/users/filter", filterUsers);

// OpenAPI registration

// Register, Login, Me
registerRoute({
    method: "post",
    path: "/api/users/register",
    tags: ["user"],
    requestBody: createUserSchema,
    responses: { 201: { description: "User created", body: userResponseSchema }, 400: { description: "Invalid input" } },
});

registerRoute({
    method: "post",
    path: "/api/users/login",
    tags: ["user"],
    requestBody: loginSchema,
    responses: {
        200: { description: "JWT token returned", body: z.object({ token: z.string().openapi({ example: "JWT_TOKEN" }) }) },
        400: { description: "Invalid credentials" },
    },
});

registerRoute({
    method: "get",
    path: "/api/users/me",
    tags: ["user"],
    security: [{ BearerAuth: [] }],
    responses: { 200: { description: "Logged-in user info", body: userResponseSchema }, 401: { description: "Unauthorized" } },
});

// GET /users/:id → path param
registerRoute({
    method: "get",
    path: "/api/users/:id",
    tags: ["user"],
    params: z.object({ id: z.string().openapi({ example: "1" }) }),
    responses: { 200: { description: "User info", body: userResponseSchema }, 404: { description: "User not found" } },
});

// GET /users/search → query param
registerRoute({
    method: "get",
    path: "/api/users/search",
    tags: ["user"],
    query: z.object({ q: z.string().openapi({ example: "john" }) }),
    responses: { 200: { description: "Search results", body: z.array(userResponseSchema) } },
});

// GET /users/filter → multiple query params
registerRoute({
    method: "get",
    path: "/api/users/filter",
    tags: ["user"],
    query: z.object({
        role: z.enum(["admin", "manager", "employee"]).optional().openapi({ example: "manager" }),
        active: z.boolean().optional().openapi({ example: true }),
        page: z.number().optional().openapi({ example: 1 }),
        limit: z.number().optional().openapi({ example: 10 }),
    }),
    responses: { 200: { description: "Filtered users", body: z.array(userResponseSchema) } },
});

export default router;
