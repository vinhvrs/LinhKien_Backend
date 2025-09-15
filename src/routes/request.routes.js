const express = require('express');
const Router = express.Router();
const requestController = require('../controller/request.controller.js');

Router.post('/order-requests', requestController.createOrderRequest);
Router.post('/repair-requests', requestController.createRepairRequest);
Router.post('/contact', requestController.createContactRequest);
Router.get('/requests', requestController.getAllRequests);
Router.put('/requests/:id', requestController.updateRequest);
Router.patch('/requests/:id/hide', requestController.hideRequest);

module.exports = Router;