const mongoose = require("mongoose");

const PortfolioItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: String,
    projectUrl: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("PortfolioItem", PortfolioItemSchema);
