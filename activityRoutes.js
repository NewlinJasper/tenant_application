const express = require("express");
const { getActivityLogs } = require("../controllers/activityController");
const authMiddleware = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/rbacMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.get("/", allowRoles("admin"), getActivityLogs);

module.exports = router;
