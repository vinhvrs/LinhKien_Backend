const Category = require("../models/Category.model.js");

async function getAllCategories(req, res){
    try {
        const q = req.query.q;
        const limit = parseInt(req.query.limit);
        const ord = req.query.ord === 'desc' ? -1 : 1;
        if (limit < 0 || limit > 50) {
            return res.status(400).json({ message: "Limit must be between 0 and 50" });
        }   
        let filter = {};
        if (q) {
            filter.$text = { $search: q };
        }   
        const categories = await Category.find(filter).limit(limit).sort({ createdAt: ord });
        return res.status(200).json(categories);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }   
}

async function getCategoryById(req, res){
    try {
        const { id } = req.params;
        const category = await Category.findById(id);
        return res.status(200).json(category);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

async function createCategory(req, res){
    try {
        const { name, description } = req.body;
        await new Category({ name, description }).save();

        return res.status(201).json({ message: "Category created successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

async function updatedCategory(req, res){
    try {
        const { id } = req.params;
        const { name, description } = req.body;
        const updatedCategory = await Category.findByIdAndUpdate(id, {
            name,
            description
        }, { new: true });
        return res.status(200).json({ message: "Category updated successfully", updatedCategory });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

async function deleteCategory(req, res){
    try {
        const { id } = req.params;
        await Category.findByIdAndDelete(id);
        return res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { getAllCategories, getCategoryById, createCategory, updatedCategory, deleteCategory };