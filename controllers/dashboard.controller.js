// import ShiftInstance from "../models/ShiftInstance.js";

// export async function getDashboardCardsAgg(req, res) {
//   try {
//     const qDate = req.query.date ? new Date(req.query.date) : new Date(); // "YYYY-MM-DD"
//     const now = new Date();

//     const dayStart = new Date(qDate);
//     dayStart.setHours(0, 0, 0, 0);
//     const dayEnd = new Date(dayStart);
//     dayEnd.setDate(dayEnd.getDate() + 1);

//     const pipeline = [
//       {
//         $match: {
//           shiftDate: { $gte: dayStart, $lt: dayEnd },
//           startAt: { $lte: now },
//           endAt: { $gte: now },
//         },
//       },

//       {
//         $lookup: {
//           from: "shifts",
//           localField: "shift",
//           foreignField: "_id",
//           as: "shift",
//         },
//       },
//       { $unwind: "$shift" },

//       {
//         $lookup: {
//           from: "shiftmachineassignments",
//           localField: "_id",
//           foreignField: "shiftInstance",
//           as: "assignments",
//         },
//       },
//       { $unwind: "$assignments" },

//       {
//         $lookup: {
//           from: "machines",
//           localField: "assignments.machine",
//           foreignField: "_id",
//           as: "machine",
//         },
//       },
//       { $unwind: "$machine" },

//       {
//         $lookup: {
//           from: "operators",
//           localField: "assignments.operator",
//           foreignField: "_id",
//           as: "operator",
//         },
//       },
//       { $addFields: { operator: { $arrayElemAt: ["$operator", 0] } } },

//       {
//         $lookup: {
//           from: "fitters",
//           localField: "assignments.fitter",
//           foreignField: "_id",
//           as: "fitter",
//         },
//       },
//       { $addFields: { fitter: { $arrayElemAt: ["$fitter", 0] } } },

//       {
//         $lookup: {
//           from: "components",
//           localField: "assignments.component",
//           foreignField: "_id",
//           as: "component",
//         },
//       },
//       { $addFields: { component: { $arrayElemAt: ["$component", 0] } } },

//       {
//         $lookup: {
//           from: "machinestatussnapshots",
//           localField: "machine._id",
//           foreignField: "machine",
//           as: "snapshot",
//         },
//       },
//       { $addFields: { snapshot: { $arrayElemAt: ["$snapshot", 0] } } },

//       {
//         $project: {
//           _id: 0,
//           shift: {
//             instance_id: "$_id",
//             name: "$shift.name",
//             date: { $dateToString: { format: "%Y-%m-%d", date: "$shiftDate" } },
//             start_at: "$startAt",
//             end_at: "$endAt",
//             status: "$status",
//           },
//           machine: {
//             id: "$machine._id",
//             code: "$machine.code",
//             name: "$machine.name",
//           },
//           crew: {
//             operator: {
//               $cond: [
//                 { $ifNull: ["$operator", false] },
//                 { id: "$operator._id", name: "$operator.name" },
//                 null,
//               ],
//             },
//             fitter: {
//               $cond: [
//                 { $ifNull: ["$fitter", false] },
//                 { id: "$fitter._id", name: "$fitter.name" },
//                 null,
//               ],
//             },
//           },
//           component: {
//             $cond: [
//               { $ifNull: ["$component", false] },
//               {
//                 id: "$component._id",
//                 code: "$component.code",
//                 name: "$component.name",
//                 cycle_time_sec: "$component.cycleTimeSec",
//               },
//               null,
//             ],
//           },
//           plan: { planned_qty: "$assignments.plannedQty" },
//           live: {
//             $cond: [
//               { $ifNull: ["$snapshot", false] },
//               {
//                 status: "$snapshot.status",
//                 spindle_rpm: "$snapshot.spindleRpm",
//                 feed_rate: "$snapshot.feedRate",
//                 alarm_code: "$snapshot.alarmCode",
//                 collected_at: "$snapshot.collectedAt",
//               },
//               null,
//             ],
//           },
//         },
//       },
//       { $sort: { "shift.name": 1, "machine.code": 1 } },
//     ];

//     const cards = await ShiftInstance.aggregate(pipeline);
//     res.json({
//       date: dayStart.toISOString().slice(0, 10),
//       count: cards.length,
//       cards,
//     });
//   } catch (e) {
//     res.status(500).json({ error: e.message });
//   }
// }

