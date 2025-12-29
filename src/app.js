import express from "express";
import authRoutes from "./routes/auth.routes.js";
import walletRoutes from "./routes/wallet.routes.js";
import rewardsRoutes from "./routes/rewards.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import cors from "cors";
import { requestLogger } from "./utils/logger.js";
import { seedVouchers } from "./controllers/rewards.controller.js";

const app = express();

// Middleware
app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Routes
app.get("/", (req, res) => res.send("Server is healthy"));
app.use("/api/auth", authRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/rewards", rewardsRoutes);

// Error handling middleware
app.use(errorMiddleware);

// Seed on start
seedVouchers();

export default app;
