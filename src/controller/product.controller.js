const Product = require("../models/Product.model.js");
const Banner = require("../models/Banner.model.js");
const Category = require("../models/Category.model.js");
const FileService = require('../service/file.service.js');


async function getAllProducts(req, res) {
    try {
        const category = req.query.category;
        const keyword = req.query.keyword;
        let category_id = null;
        if (category) {
            category_id = (await Category.findOne({ name: category }))._id;
        }

        const limit = parseInt(req.query.limit) || 20;
        const order = req.query.ord === 'desc' ? -1 : 1;
        const page = parseInt(req.query.page) || 1;
        const skip = (page - 1) * limit;
        let products = await Product.find().sort({ created_at: order }).skip(skip).limit(limit);

        if (limit < 0 || limit > 100) {
            return res.status(400).json({ message: "Limit must be between 0 and 100" });
        }

        if (category_id) {
            products = await Product.find({ category_id }).sort({ created_at: order }).skip(skip).limit(limit);
            if (!products || products.length === 0) {
                return res.status(404).json({ message: "No products found in this category" });
            }
        }

        if (keyword) {
            products = await Product.find({ name: { $regex: keyword, $options: "i" } }).sort({ created_at: order }).skip(skip).limit(limit);
            if (!products || products.length === 0) {
                products = await Product.find({ description: { $regex: keyword, $options: "i" } }).sort({ created_at: order }).skip(skip).limit(limit);
            }
            if (!products || products.length === 0) {
                products = await Product.find({ brand: { $regex: keyword, $options: "i" } }).sort({ created_at: order }).skip(skip).limit(limit);
            }
            if (!products || products.length === 0) {
                return res.status(404).json({ message: "No products found" });
            }
        }

        res.status(200).json({
            message: "Products retrieved successfully",
            products: {
                data: products,
            },
            pagination: {
                current_page: products.page,
                total_pages: products.totalPages,
                total: products.totalDocs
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
        const { name, description, price, quantity, category_id, image } = req.body;
        // if (name.length > 200) {
        //     return res.status(400).json({ message: "Name is too long" });
        // }

        // if (description.length > 2000) {
        //     return res.status(400).json({ message: "Description is too long" });
        // }

        // if (price < 0) {
        //     return res.status(400).json({ message: "Price must be positive" });
        // }

        // if (quantity < 0) {
        //     return res.status(400).json({ message: "Quantity must be positive" });
        // }

        const files = image ? [image] : req.files;
        const uploadedFiles = await FileService.uploadMultipleToCloudinary(files);
        console.log(uploadedFiles);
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
            image: uploadedFiles
        });

        res.status(201).json({
            message: "Product created successfully",
            newProduct
        });
    } catch (error) {
        res.status(500).json({ message: "products error: " + error.message });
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

        let updates = {};

        if (name) {
            if (name.length > 200) {
                return res.status(400).json({ message: "Name is too long" });
            }
            updates.name = name;
        }
        if (description) {
            if (description.length > 2000) {
                return res.status(400).json({ message: "Description is too long" });
            }
            updates.description = description;
        }
        if (price) {
            if (price < 0) {
                return res.status(400).json({ message: "Price must be positive" });
            }
            updates.price = price;
        }
        if (quantity) {
            if (quantity < 0) {
                return res.status(400).json({ message: "Quantity must be positive" });
            }
            updates.quantity = quantity;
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
            updates.image = uploadedFiles;
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, { ...updates }, { new: true });
        res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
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
        await Product.findByIdAndUpdate(id, { status: 'hidden' }, { new: true });
        res.status(200).json({ message: "Product hidden successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, hideProduct };