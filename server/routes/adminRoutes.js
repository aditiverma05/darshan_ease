const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getMonthlyAnalytics,
  exportBookingsReport
} = require("../controllers/adminController");

const { protect } = require("../middleware/auth");
const { authorize } = require("../middleware/role");

/*
----------------------------------
ADMIN ONLY ROUTES
----------------------------------
*/

router.get("/dashboard", protect, authorize("ADMIN"), getDashboardStats);

router.get("/stats", protect, authorize("ADMIN"), getDashboardStats);

router.get("/analytics", protect, authorize("ADMIN"), getMonthlyAnalytics);

router.get("/export", protect, authorize("ADMIN"), exportBookingsReport);

module.exports = router;