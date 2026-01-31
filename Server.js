import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Load env variables (like MONGO_URI)
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/gameScores")

  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// Import Score model
import Score from "./models/Score.js";

// ================== Routes ==================

// Save score
app.post("/api/score", async (req, res) => {
  try {
    const { username, level, time, attempts } = req.body;
    const score = new Score({ username, level, time, attempts });
    await score.save();
    res.json({ message: "Score saved!", score });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all scores (optional)
app.get("/api/score", async (req, res) => {
  try {
    const scores = await Score.find().sort({ createdAt: -1 });
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================== Start Server ==================
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
