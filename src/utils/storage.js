import fs from "node:fs/promises";
import path from "node:path";

const UPLOADS_DIR = "uploads";

function getFileUrl(filename) {
  const base = (
    process.env.PUBLIC_BASE_URL ||
    process.env.BASE_URL ||
    "http://localhost:8000"
  ).replace(/\/$/, "");
  return `${base}/uploads/${filename}`;
}

async function removeFile({ filePath }) {
  if (!filePath) return;
  try {
    await fs.unlink(path.join(UPLOADS_DIR, filePath));
  } catch {
    // silent fail
  }
}

export { getFileUrl, removeFile };
