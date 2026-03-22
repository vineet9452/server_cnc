// import mongoose from "mongoose";
// const { ObjectId } = mongoose.Schema.Types;

// const ShiftInstanceSchema = new mongoose.Schema(
//   {
//     shift: { type: ObjectId, ref: "Shift", required: true },
//     shiftDate: { type: Date, required: true }, // e.g., 2025-10-16
//     startAt: { type: Date, required: true },
//     endAt: { type: Date, required: true },
//     status: {
//       type: String,
//       enum: ["scheduled", "running", "completed", "cancelled"],
//       default: "scheduled",
//     },
//   },
//   { timestamps: true }
// );

// ShiftInstanceSchema.index({ shift: 1, shiftDate: 1 }, { unique: true });
// ShiftInstanceSchema.index({ shiftDate: 1, startAt: 1, endAt: 1 });

// export default mongoose.model("ShiftInstance", ShiftInstanceSchema);

import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const ShiftInstanceSchema = new mongoose.Schema(
  {
    shift: { type: ObjectId, ref: "Shift", required: true },
    shiftDate: { type: Date, required: true }, // e.g., 2025-10-16
    startAt: { type: Date, required: true },
    endAt: { type: Date, required: true },
    status: {
      type: String,
      enum: ["scheduled", "running", "completed", "cancelled"],
      default: "scheduled",
    },
  },
  { timestamps: true }
);

// helpful indexes (optional)
ShiftInstanceSchema.index({ shift: 1, shiftDate: 1 });
ShiftInstanceSchema.index({ shiftDate: 1, startAt: 1, endAt: 1 });

// ✅ safe default export (prevents re-compile issues with nodemon)
const ShiftInstance =
  mongoose.models.ShiftInstance ||
  mongoose.model("ShiftInstance", ShiftInstanceSchema);

export default ShiftInstance;
