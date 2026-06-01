import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import asyncHandler from "../utils/asyncHandler.js";
import { dashboardStats } from "../controllers/stats.controller.js";

const router = Router();

router.get("/dashboard", requireAuth, requireRole("HEAD", "TEACHER"), asyncHandler(dashboardStats));

export default router;
