import { Router } from "express";
import asyncHandler from "../utils/asyncHandler.js";
import { getPublicProfile } from "../controllers/profiles.controller.js";

const router = Router();

router.get("/:userId", asyncHandler(getPublicProfile));

export default router;
