const express = require("express");
const controller = require("../controller/category.controller.js");
const router = express.Router();

router.get("/", controller.getAllCategories);
router.post("/", controller.createCategory);
router.put("/:id", controller.updatedCategory);
router.delete("/:id", controller.deleteCategory);

module.exports = router;