const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const protect = require("../middleware/auth");
const User = require("../models/User");

// Update personal details
router.put(
  "/update",
  protect,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    const fields = [
      "bio",
      "phone",
      "academicAchievements",
      "technicalSkills",
      "positionsOfResponsibility",
      "extraCurricular",
      "otherInformation",
      "socialLinks",
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    });

    await user.save();
    res.json(user);
  })
);

// Get logged-in user details
router.get(
  "/me",
  protect,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    res.json(user);
  })
);

module.exports = router;