// // controllers/dashboard.controller.js
// import ShiftInstance from "../models/ShiftInstance.js";

// function parseLocalDateYMD(ymd) {
//   if (!ymd) return null;
//   const [y, m, d] = ymd.split("-").map(Number);
//   const dt = new Date();
//   dt.setFullYear(y, m - 1, d);
//   dt.setHours(0, 0, 0, 0);
//   return dt;
// }

// export async function getDashboardCardsAgg(req, res) {
//   try {
//     const includeAll =
//       String(req.query.includeAll || "false").toLowerCase() === "true";

//     // robust date parse (default = today in local)
//     const q = typeof req.query.date === "string" ? req.query.date : null;
//     const dayStart = q
//       ? parseLocalDateYMD(q)
//       : (() => {
//           const t = new Date();
//           t.setHours(0, 0, 0, 0);
//           return t;
//         })();
//     const dayEnd = new Date(dayStart);
//     dayEnd.setDate(dayEnd.getDate() + 1);

//     const match = { shiftDate: { $gte: dayStart, $lt: dayEnd } };
//     if (!includeAll) {
//       const now = new Date();
//       match.startAt = { $lte: now };
//       match.endAt = { $gte: now };
//     }

//     const pipeline = [
//       { $match: match },

//       {
//         $lookup: {
//           from: "shifts",
//           localField: "shift",
//           foreignField: "_id",
//           as: "shift",
//         },
//       },
//       { $unwind: "$shift" },

//       {
//         $lookup: {
//           from: "shiftmachineassignments",
//           localField: "_id",
//           foreignField: "shiftInstance",
//           as: "assignments",
//         },
//       },
//       { $unwind: "$assignments" },

//       {
//         $lookup: {
//           from: "machines",
//           localField: "assignments.machine",
//           foreignField: "_id",
//           as: "machine",
//         },
//       },
//       { $unwind: "$machine" },

//       {
//         $lookup: {
//           from: "operators",
//           localField: "assignments.operator",
//           foreignField: "_id",
//           as: "operator",
//         },
//       },
//       { $addFields: { operator: { $arrayElemAt: ["$operator", 0] } } },

//       {
//         $lookup: {
//           from: "fitters",
//           localField: "assignments.fitter",
//           foreignField: "_id",
//           as: "fitter",
//         },
//       },
//       { $addFields: { fitter: { $arrayElemAt: ["$fitter", 0] } } },

//       {
//         $lookup: {
//           from: "components",
//           localField: "assignments.component",
//           foreignField: "_id",
//           as: "component",
//         },
//       },
//       { $addFields: { component: { $arrayElemAt: ["$component", 0] } } },

//       {
//         $lookup: {
//           from: "machinestatussnapshots",
//           localField: "machine._id",
//           foreignField: "machine",
//           as: "snapshot",
//         },
//       },
//       { $addFields: { snapshot: { $arrayElemAt: ["$snapshot", 0] } } },

//       {
//         $project: {
//           _id: 0,
//           shift: {
//             instance_id: "$_id",
//             name: "$shift.name",
//             date: { $dateToString: { format: "%Y-%m-%d", date: "$shiftDate" } },
//             start_at: "$startAt",
//             end_at: "$endAt",
//             status: "$status",
//           },
//           machine: {
//             id: "$machine._id",
//             code: "$machine.code",
//             name: "$machine.name",
//           },
//           crew: {
//             operator: {
//               $cond: [
//                 { $ifNull: ["$operator", false] },
//                 { id: "$operator._id", name: "$operator.name" },
//                 null,
//               ],
//             },
//             fitter: {
//               $cond: [
//                 { $ifNull: ["$fitter", false] },
//                 { id: "$fitter._id", name: "$fitter.name" },
//                 null,
//               ],
//             },
//           },
//           component: {
//             $cond: [
//               { $ifNull: ["$component", false] },
//               {
//                 id: "$component._id",
//                 code: "$component.code",
//                 name: "$component.name",
//                 cycle_time_sec: "$component.cycleTimeSec",
//               },
//               null,
//             ],
//           },
//           plan: { planned_qty: "$assignments.plannedQty" },
//           live: {
//             $cond: [
//               { $ifNull: ["$snapshot", false] },
//               {
//                 status: "$snapshot.status",
//                 spindle_rpm: "$snapshot.spindleRpm",
//                 feed_rate: "$snapshot.feedRate",
//                 alarm_code: "$snapshot.alarmCode",
//                 collected_at: "$snapshot.collectedAt",
//               },
//               null,
//             ],
//           },
//         },
//       },
//       { $sort: { "shift.name": 1, "machine.code": 1 } },
//     ];

