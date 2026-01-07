const BaseUser = require("./baseUser");
const mongoose = require("mongoose");

const GymOwnerSchema = new mongoose.Schema({
  gyms: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Gym",
    },
  ],
});

module.exports = BaseUser.discriminator("GYM_OWNER", GymOwnerSchema);
