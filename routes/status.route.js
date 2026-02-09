const express = require("express");
const router = express.Router();
const StatusController = require("../controllers/status.controller");
const { authenticate } = require("../middleware/auth.middleware");

router.use(authenticate);

router.post("/", StatusController.createStatus);
router.get("/", StatusController.getStatus);
router.patch("/:id", StatusController.updateStatus);
router.delete("/:id", StatusController.deleteStatus);

module.exports = router;