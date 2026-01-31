import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    level: { type: Number, required: true },
    time: { type: Number, required: true },
    attempts: { type: Number, required: true },
  },
  { timestamps: true }
);

const Score = mongoose.model("Score", scoreSchema);

export default Score;
