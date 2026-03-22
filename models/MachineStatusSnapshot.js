import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const MachineStatusSnapshotSchema = new mongoose.Schema(
  {
    machine: { type: ObjectId, ref: "Machine", unique: true, required: true },
    status: {
      type: String,
      enum: ["RUN", "STOP", "ALARM", "DISCONNECTED", "IDLE"],
      required: true,
    },
    spindleRpm: { type: Number },
    feedRate: { type: Number },
    alarmCode: { type: String },
    payload: { type: Object },
    collectedAt: { type: Date, required: true },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

export default mongoose.model(
  "MachineStatusSnapshot",
  MachineStatusSnapshotSchema
);
