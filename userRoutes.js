const express = require("express");
const { getOrganizationUsers } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/rbacMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.get("/", allowRoles("admin"), getOrganizationUsers);

module.exports = router;
