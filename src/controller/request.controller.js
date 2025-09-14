const Order = require('../models/OrderRequest.model.js');
const Repair = require('../models/RepairRequest.model.js');
const Contact = require('../models/ContactRequest.model.js');

// ========================= Order Requests =========================

async function getOrderRequests() {
    return await Order.find();
}

async function createOrderRequest(req, res) {
    try {
        const { product_id, customer_name, phone, email, note, status } = req.body;
        if (!product_id || !customer_name || !phone || !email || !note || !status) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newOrderRequest = new Order({ product_id, customer_name, phone, email, note, status });
        await newOrderRequest.save();
        res.status(201).json({ message: "OrderRequest created successfully", orderRequest: newOrderRequest });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// ========================= Repair Requests =========================

async function getRepairRequests() {
    return await Repair.find();
}

async function createRepairRequest(req, res) {
    try {
        const { service_id, customer_name, phone, email, address, repair_type, problem_description, status } = req.body;
        if (!service_id || !customer_name || !phone || !email || !address || !repair_type || !problem_description || !status) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newRepairRequest = new Repair({ service_id, customer_name, phone, email, address, repair_type, problem_description, status });
        await newRepairRequest.save();
        res.status(201).json({ message: "RepairRequest created successfully", repairRequest: newRepairRequest });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// ========================= Contact Requests =========================

async function getContactRequests() {
    return await Contact.find();
}   

async function createContactRequest(req, res) {
    try {
        const { customer_name, phone, email, message, status } = req.body;
        if (!customer_name || !phone || !email || !message || !status) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newContactRequest = new Contact({ customer_name, phone, email, message, status });
        await newContactRequest.save();
        res.status(201).json({ message: "ContactRequest created successfully", contactRequest: newContactRequest });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// ============================= Requests =============================

async function getAllRequests(req, res) {
    try {
        const [orderRequests, repairRequests, contactRequests] = await Promise.all([
            getOrderRequests(),
            getRepairRequests(),
            getContactRequests()
        ]);
        res.status(200).json({
            orderRequests,
            repairRequests,
            contactRequests
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
}

async function updateRequest(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!id || !status) {
            return res.status(400).json({ message: "ID and status are required" });
        }

        let updatedRequest = await Order.findByIdAndUpdate(id, { status }, { new: true });
        if (!updatedRequest) {
            updatedRequest = await Repair.findByIdAndUpdate(id, { status }, { new: true });
        } 
        if (!updatedRequest) {
            updatedRequest = await Contact.findByIdAndUpdate(id, { status }, { new: true });
        }

        if (!updatedRequest) {
            return res.status(404).json({ message: "Request not found" });
        }

        res.status(200).json({ message: "Request updated successfully", request: updatedRequest });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function hideRequest(req, res) {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "ID is required" });
        }

        let deletedRequest = await Order.findById(id);
        if (deletedRequest) {
            deletedRequest.hidden = true;
            await deletedRequest.save();
            return res.status(200).json({ message: "Order request hidden successfully" });
        }
        deletedRequest = await Repair.findById(id);
        if (deletedRequest) {
            deletedRequest.hidden = true;
            await deletedRequest.save();
            return res.status(200).json({ message: "Repair request hidden successfully" });
        }
        deletedRequest = await Contact.findById(id);
        if (deletedRequest) {
            deletedRequest.hidden = true;
            await deletedRequest.save();
            return res.status(200).json({ message: "Contact request hidden successfully" });
        }
        return res.status(404).json({ message: "Request not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { createOrderRequest, createRepairRequest, createContactRequest, getAllRequests, updateRequest, hideRequest };
