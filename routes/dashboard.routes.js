// import { Router } from "express";
// import { getDashboardCardsAgg } from "../controllers/dashboard.controller.js";

// const router = Router();
// router.get("/cards", getDashboardCardsAgg); // GET /api/dashboard/cards?date=2025-10-16

// export default router;

// src/routes/dashboard.routes.js
import { Router } from "express";
import { getDashboardCards } from "../controllers/dashboard.controller.js";
const router = Router();

router.get("/cards", getDashboardCards); // /api/dashboard/cards
export default router;
