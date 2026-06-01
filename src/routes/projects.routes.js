import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { projectUpload } from "../middleware/upload.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
  createProject,
  listPublicProjects,
  listMyProjects,
  listTeacherQueue,
  assignTeacher,
  getProject,
  listHeadQueue,
  reviewAndDecide,
  deleteProject,
} from "../controllers/projects.controller.js";

const router = Router();

router.get("/public", asyncHandler(listPublicProjects));

router.post(
  "/",
  requireAuth,
  requireRole("STUDENT"),
  projectUpload.fields([
    { name: "images", maxCount: 12 },
    { name: "files", maxCount: 12 },
    { name: "presentation", maxCount: 1 },
  ]),
  asyncHandler(createProject)
);

router.get("/me/list", requireAuth, requireRole("STUDENT"), asyncHandler(listMyProjects));

router.get("/teacher/queue", requireAuth, requireRole("TEACHER"), asyncHandler(listTeacherQueue));
router.post("/:id/decision", requireAuth, requireRole("TEACHER"), asyncHandler(reviewAndDecide));
router.get("/head/queue", requireAuth, requireRole("HEAD"), asyncHandler(listHeadQueue));

router.post("/:projectId/assign", requireAuth, requireRole("HEAD"), asyncHandler(assignTeacher));

router.delete("/:id", requireAuth, requireRole("STUDENT", "TEACHER", "HEAD"), asyncHandler(deleteProject));

router.get(
  "/:id",
  (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) return next();
    return requireAuth(req, res, next);
  },
  asyncHandler(getProject)
);

export default router;
