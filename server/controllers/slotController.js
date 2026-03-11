const DarshanSlot = require("../models/DarshanSlot");
const Temple = require("../models/Temple");

// ============================
// Create Slot
// ============================
exports.createSlot = async (req, res) => {
  try {
    const {
      templeId,
      date,
      startTime,
      endTime,
      availableSeats,
      price
    } = req.body;

    const temple = await Temple.findById(templeId);

    if (!temple) {
      return res.status(404).json({ message: "Temple not found" });
    }

    // 🔐 Organizer ownership check
    if (req.user.role === "ORGANIZER") {
      if (!temple.organizer) {
        return res.status(400).json({
          message: "Temple does not have an assigned organizer"
        });
      }

      if (temple.organizer.toString() !== req.user.id) {
        return res.status(403).json({
          message: "You can only create slots for your own temple"
        });
      }
    }

    const slot = await DarshanSlot.create({
      templeId,
      date,
      startTime,
      endTime,
      availableSeats,
      price
    });

    res.status(201).json(slot);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================
// Get Slots by Temple
// ============================
exports.getSlotsByTemple = async (req, res) => {
  try {
    const slots = await DarshanSlot.find({
      templeId: req.params.templeId
    });

    res.json(slots);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================
// Get All Slots
// ============================
exports.getAllSlots = async (req, res) => {
  try {
    const slots = await DarshanSlot.find().populate("templeId");
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================
// Update Slot
// ============================
exports.updateSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    const temple = await Temple.findById(slot.templeId);

    // 🔐 Organizer ownership check
    if (req.user.role === "ORGANIZER") {
      if (temple.organizer.toString() !== req.user.id) {
        return res.status(403).json({
          message: "You can only update your own temple slots"
        });
      }
    }

    Object.assign(slot, req.body);
    await slot.save();

    res.json(slot);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================
// Delete Slot
// ============================
exports.deleteSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    const temple = await Temple.findById(slot.templeId);

    // 🔐 Organizer ownership check
    if (req.user.role === "ORGANIZER") {
      if (temple.organizer.toString() !== req.user.id) {
        return res.status(403).json({
          message: "You can only delete your own temple slots"
        });
      }
    }

    await slot.deleteOne();

    res.json({ message: "Slot deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};