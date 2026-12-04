const router = require("express").Router();
const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const { protect, adminOnly } = require("../middleware/auth");
router.use(protect, adminOnly);
router.get("/stats", async (_req, res, next) => {
  try {
    const [users, items, lost, found, pendingClaims, resolved] = await Promise.all([
      User.countDocuments(), Item.countDocuments(), Item.countDocuments({ type: "lost" }),
      Item.countDocuments({ type: "found" }), Claim.countDocuments({ status: "pending" }),
      Item.countDocuments({ status: "resolved" })
    ]);
    res.json({ users, items, lost, found, pendingClaims, resolved });
  } catch (e) { next(e); }
});
router.get("/claims", async (_req, res, next) => {
  try { res.json({ claims: await Claim.find().sort({ createdAt: -1 }).populate("item").populate("claimant", "name email") }); }
  catch (e) { next(e); }
});
router.patch("/items/:id/status", async (req, res, next) => {
  try {
    if (!["open", "claimed", "resolved", "rejected"].includes(req.body.status)) return res.status(400).json({ message: "Invalid item status" });
    const item = await Item.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ item });
  } catch (e) { next(e); }
});
router.get("/users", async (_req, res, next) => {
  try { res.json({ users: await User.find().select("name email role createdAt").sort({ createdAt: -1 }) }); }
  catch (e) { next(e); }
});
module.exports = router;
