const router = require("express").Router();
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const { protect, adminOnly } = require("../middleware/auth");
const upload = require("../middleware/upload");

// Public search, filtering and date sorting (custom feature).
router.get("/", async (req, res, next) => {
  try {
    const { q, category, location, type, sort = "newest", status = "open" } = req.query;
    const filter = {};
    if (status !== "all") filter.status = status;
    if (type && ["lost", "found"].includes(type)) filter.type = type;
    if (category) filter.category = new RegExp(category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (location) filter.location = new RegExp(location.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (q) filter.$text = { $search: q };
    const sortBy = sort === "oldest" ? { date: 1 } : { date: -1 };
    const items = await Item.find(filter).sort(sortBy).limit(100).populate("owner", "name");
    res.json({ count: items.length, items });
  } catch (e) { next(e); }
});
router.get("/mine", protect, async (req, res, next) => {
  try { res.json({ items: await Item.find({ owner: req.user._id }).sort({ createdAt: -1 }) }); }
  catch (e) { next(e); }
});
router.get("/:id", async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate("owner", "name");
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ item });
  } catch (e) { next(e); }
});
router.post("/", protect, upload.single("image"), async (req, res, next) => {
  try {
    const { title, type, category, description, location, date } = req.body;
    if (!title || !type || !category || !description || !location || !date) return res.status(400).json({ message: "Complete all required item fields" });
    if (!["lost", "found"].includes(type)) return res.status(400).json({ message: "Type must be lost or found" });
    const item = await Item.create({ title, type, category, description, location, date, image: req.file ? `/uploads/${req.file.filename}` : "", owner: req.user._id });
    res.status(201).json({ item });
  } catch (e) { next(e); }
});
router.patch("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.owner) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ message: "You cannot edit this listing" });
    const allowed = ["title", "category", "description", "location", "date", "status"];
    allowed.forEach(k => { if (req.body[k] !== undefined) item[k] = req.body[k]; });
    await item.save();
    res.json({ item });
  } catch (e) { next(e); }
});
router.delete("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.owner) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ message: "You cannot delete this listing" });
    await Claim.deleteMany({ item: item._id });
    await item.deleteOne();
    res.json({ message: "Listing deleted" });
  } catch (e) { next(e); }
});
module.exports = router;
