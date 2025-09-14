const service = require("../models/Service.model.js");

async function getAllServices(req, res) {
    try {
        const services = await service.find();
        res.status(200).json(services);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function getServiceById(req, res) {
    try {
        const { id } = req.params;
        const serviceItem = await service.findById(id); 
        if (!serviceItem) {
            return res.status(404).json({ message: "Service not found" });
        }
        res.status(200).json(serviceItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

}

async function createService(req, res) {
    try {
        const { name, description, price, type, estimated_time, status } = req.body;
        console.log(req.body);
        const newService = new service({ name, description, price, type, estimated_time, status });
        console.log(newService);
        await newService.save();
        res.status(201).json({ message: "Service created successfully", newService });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function updateService(req, res) {
    try {
        const { id } = req.params;  
        const { name, description, price, type, estimated_time, status } = req.body;
        const updatedService = await service.findByIdAndUpdate(id, { name, description, price, type, estimated_time, status }, { new: true });
        if (!updatedService) {
            return res.status(404).json({ message: "Service not found" });
        }
        res.status(200).json({ message: "Service updated successfully", updatedService });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function deleteService(req, res) {
    try {
        const { id } = req.params;
        const deletedService = await service.findByIdAndDelete(id);
        if (!deletedService) {
            return res.status(404).json({ message: "Service not found" });
        }
        res.status(200).json({ message: "Service deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getAllServices, getServiceById, createService, updateService, deleteService };