const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    pic: { type: String, default: "" },
    bio: { type: String, default: "" },
    resume: { type: String, default: "" },
    phone: { type: String, default: "" },
    academicAchievements: { type: String, default: "" },
    technicalSkills: { type: String, default: "" },
    positionsOfResponsibility: { type: String, default: "" },
    extraCurricular: { type: String, default: "" },
    otherInformation: { type: String, default: "" },

    // Flexible social links
    socialLinks: [
      {
        platform: { type: String, required: true }, // platform name
        url: { type: String, required: true }, // link
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