//     const cards = await ShiftInstance.aggregate(pipeline);
//     return res.json({
//       date: dayStart.toISOString().slice(0, 10),
//       count: cards.length,
//       cards,
//     });
//   } catch (e) {
//     console.error(e);
//     return res.status(500).json({ error: e.message });
//   }
// }

// // src/controllers/dashboard.controller.js
// import mongoose from "mongoose";
// import ShiftInstance from "../models/ShiftInstance.js";

// function parseLocalDateYMD(ymd) {
//   if (!ymd) return null;
//   const [y, m, d] = ymd.split("-").map(Number);
//   const dt = new Date();
//   dt.setFullYear(y, m - 1, d);
//   dt.setHours(0, 0, 0, 0);
//   return dt;
// }

// const shortId = (id) => {
//   if (!id) return null;
//   const s = String(id);
//   // "671fe9...a1" feel
//   return s.length > 10 ? `${s.slice(0, 6)}...${s.slice(-2)}` : s;
// };

// export async function getDashboardCards(req, res) {
//   try {
//     const includeAll =
//       String(req.query.includeAll || "false").toLowerCase() === "true";
//     const q = typeof req.query.date === "string" ? req.query.date : null;

//     const dayStart = q
//       ? parseLocalDateYMD(q)
//       : (() => {
//           const t = new Date();
//           t.setHours(0, 0, 0, 0);
//           return t;
//         })();
//     const dayEnd = new Date(dayStart);
//     dayEnd.setDate(dayEnd.getDate() + 1);

//     const match = { shiftDate: { $gte: dayStart, $lt: dayEnd } };
//     if (!includeAll) {
//       const now = new Date();
//       match.startAt = { $lte: now };
//       match.endAt = { $gte: now };
//     }

//     const pipeline = [
//       { $match: match },

//       {
//         $lookup: {
//           from: "shifts",
//           localField: "shift",
//           foreignField: "_id",
//           as: "shift",
//         },
//       },
//       { $unwind: "$shift" },

//       {
//         $lookup: {
//           from: "shiftmachineassignments",
//           localField: "_id",
//           foreignField: "shiftInstance",
//           as: "assignments",
//         },
//       },
//       { $unwind: "$assignments" },

//       {
//         $lookup: {
//           from: "machines",
//           localField: "assignments.machine",
//           foreignField: "_id",
//           as: "machine",
//         },
//       },
//       { $unwind: "$machine" },

//       {
//         $lookup: {
//           from: "operators",
//           localField: "assignments.operator",
//           foreignField: "_id",
//           as: "operator",
//         },
//       },
//       { $addFields: { operator: { $arrayElemAt: ["$operator", 0] } } },

//       {
//         $lookup: {
//           from: "fitters",
//           localField: "assignments.fitter",
//           foreignField: "_id",
//           as: "fitter",
//         },
//       },
//       { $addFields: { fitter: { $arrayElemAt: ["$fitter", 0] } } },

//       {
//         $lookup: {
//           from: "components",
//           localField: "assignments.component",
//           foreignField: "_id",
//           as: "component",
//         },
//       },
//       { $addFields: { component: { $arrayElemAt: ["$component", 0] } } },

//       {
//         $lookup: {
//           from: "machinestatussnapshots",
//           localField: "machine._id",
//           foreignField: "machine",
//           as: "snapshot",
//         },
//       },
//       { $addFields: { snapshot: { $arrayElemAt: ["$snapshot", 0] } } },

