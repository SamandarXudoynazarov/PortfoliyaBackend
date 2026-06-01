import User from "../models/User.js";
import Project from "../models/Project.js";

export async function getPublicProfile(req, res) {
  const { userId } = req.params;

  let user;
  try {
    user = await User.findById(userId).select(
      "firstName lastName group avatarUrl bio faculty specialization course skills socialLinks role"
    );
  } catch {
    return res.status(404).json({ message: "Portfolio topilmadi" });
  }

  if (!user || user.role !== "STUDENT") {
    return res.status(404).json({ message: "Portfolio topilmadi" });
  }

  const projects = await Project.find({ student: user._id, status: "APPROVED" })
    .sort({ createdAt: -1 })
    .select("title description technologies year group media githubUrl createdAt");

  return res.json({ user, projects });
}
