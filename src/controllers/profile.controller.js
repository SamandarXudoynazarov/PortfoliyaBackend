import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function getProfile(req, res) {
  const user = await User.findById(req.user._id).select("-passwordHash");
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json({ profile: user });
}

export async function updateProfile(req, res) {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const {
    bio, faculty, specialization, course, skills, group,
    github, linkedin, telegram, instagram, phone, website,
  } = req.body;

  if (bio !== undefined) user.bio = String(bio);
  if (faculty !== undefined) user.faculty = String(faculty);
  if (specialization !== undefined) user.specialization = String(specialization);
  if (course !== undefined) user.course = course ? Number(course) : null;
  if (group !== undefined && user.role === "STUDENT") user.group = String(group);

  if (skills !== undefined) {
    if (Array.isArray(skills)) {
      user.skills = skills.map(String).map((s) => s.trim()).filter(Boolean);
    } else {
      user.skills = String(skills)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  user.socialLinks = {
    github: github !== undefined ? String(github) : user.socialLinks.github,
    linkedin: linkedin !== undefined ? String(linkedin) : user.socialLinks.linkedin,
    telegram: telegram !== undefined ? String(telegram) : user.socialLinks.telegram,
    instagram: instagram !== undefined ? String(instagram) : user.socialLinks.instagram,
    phone: phone !== undefined ? String(phone) : user.socialLinks.phone,
    website: website !== undefined ? String(website) : user.socialLinks.website,
  };

  await user.save();

  const fresh = await User.findById(user._id).select("-passwordHash");
  return res.json({ profile: fresh });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const ok = await bcrypt.compare(String(currentPassword), user.passwordHash);
  if (!ok) return res.status(400).json({ message: "Joriy parol xato" });

  user.passwordHash = await bcrypt.hash(String(newPassword), 10);
  await user.save();

  return res.json({ message: "Parol yangilandi" });
}
