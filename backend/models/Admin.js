const BaseUser = require("./baseUser");
const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema({
  isSuperAdmin: {
    type: Boolean,
    default: false,
  },
});

module.exports = BaseUser.discriminator("ADMIN", AdminSchema);
