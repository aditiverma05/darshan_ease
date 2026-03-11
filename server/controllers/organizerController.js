const Temple = require("../models/Temple");
const DarshanSlot = require("../models/DarshanSlot");
const Booking = require("../models/Booking");

exports.getOrganizerStats = async (req, res) => {
  try {
    // Find temples owned by this organizer
    const temples = await Temple.find({ organizer: req.user.id });

    const templeIds = temples.map(t => t._id);

    // Find slots under those temples
    const slots = await DarshanSlot.find({
      templeId: { $in: templeIds }
    });

    const slotIds = slots.map(s => s._id);

    // Get booking stats
    const totalBookings = await Booking.countDocuments({
      slotId: { $in: slotIds }
    });

    const revenueData = await Booking.aggregate([
      {
        $match: { slotId: { $in: slotIds } }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" }
        }
      }
    ]);

    const totalRevenue =
      revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    res.json({
      totalTemples: temples.length,
      totalSlots: slots.length,
      totalBookings,
      totalRevenue
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};