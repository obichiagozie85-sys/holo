import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import predictionsRouter from "./routes/predictions.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

app.use("/api", predictionsRouter);

app.get("/health", (_, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`Football Predictor API running on http://localhost:${PORT}`);
});
