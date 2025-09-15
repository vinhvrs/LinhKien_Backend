const Order = require('../models/OrderRequest.model.js');
const Repair = require('../models/RepairRequest.model.js');
const Contact = require('../models/ContactRequest.model.js');
const CategoryService = require('../models/CategoryService.model.js');
const Email = require('../service/mail.service.js');

// ========================= Order Requests =========================

async function getOrderRequests() {
    return await Order.find();
}

async function createOrderRequest(req, res) {
    try {
        const { items, name, phone, email, note } = req.body;
        let product_id = [], quantity = [];
        items.forEach(item => {
            product_id.push(item.product_id);
            quantity.push(item.quantity);
        });

        for (let i = 0; i < items.length; i++) {
            if (!product_id[i] || !quantity[i] || quantity[i] < 1) {
                return res.status(400).json({ message: "Each item must have a valid product_id and quantity >= 1" });
            }
        }

        if (!name || !phone || !email || !note) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newOrderRequest = await Order.create({ 
            items: items, 
            name: name,
            phone: phone, 
            email: email, 
            note: note 
        });

        const HTML_CONTENT = `<h1>Order Request</h1> 
                        <p><strong>Name:</strong> ${name}</p> 
                        <p><strong>Phone:</strong> ${phone}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Note:</strong> ${note}</p>
                        <p><strong>Items:</strong> ${items.map(item => `<br>Product ID: ${item.product_id}, Quantity: ${item.quantity}`).join('')}</p>`;
        Email.sendEmail('vinhvrs147@gmail.com', "New Order Request", HTML_CONTENT)
            .then(() => console.log("Order request email sent"))
            .catch((error) => console.error("Error sending order request email:", error));

        res.status(201).json({ status:"success", message: "OrderRequest created successfully", orderRequest: newOrderRequest.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// ========================= Repair Requests =========================

async function getRepairRequests() {
    try {
        let repairs = await Repair.find();

        let payloads = [];
        for (let repair of repairs) {
            let service = await CategoryService.findById(repair.service_id);
            let payload = {
                id: repair._id,
                device: service ? service.type : "Unknown",
                name: repair.name,
                phone: repair.phone,
                email: repair.email,
                address: repair.address,
                repair_type: repair.repair_type,
                problem_description: repair.problem_description,
                note: repair.note,
                status: repair.status,
                hidden: repair.hidden,
                createdAt: repair.createdAt,
                updatedAt: repair.updatedAt
            };
            payloads.push(payload);
        }

        return payloads;

    } catch (error) {
        console.error("Error fetching repair requests:", error);
        throw error;
    }
}

async function createRepairRequest(req, res) {
    try {
        const { device_type, name, phone, email, address, repair_type, issue_description, note } = req.body;
        let service = await CategoryService.findOne({ type: device_type });
        if (!service) {
            return res.status(400).json({ message: "Invalid device type" });
        }

        const service_id = service._id;

        console.log(service_id, name, phone, email, address, repair_type, issue_description, note);

        if (!service_id || !name || !phone || !email || !address || !repair_type || !issue_description || !note) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newRepairRequest = new Repair({ 
            service_id, 
            name, 
            phone: phone, 
            email: email, 
            address, 
            repair_type, 
            problem_description: issue_description, 
            note 
        });
        await newRepairRequest.save();

        const HTML_CONTENT = `<h1>Repair Request</h1> 
                        <p><strong>Device Type:</strong> ${device_type}</p> 
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Phone:</strong> ${phone}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Address:</strong> ${address}</p>
                        <p><strong>Repair Type:</strong> ${repair_type}</p>
                        <p><strong>Issue Description:</strong> ${issue_description}</p>
                        <p><strong>Note:</strong> ${note}</p>`;
        Email.sendEmail('vinhvrs147@gmail.com', "New Repair Request", HTML_CONTENT)
            .then(() => console.log("Repair request email sent"))
            .catch((error) => console.error("Error sending repair request email:", error));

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
        const { name, phone, email, message, subject } = req.body;
        if (!name || !phone || !email || !message || !subject ) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newContactRequest = new Contact({ name, phone, email, message, subject });

        const HTML_CONTENT = `<h1>Contact Request</h1> 
                        <p><strong>Name:</strong> ${name}</p> 
                        <p><strong>Phone:</strong> ${phone}</p> 
                        <p><strong>Email:</strong> ${email}</p> 
                        <p><strong>Subject:</strong> ${subject}</p> 
                        <p><strong>Message:</strong> ${message}</p>`;

        Email.sendEmail('vinhvrs147@gmail.com', "Contact Request Received", HTML_CONTENT)
            .then(() => console.log("Contact confirmation email sent"))
            .catch((error) => console.error("Error sending contact confirmation email:", error));
        await newContactRequest.save();
        res.status(201).json({ status: "success", message: "ContactRequest created successfully", contactRequest: newContactRequest });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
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
