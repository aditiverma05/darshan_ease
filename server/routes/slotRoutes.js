const express = require("express");
const router = express.Router();

const {
  createSlot,
  getSlotsByTemple,
  getAllSlots,
  updateSlot,
  deleteSlot
} = require("../controllers/slotController");

const { protect } = require("../middleware/auth");
const { authorize } = require("../middleware/role");

// Get All Slots
router.get("/", getAllSlots);

// Create Slot (Admin or Organizer)
router.post("/", protect, authorize("ADMIN", "ORGANIZER"), createSlot);

// Get Slots by Temple (Public)
router.get("/:templeId", getSlotsByTemple);

// Update Slot
router.put("/:id", protect, authorize("ADMIN", "ORGANIZER"), updateSlot);

// Delete Slot
router.delete("/:id", protect, authorize("ADMIN", "ORGANIZER"), deleteSlot);

module.exports = router;