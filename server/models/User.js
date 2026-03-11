const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: String,
  address: String,
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["USER", "ORGANIZER", "ADMIN"],
    default: "USER"
  }
});

module.exports = mongoose.model("User", UserSchema);