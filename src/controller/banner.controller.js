const Banner = require('../models/Banner.model.js');
const FileService = require('../service/file.service.js');

async function getAllBanners(req, res){
    try {
        const q = req.query.q;
        const limit = parseInt(req.query.limit);
        const ord = req.query.ord === 'desc' ? -1 : 1;
        if (limit < 0 || limit > 50) {
            return res.status(400).json({ message: "Limit must be between 0 and 50" });
        }
        data = await Banner.find(q).limit(limit).sort({ createdAt: ord });
        const banners = data.map(banner => ({
            id: banner._id,
            title: banner.title,
            description: banner.description,
            cta_link: banner.cta_link,
            image: banner.image
        }));
        return res.status(200).json({ 
            "status": "success",
            data: banners
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function getBannerById(req, res){
    try {
        const { id } = req.params;
        const banner = await Banner.findById(id);
        return res.status(200).json(banner);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function createBanner(req, res){
    try {
        const { title, description, cta_text, cta_link, image } = req.body;
        const files = image ? [image] : req.files;
        if ((!files || files.length === 0) && !image) {
            return res.status(400).json({ message: "No files uploaded" });
        }
        for (const file of files) {
            const resultUrl = await FileService.uploadToCloudinary(file.buffer, cta_link);
            const payload = { title, description, cta_text, cta_link, image: resultUrl };
            await Banner.create(payload);
        }
        return res.status(201).json({message:"Banner created successfully"});
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function updateBanner(req, res){
    try {
        const { id } = req.params;
        const { title, description, cta_text, cta_link, image } = req.body;
        if (!id) {
            return res.status(400).json({ message: "Banner ID is required" });
        }
        const files = image ? [image] : req.files;
        if ((!files || files.length === 0) && !image) {
            return res.status(400).json({ message: "No files uploaded" });
        }
        let updatedBanner = null;
        for (const file of files) {
            const resultUrl = await FileService.uploadToCloudinary(file.buffer, cta_link);
            updatedBanner = await Banner.findByIdAndUpdate(
                id, { 
                    title, 
                    description, 
                    cta_text, 
                    cta_link: resultUrl, 
                    image: imageUrls[0] 
                }, { new: true });
        }
        return res.status(200).json({message:"Banner updated successfully", updatedBanner});
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function deleteBanner(req, res){
    try {
        const { id } = req.params;
        await Banner.findByIdAndDelete(id);
        return res.status(200).json({ message: "Banner deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = { getAllBanners, getBannerById, createBanner, updateBanner, deleteBanner };