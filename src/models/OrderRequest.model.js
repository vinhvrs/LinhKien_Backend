const express = require('express');
const mongoose = require('mongoose');

const orderRequestSchema = new mongoose.Schema({
    items: [{
        product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Products', required: true },
        quantity: { type: Number, required: true, min: 1 }
    }],
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    note: { type: String, required: false },
    status: { type: String, enum: ['new', 'in_progress', 'completed', 'cancelled'], default: 'new', required: false },
    hidden: { type: Boolean, default: false, required: false }
}, {
    collection: 'order_requests',
    timestamps: true
});

orderRequestSchema.index({
    name: 'text',
    phone: 'text',
    email: 'text',
    status: 'text',
});

module.exports = mongoose.model('OrderRequest', orderRequestSchema);