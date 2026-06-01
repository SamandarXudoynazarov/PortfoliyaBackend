import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import asyncHandler from "../utils/asyncHandler.js";
import { getProfile, updateProfile, changePassword } from "../controllers/profile.controller.js";

const router = Router();

router.get("/me", requireAuth, asyncHandler(getProfile));
router.put("/me", requireAuth, asyncHandler(updateProfile));
router.put("/social", requireAuth, asyncHandler(updateProfile)); // backwards compat
router.put("/password", requireAuth, asyncHandler(changePassword));

export default router;
