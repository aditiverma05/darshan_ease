const Booking = require("../models/Booking");
const DarshanSlot = require("../models/DarshanSlot");

// Create Booking
exports.createBooking = async (req, res) => {
  try {
    const { slotId, numberOfSeats } = req.body;

    // Check slot exists
   const slot = await DarshanSlot.findOneAndUpdate(
  { _id: slotId, availableSeats: { $gte: numberOfSeats } },
  { $inc: { availableSeats: -numberOfSeats } },
  { new: true }
);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    // Check seat availability
    if (slot.availableSeats < numberOfSeats) {
      return res.status(400).json({ message: "Not enough seats available" });
    }

    // Deduct seats
    slot.availableSeats -= numberOfSeats;
    await slot.save();

    // Calculate total
    const totalAmount = numberOfSeats * slot.price;

    // Create booking
   const booking = await Booking.create({
  userId: req.user._id,
  slotId,
  numberOfSeats,
  bookingDate: new Date(),
  totalAmount
});

    res.status(201).json(booking);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate("slotId")
      .populate({
        path: "slotId",
        populate: { path: "templeId" }
      });

    res.json(bookings);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Make sure user owns this booking
    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to cancel this booking" });
    }

    // Find slot
    const slot = await DarshanSlot.findById(booking.slotId);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    // Restore seats
    slot.availableSeats += booking.numberOfSeats;
    await slot.save();

    // Delete booking
    await booking.deleteOne();

    res.json({ message: "Booking cancelled and seats restored" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};