const User = require("../models/User");

// Session-based authentication: the browser sends the HttpOnly session cookie automatically.
exports.protect = async (req, res, next) => {
  try {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({ message: "Please log in to continue" });
    }
    const user = await User.findById(req.session.userId);
    if (!user) {
      req.session.destroy(() => {});
      return res.status(401).json({ message: "Account no longer exists" });
    }
    req.user = user;
    next();
  } catch (err) { next(err); }
};

exports.adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Administrator access required" });
  next();
};
