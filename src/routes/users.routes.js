import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { avatarUpload } from "../middleware/upload.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
  createUser,
  listUsers,
  getUser,
  updateUser,
  deleteUser,
  uploadAvatar,
} from "../controllers/users.controller.js";

const router = Router();

router.post("/", requireAuth, requireRole("HEAD", "TEACHER"), asyncHandler(createUser));
router.get("/", requireAuth, requireRole("HEAD", "TEACHER"), asyncHandler(listUsers));
router.get("/:id", requireAuth, requireRole("HEAD", "TEACHER"), asyncHandler(getUser));
router.put("/:id", requireAuth, requireRole("HEAD", "TEACHER"), asyncHandler(updateUser));
router.delete("/:id", requireAuth, requireRole("HEAD", "TEACHER"), asyncHandler(deleteUser));

router.post(
  "/:id/avatar",
  requireAuth,
  requireRole("HEAD", "TEACHER", "STUDENT"),
  avatarUpload.single("avatar"),
  asyncHandler(uploadAvatar)
);

export default router;
