const router = require("express").Router();
const Claim = require("../models/Claim");
const Item = require("../models/Item");
const { protect, adminOnly } = require("../middleware/auth");

router.post("/", protect, async (req, res, next) => {
  try {
    const { itemId, message } = req.body;
    if (!itemId || !message || message.trim().length < 10) return res.status(400).json({ message: "Item and a claim message of at least 10 characters are required" });
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.owner) === String(req.user._id)) return res.status(400).json({ message: "You cannot claim your own listing" });
    if (item.status !== "open") return res.status(409).json({ message: "This item is not accepting claims" });
    const claim = await Claim.create({ item: item._id, claimant: req.user._id, message });
    res.status(201).json({ claim });
  } catch (e) { if (e.code === 11000) return res.status(409).json({ message: "You have already submitted a claim for this item" }); next(e); }
});
router.get("/mine", protect, async (req, res, next) => {
  try {
    const claims = await Claim.find({ claimant: req.user._id }).sort({ createdAt: -1 }).populate("item").populate("claimant", "name");
    res.json({ claims });
  } catch (e) { next(e); }
});
router.get("/received", protect, async (req, res, next) => {
  try {
    const owned = await Item.find({ owner: req.user._id }).select("_id");
    const claims = await Claim.find({ item: { $in: owned.map(x => x._id) } }).sort({ createdAt: -1 }).populate("item").populate("claimant", "name email");
    res.json({ claims });
  } catch (e) { next(e); }
});
router.patch("/:id/review", protect, async (req, res, next) => {
  try {
    const claim = await Claim.findById(req.params.id).populate("item");
    if (!claim) return res.status(404).json({ message: "Claim not found" });
    const isOwner = String(claim.item.owner) === String(req.user._id);
    if (!isOwner && req.user.role !== "admin") return res.status(403).json({ message: "Only the listing owner or admin can review this claim" });
    if (!["approved", "rejected"].includes(req.body.status)) return res.status(400).json({ message: "Status must be approved or rejected" });
    claim.status = req.body.status; claim.reviewedBy = req.user._id; claim.reviewedAt = new Date();
    await claim.save();
    if (claim.status === "approved") { claim.item.status = "claimed"; await claim.item.save(); }
    res.json({ claim });
  } catch (e) { next(e); }
});
module.exports = router;
