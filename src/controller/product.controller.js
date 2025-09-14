const Product = require("../models/Product.model.js");
const Banner = require("../models/Banner.model.js");
const FileService = require('../service/file.service.js');

async function getAllProducts(req, res) {
    try {
        const name = req.query.name;
        const category = req.query.category;
        const keywords = req.query.keywords;
        const limit = parseInt(req.query.limit) || 20;
        const order = req.query.ord === 'desc' ? -1 : 1;
        const page = parseInt(req.query.page) || 1;

        if (limit < 0 || limit > 100) {
            return res.status(400).json({ message: "Limit must be between 0 and 100" });
        }

        let filter = {};
        if (name) {
            filter.$text = { $search: name };
        }
        if (category) {
            filter.category = category;
        }
        if (keywords) {
            filter.keywords = { $in: keywords.split(",") };
        }

        let options = {
            page,
            limit,
            sort: { created_at: order }
        }

        const products = await Product.paginate(filter, options);

        res.status(200).json({
            products: {
                message: "Products retrieved successfully",
                data: products.docs,
                total: products.totalDocs,
                limit: products.limit,
                page: products.page,
                pages: products.totalPages
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function getProductById(req, res) {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function createProduct(req, res) {
    try {
        const { name, description, price, quantity, category_id, image, } = req.body;

        if (name.length > 200) {
            return res.status(400).json({ message: "Name is too long" });
        }

        if (description.length > 2000) {
            return res.status(400).json({ message: "Description is too long" });
        }

        if (price < 0) {
            return res.status(400).json({ message: "Price must be positive" });
        }

        if (quantity < 0) {
            return res.status(400).json({ message: "Quantity must be positive" });
        }

        const files = image ? [image] : req.files;
        const uploadedFiles = await FileService.uploadMultipleToCloudinary(files);
        for (const file of uploadedFiles) {
            await Banner.create({
                title: name,
                description: description,
                cta_text: "View Product",
                cta_link: `/products/${name}`,
                image: file
            });
        }

        const newProduct = await Product.create({
            name,
            description,
            price,
            quantity,
            category_id,
            status: 'hidden',
            image: uploadedFiles
        });

        res.status(201).json({ 
            message: "Product created successfully",
            newProduct 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function updateProduct(req, res) {
    try {
        const { id } = req.params;
        const { name, description, price, quantity, status, image } = req.body;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        const updates = req.body;
        if (updates.name && updates.name.length > 200) {
            return res.status(400).json({ message: "Name is too long" });
        }
        if (updates.description && updates.description.length > 2000) {
            return res.status(400).json({ message: "Description is too long" });
        }
        if (updates.price && updates.price < 0) {
            return res.status(400).json({ message: "Price must be positive" });
        }
        if (updates.quantity && updates.quantity < 0) {
            return res.status(400).json({ message: "Quantity must be positive" });
        }

        const files = image ? [image] : req.files;
        const uploadedFiles = await FileService.uploadMultipleToCloudinary(files);
        for (const file of uploadedFiles) {
            await Banner.create({
                title: name,
                description: description,
                cta_text: "View Product",
                cta_link: `/products/${name}`,
                image: file
            });
        }

        if (uploadedFiles.length > 0) {
            updates.images = uploadedFiles;
        }

        product.set(updates);
        await product.save();
        res.status(200).json({ message: "Product updated successfully", product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function hideProduct(req, res) {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        product.status = 'hidden';
        await product.save();
        res.status(200).json({ message: "Product hidden successfully", product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, hideProduct };