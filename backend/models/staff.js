const BaseUser = require("./baseUser");
const mongoose = require("mongoose");

const StaffSchema = new mongoose.Schema({
  gym: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Gym",
    required: true,
  },
  designation: String,
});

module.exports = BaseUser.discriminator("STAFF", StaffSchema);
