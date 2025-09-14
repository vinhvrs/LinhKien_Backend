const express = require("express");
const controller = require("../controller/banner.controller.js");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const { verifyToken, isAuthenticated, authorizeRoles } = require("../middleware/auth.middleware.js");
const router = express.Router();

router.get("/", controller.getAllBanners);
router.post("/", verifyToken, isAuthenticated, authorizeRoles("admin"), upload.array("image"), controller.createBanner);
router.put("/:id", verifyToken, isAuthenticated, authorizeRoles("admin"), upload.array("image"), controller.updateBanner);
router.delete("/:id", verifyToken, isAuthenticated, authorizeRoles("admin"), controller.deleteBanner);

module.exports = router;