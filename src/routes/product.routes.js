const express = require("express");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const controller = require("../controller/product.controller.js");
const router = express.Router();

router.get("/", controller.getAllProducts);
router.get("/:id", controller.getProductById);
router.post("/", upload.array("images"), controller.createProduct);
router.put("/:id", upload.array("images"), controller.updateProduct);
router.patch("/:id", controller.hideProduct);

module.exports = router;