import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { apiRouter } from "./routes";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL }));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "MCP Dashboard API" });
});

app.use("/api", apiRouter);