//       // keep raw, formatting will be done in JS to match your exact shape
//       {
//         $project: {
//           _id: 1,
//           shiftDate: 1,
//           startAt: 1,
//           endAt: 1,
//           status: 1,
//           shift: { name: 1 },
//           machine: { _id: 1, code: 1, name: 1 },
//           operator: { _id: 1, name: 1 },
//           fitter: { _id: 1, name: 1 },
//           component: { _id: 1, code: 1, name: 1, cycleTimeSec: 1 },
//           plannedQty: "$assignments.plannedQty",
//           snapshot: {
//             status: 1,
//             spindleRpm: 1,
//             feedRate: 1,
//             alarmCode: 1,
//             collectedAt: 1,
//           },
//         },
//       },
//       { $sort: { "shift.name": 1, "machine.code": 1 } },
//     ];

//     const raws = await ShiftInstance.aggregate(pipeline);

//     const cards = raws.map((r) => ({
//       shift: {
//         instance_id: shortId(r._id),
//         name: r.shift?.name ?? null,
//         date: r.shiftDate
//           ? new Date(r.shiftDate).toISOString().slice(0, 10)
//           : null,
//         start_at: r.startAt,
//         end_at: r.endAt,
//         status: r.status,
//       },
//       machine: {
//         id: shortId(r.machine?._id),
//         code: r.machine?.code,
//         name: r.machine?.name,
//       },
//       crew: {
//         operator: r.operator
//           ? { id: shortId(r.operator._id), name: r.operator.name }
//           : null,
//         fitter: r.fitter
//           ? { id: shortId(r.fitter._id), name: r.fitter.name }
//           : null,
//       },
//       component: r.component
//         ? {
//             id: shortId(r.component._id),
//             code: r.component.code,
//             name: r.component.name,
//             cycle_time_sec: r.component.cycleTimeSec ?? null,
//           }
//         : null,
//       plan: { planned_qty: r.plannedQty ?? null },
//       live: r.snapshot
//         ? {
//             status: r.snapshot.status,
//             spindle_rpm: r.snapshot.spindleRpm ?? null,
//             feed_rate: r.snapshot.feedRate ?? null,
//             alarm_code: r.snapshot.alarmCode ?? null,
//             collected_at: r.snapshot.collectedAt ?? null,
//           }
//         : null,
//     }));

//     return res.json({
//       date: dayStart.toISOString().slice(0, 10),
//       count: cards.length,
//       cards,
//     });
//   } catch (e) {
//     console.error(e);
//     return res.status(500).json({ error: e.message });
//   }
// }

// controllers/dashboard.controller.js
import ShiftInstance from "../models/ShiftInstance.js";

function dayRangeUTC(ymd) {
  if (!ymd) {
    const now = new Date();
    return {
      start: new Date(
        Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
      ),
      end: new Date(
        Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      ),
      requested: new Date().toISOString().slice(0, 10),
    };
  }
  const [y, m, d] = ymd.split("-").map(Number);
  return {
    start: new Date(Date.UTC(y, m - 1, d)),
    end: new Date(Date.UTC(y, m - 1, d + 1)),
    requested: ymd,
  };
}

