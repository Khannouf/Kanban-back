const express = require("express");
const router = express.Router();
const UserController = require("../controllers/user.controller");
const { authenticate } = require("../middleware/auth.middleware");

router.post("/register", UserController.createUser);
router.get("/profile", authenticate, UserController.getUser);
router.post("/login", UserController.login)

module.exports = router;