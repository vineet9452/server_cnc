import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const ShiftMachineAssignmentSchema = new mongoose.Schema(
  {
    shiftInstance: { type: ObjectId, ref: "ShiftInstance", required: true },
    machine: { type: ObjectId, ref: "Machine", required: true },
    operator: { type: ObjectId, ref: "Operator" }, // optional
    fitter: { type: ObjectId, ref: "Fitter" }, // optional
    component: { type: ObjectId, ref: "Component" }, // optional
    plannedQty: { type: Number },
    notes: { type: String },
  },
  { timestamps: true }
);

ShiftMachineAssignmentSchema.index(
  { shiftInstance: 1, machine: 1 },
  { unique: true }
);
ShiftMachineAssignmentSchema.index({ machine: 1 });

export default mongoose.model(
  "ShiftMachineAssignment",
  ShiftMachineAssignmentSchema
);
