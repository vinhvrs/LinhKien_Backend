const express = require("express");
const controller = require("../controller/service.controller.js");
const router = express.Router();
const multer = require("multer");
const upload = multer();

router.get("/", controller.getAllServices);
router.get("/:id", controller.getServiceById);
router.post("/", upload.array("image"), controller.createService);
router.put("/:id", upload.array("image"), controller.updateService);
router.patch("/:id", controller.hideService);

module.exports = router;