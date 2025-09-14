const express = require('express');
const mongoose = require('mongoose');

const repairRequestSchema = new mongoose.Schema({
    service_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    customer_name: { type: String, required: true },
    phone: { type: String, required: true , unique: true },
    email: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    repair_type: { type: String, enum: ['at_home', 'at_store'], required: true },
    problem_description: { type: String, required: true },
    status: { type: String, enum: ['new', 'in_progress', 'completed', 'cancelled'], required: true },
    hidden: { type: Boolean, default: false, required: false }
}, {
    collection: 'repair_requests',
    timestamps: true
});

repairRequestSchema.index({
    customer_name: 'text',
    phone: 'text',
    email: 'text',
    status: 'text',
})

module.exports = mongoose.model('RepairRequest', repairRequestSchema);