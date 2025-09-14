const express = require('express');
const Router = express.Router();

const categoryServiceController = require('../controller/categoryService.controller.js');

Router.get('/', categoryServiceController.getAllCategoryServices);
Router.get('/:id', categoryServiceController.getCategoryServiceById);
Router.post('/', categoryServiceController.createCategoryService);
Router.put('/:id', categoryServiceController.updateCategoryService);
Router.delete('/:id', categoryServiceController.deleteCategoryService);

module.exports = Router;