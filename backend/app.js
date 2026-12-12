import express from "express";
import cors from "cors";
import summarizeRoutes from "./src/routes/summarize.routes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", summarizeRoutes);

export default app;