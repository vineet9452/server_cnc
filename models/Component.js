import mongoose from "mongoose";

const ComponentSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    cycleTimeSec: { type: Number }, // optional: target calc
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Component", ComponentSchema);
