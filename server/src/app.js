import express from "express";
import { logger } from "./middleware/logger.js";
import restaurantsRouter from "./routes/restaurants.routes.js";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/api/restaurants", restaurantsRouter);

// 404 — ничего не совпало
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// error handler — 4 параметра, последний
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

export default app;
