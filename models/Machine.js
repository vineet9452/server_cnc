import mongoose from "mongoose";

const MachineSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true }, // "MC-101"
    name: { type: String, required: true }, // "Fanuc CNC #1"
    controllerType: { type: String }, // "FANUC" | "Mitsubishi"
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Machine", MachineSchema);
