const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  slotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "DarshanSlot",
    required: true
  },
  bookingDate: {
    type: Date,
    default: Date.now
  },
  totalAmount: {
    type: Number,
    required: true
  },
  numberOfSeats: {
  type: Number,
  required: true
}
},{ timestamps: true });

module.exports = mongoose.model("Booking", BookingSchema);