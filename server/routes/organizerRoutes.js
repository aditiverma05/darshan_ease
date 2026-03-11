const express = require("express");
const router = express.Router();

const { getOrganizerStats } = require("../controllers/organizerController");
const { protect } = require("../middleware/auth");
const { authorize } = require("../middleware/role");

router.get("/stats", protect, authorize("ORGANIZER"), getOrganizerStats);

module.exports = router;