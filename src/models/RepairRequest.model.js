const express = require('express');
const mongoose = require('mongoose');

const repairRequestSchema = new mongoose.Schema({
    service_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true , unique: true },
    email: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    repair_type: { type: String, enum: ['at_home', 'at_store'], required: true },
    problem_description: { type: String, required: true },
    note: { type: String, required: false },
    status: { type: String, enum: ['new', 'in_progress', 'completed', 'cancelled'], default: 'new', required: false },
    hidden: { type: Boolean, default: false, required: false }
}, {
    collection: 'repair_requests',
    timestamps: true
});

repairRequestSchema.index({
    name: 'text',
    phone: 'text',
    email: 'text',
    status: 'text',
})

module.exports = mongoose.model('RepairRequest', repairRequestSchema);