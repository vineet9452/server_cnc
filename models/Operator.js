import mongoose from "mongoose";

const OperatorSchema = new mongoose.Schema(
  {
    employeeCode: { type: String, required: true, unique: true }, // "OP-001"
    name: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Operator", OperatorSchema);
