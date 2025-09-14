const CategoryService = require('../models/CategoryService.model.js');

async function getAllCategoryServices(req, res) {
    try {
        const categoryServices = await CategoryService.find();
        res.status(200).json(categoryServices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
}

async function getCategoryServiceById(req, res) {
    try {
        const { id } = req.params;
        const categoryServiceItem = await CategoryService.findById(id);
        if (!categoryServiceItem) {
            return res.status(404).json({ message: "CategoryService not found" });
        }
        res.status(200).json(categoryServiceItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function createCategoryService(req, res) {
    try {
        const { service_id, type } = req.body;
        if (!service_id || !type) {
            return res.status(400).json({ message: "service_id and type are required" });
        }
        const newCategoryService = new CategoryService({ service_id, type });
        await newCategoryService.save();
        res.status(201).json({ message: "CategoryService created successfully", categoryService: newCategoryService });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function updateCategoryService(req, res) {
    try {
        const { id } = req.params;
        const { service_id, type } = req.body;
        const categoryServiceItem = await CategoryService.findById(id);
        if (!categoryServiceItem) {
            return res.status(404).json({ message: "CategoryService not found" });
        }
        if (service_id) categoryServiceItem.service_id = service_id;
        if (type) categoryServiceItem.type = type;
        await categoryServiceItem.save();
        res.status(200).json({ message: "CategoryService updated successfully", categoryService: categoryServiceItem });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function deleteCategoryService(req, res) {
    try {
        const { id } = req.params;
        await CategoryService.findByIdAndDelete(id);
        res.status(200).json({ message: "CategoryService deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getAllCategoryServices, createCategoryService, getCategoryServiceById, updateCategoryService, deleteCategoryService };