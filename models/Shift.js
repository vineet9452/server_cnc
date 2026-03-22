import mongoose from "mongoose";

const ShiftSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true }, // "A" | "B" | "C"
    startTime: { type: String, required: true }, // "06:00"
    endTime: { type: String, required: true }, // "14:00"
    breakMinutes: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Shift", ShiftSchema);
