const express = require("express");
const controller = require("../controller/auth.controller.js");
const router = express.Router();
const { verifyEmail } = require("../middleware/mail.middleware.js");
const { isAuthenticated } = require("../middleware/auth.middleware.js");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.post("/logout", isAuthenticated, controller.logout);
router.post("/refresh-token", controller.refreshToken);
router.post("/verify-email", verifyEmail);

module.exports = router;