export async function getDashboardCards(req, res) {
  try {
    const includeAll =
      String(req.query.includeAll || "false").toLowerCase() === "true";
    const filterShiftName = req.query.shift?.toString().trim(); // e.g., "A"
    const filterMachineCode = req.query.machine?.toString().trim(); // e.g., "MC-101"
    const filterOperator = req.query.operator?.toString().trim(); // e.g., "Rahul" or code
    const compact =
      String(req.query.compact || "false").toLowerCase() === "true";

    const { start, end, requested } = dayRangeUTC(
      typeof req.query.date === "string" ? req.query.date : null
    );

    const match = { shiftDate: { $gte: start, $lt: end } };
    if (!includeAll) {
      const now = new Date();
      match.startAt = { $lte: now };
      match.endAt = { $gte: now };
    }

    const pipeline = [
      { $match: match },

      {
        $lookup: {
          from: "shifts",
          localField: "shift",
          foreignField: "_id",
          as: "shift",
        },
      },
      { $unwind: "$shift" },

      {
        $lookup: {
          from: "shiftmachineassignments",
          localField: "_id",
          foreignField: "shiftInstance",
          as: "assignments",
        },
      },
      { $unwind: { path: "$assignments", preserveNullAndEmptyArrays: true } },

      {
        $lookup: {
          from: "machines",
          localField: "assignments.machine",
          foreignField: "_id",
          as: "machine",
        },
      },
      { $unwind: { path: "$machine", preserveNullAndEmptyArrays: true } },

      {
        $lookup: {
          from: "operators",
          localField: "assignments.operator",
          foreignField: "_id",
          as: "operator",
        },
      },
      { $addFields: { operator: { $arrayElemAt: ["$operator", 0] } } },

      {
        $lookup: {
          from: "fitters",
          localField: "assignments.fitter",
          foreignField: "_id",
          as: "fitter",
        },
      },
      { $addFields: { fitter: { $arrayElemAt: ["$fitter", 0] } } },

      {
        $lookup: {
          from: "components",
          localField: "assignments.component",
          foreignField: "_id",
          as: "component",
        },
      },
      { $addFields: { component: { $arrayElemAt: ["$component", 0] } } },

      {
        $lookup: {
          from: "machinestatussnapshots",
          localField: "machine._id",
          foreignField: "machine",
          as: "snapshot",
        },
      },
      { $addFields: { snapshot: { $arrayElemAt: ["$snapshot", 0] } } },
    ];

    // Post-lookup filters (since we filter by joined fields)
    const postMatch = {};
    if (filterShiftName) postMatch["shift.name"] = filterShiftName;
    if (filterMachineCode) postMatch["machine.code"] = filterMachineCode;
    if (filterOperator) {
      // by name (simple). If you prefer code, add a lookup into employees or store code in operator.
      postMatch["operator.name"] = {
        $regex: `^${filterOperator}$`,
        $options: "i",
      };
    }
    if (Object.keys(postMatch).length) pipeline.push({ $match: postMatch });

    // Only rows that have an assignment
    pipeline.push({ $match: { assignments: { $exists: true, $ne: null } } });

    // Final shaping minimal projection; rest in JS
    pipeline.push({
      $project: {
        _id: 1,
        shiftDate: 1,
        startAt: 1,
        endAt: 1,
        status: 1,
        shift: { name: 1 },
        machine: { _id: 1, code: 1, name: 1 },
        operator: { _id: 1, name: 1 },
        fitter: { _id: 1, name: 1 },
        component: { _id: 1, code: 1, name: 1, cycleTimeSec: 1 },
        plannedQty: "$assignments.plannedQty",
        snapshot: {
          status: 1,
          spindleRpm: 1,
          feedRate: 1,
          alarmCode: 1,
          collectedAt: 1,
        },
      },
    });

    pipeline.push({ $sort: { "shift.name": 1, "machine.code": 1 } });

    const raws = await ShiftInstance.aggregate(pipeline);

    const short = (id) =>
      id ? `${String(id).slice(0, 6)}...${String(id).slice(-2)}` : null;

    const cards = raws.map((r) => {
      const full = {
        shift: {
          instance_id: short(r._id),
          name: r.shift?.name ?? null,
          date: requested,
          start_at: r.startAt,
          end_at: r.endAt,
          status: r.status,
        },
        machine: {
          id: short(r.machine?._id),
          code: r.machine?.code,
          name: r.machine?.name,
        },
        crew: {
          operator: r.operator
            ? { id: short(r.operator._id), name: r.operator.name }
            : null,
          fitter: r.fitter
            ? { id: short(r.fitter._id), name: r.fitter.name }
            : null,
        },
        component: r.component
          ? {
              id: short(r.component._id),
              code: r.component.code,
              name: r.component.name,
              cycle_time_sec: r.component.cycleTimeSec ?? null,
            }
          : null,
        plan: { planned_qty: r.plannedQty ?? null },
        live: r.snapshot
          ? {
              status: r.snapshot.status,
              spindle_rpm: r.snapshot.spindleRpm ?? null,
              feed_rate: r.snapshot.feedRate ?? null,
              alarm_code: r.snapshot.alarmCode ?? null,
              collected_at: r.snapshot.collectedAt ?? null,
            }
          : null,
      };

      if (!compact) return full;
      // compact view (only key KPIs)
      return {
        shift: {
          name: full.shift.name,
          date: full.shift.date,
          start_at: full.shift.start_at,
          end_at: full.shift.end_at,
        },
        machine: { code: full.machine.code, name: full.machine.name },
        plan: full.plan,
        live: full.live,
      };
    });

    return res.json({ date: requested, count: cards.length, cards });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message });
  }
}
