import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import multer from "multer";

const UPLOADS_DIR = "uploads";

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || ".bin";
    cb(null, crypto.randomBytes(16).toString("hex") + ext);
  },
});

const avatarUpload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Avatar must be an image"));
    }
    cb(null, true);
  },
});

const projectUpload = multer({
  storage,
  limits: { fileSize: 30 * 1024 * 1024 }, // 30MB per file
});

export { avatarUpload, projectUpload };
