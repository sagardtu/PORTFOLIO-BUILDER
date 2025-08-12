const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const protect = require("../middleware/auth");
const PortfolioItem = require("../models/PortfolioItem");
const User = require("../models/User");

// create portfolio item
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { title, description, projectUrl } = req.body;
    const item = await PortfolioItem.create({
      user: req.user._id,
      title,
      description,
      projectUrl,
    });
    res.status(201).json(item);
  })
);

// // update item
// router.put(
//   "/:id",
//   protect,
//   asyncHandler(async (req, res) => {
//     const item = await PortfolioItem.findById(req.params.id);
//     if (!item) {
//       res.status(404);
//       throw new Error("Not found");
//     }
//     if (item.user.toString() !== req.user._id.toString()) {
//       res.status(403);
//       throw new Error("Not allowed");
//     }
//     Object.assign(item, req.body);
//     const updated = await item.save();
//     res.json(updated);
//   })
// );

// delete route

router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const item = await PortfolioItem.findById(req.params.id);
    if (!item) {
      res.status(404);
      throw new Error("Not found");
    }
    if (item.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not allowed");
    }

    await item.deleteOne();
    res.json({ message: "Deleted" });
  })
);

// get public portfolio by username
router.get(
  "/user/:username",
  asyncHandler(async (req, res) => {
    const user = await User.findOne(
      { username: req.params.username },
      "-password -email -__v" // exclude sensitive fields
    ).lean();

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    const items = await PortfolioItem.find({ user: user._id }).sort({
      createdAt: -1,
    });

    res.json({ user, items });
  })
);

// get logged-in user's portfolio items
router.get(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const items = await PortfolioItem.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(items);
  })
);

module.exports = router;
