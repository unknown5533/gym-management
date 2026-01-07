const BaseUser = require("./baseUser");
const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
  gym: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Gym",
    required: true,
  },
  membership: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Membership",
  },
});

module.exports = BaseUser.discriminator("CLIENT", ClientSchema);
