const Service = require("../models/Service.model.js");
const FileService = require("../service/file.service.js");
const Banner = require("../models/Banner.model.js");

async function getAllServices(req, res) {
    try {
        const keyword = req.query.keyword || "";
        const limit = parseInt(req.query.limit) || 20;
        const page = parseInt(req.query.page) || 1;
        const skip = (page - 1) * limit;

        let services = await Service.find({ name: { $regex: keyword, $options: "i" } }).skip(skip).limit(limit);
        if (!services || services.length === 0) {
            services = await Service.find({ description: { $regex: keyword, $options: "i" } }).skip(skip).limit(limit);
        } 
        if (!services || services.length === 0) {
            services = await Service.find({ status: { $regex: keyword, $options: "i" } }).skip(skip).limit(limit);
        }
        if (!services || services.length === 0) {
            services = await Service.find({ type: { $regex: keyword, $options: "i" } }).skip(skip).limit(limit);
        }
        if (!services || services.length === 0) {
            return res.status(404).json({ message: "No services found" });    
        }

        const payload = services.map(s => ({
            id: s._id,
            name: s.name,
            price_estimated: s.price,
            short_description: s.description,
            image_url: s.image,
            available: s.status === 'active' ? true : false,
        }));

        return res.status(200).json({ status: "success", data: payload,
            pagination: {
                current_page: page,
                total_page:  Math.ceil(services.length / limit),
                total_items: services.length
            }
        });

    } catch (error) {
    res.status(500).json({ message: error.message });
}
}

async function getServiceById(req, res) {
    try {
        const { id } = req.params;
        const serviceItem = await Service.findById(id);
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
        const { name, description, price, type, estimated_time, status, image } = req.body;

        const files = image ? [image] : req.files;

        const uploadedFiles = await FileService.uploadMultipleToCloudinary(files);
        for (const file of uploadedFiles) {
            await Banner.create({
                title: name,
                description: description,
                cta_text: "View services",
                cta_link: `/services/${name}`,
                image: file
            });
        }
        const newService = new Service({ name, description, price, type, estimated_time, status, image: uploadedFiles });
        await newService.save();
        res.status(201).json({ status: "success", message: "Service created successfully", newService });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function updateService(req, res) {
    try {
        const { id } = req.params;
        const { name, description, price, type, estimated_time, status, image } = req.body;

        const files = image ? [image] : req.files;
        let uploadedFiles = [];
        if (files && files.length > 0) {
            uploadedFiles = await FileService.uploadMultipleToCloudinary(files);
        }
        for (const file of uploadedFiles) {
            await Banner.create({
                title: name,
                description: description,
                cta_text: "View services",
                cta_link: `/services/${name}`,
                image: file
            });
        }
        
        const updatedService = await Service.findByIdAndUpdate(id, { name, description, price, type, estimated_time, status, image: uploadedFiles }, { new: true });
        if (!updatedService) {
            return res.status(404).json({ message: "Service not found" });
        }
        res.status(200).json({ status: "success", message: "Service updated successfully", updatedService });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function hideService(req, res) {
    try {
        const { id } = req.params;
        const hiddenService = await Service.findByIdAndUpdate(id, { status: "inactive" }, { new: true });
        if (!hiddenService) {
            return res.status(404).json({ message: "Service not found" });
        }
        res.status(200).json({ message: "Service hidden successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getAllServices, getServiceById, createService, updateService, hideService };