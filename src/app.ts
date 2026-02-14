import express from "express";
import userRoutes from "./routes/user.routes";
import { setupSwagger } from "./docs/swagger";

const app = express();
app.use(express.json());

app.use("/api", userRoutes);

// Swagger
setupSwagger(app);

export default app;
