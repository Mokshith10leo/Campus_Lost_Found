const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const publicUser = user => ({ _id: user._id, name: user.name, email: user.email, role: user.role });
const startUserSession = (req, userId) => new Promise((resolve, reject) => {
  req.session.regenerate(err => {
    if (err) return reject(err);
    req.session.userId = userId.toString();
    req.session.save(saveErr => saveErr ? reject(saveErr) : resolve());
  });
});

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: "Enter a valid email address" });
    if (password.length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters" });
    const normalizedEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: "Email is already registered" });
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: await bcrypt.hash(password, 12) });
    await startUserSession(req, user._id);
    res.status(201).json({ user: publicUser(user) });
  } catch (e) { next(e); }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() }).select("+password");
    if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ message: "Invalid email or password" });
    await startUserSession(req, user._id);
    res.json({ user: publicUser(user) });
  } catch (e) { next(e); }
});

router.post("/logout", (req, res, next) => {
  if (!req.session) return res.json({ message: "Logged out" });
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie("campusfind.sid", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
    res.json({ message: "Logged out successfully" });
  });
});

router.get("/me", protect, (req, res) => res.json({ user: publicUser(req.user) }));
module.exports = router;
