const express = require('express');
const mongoose = require('mongoose');

const orderRequestSchema = new mongoose.Schema({
    product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Products', required: true },
    customer_name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    note: { type: String, required: true },
    status: { type: String, enum: ['new', 'in_progress', 'completed', 'cancelled'], required: true },
    hidden: { type: Boolean, default: false, required: false }
}, {
    collection: 'order_requests',
    timestamps: true
}
);

orderRequestSchema.index({
    customer_name: 'text',
    phone: 'text',
    email: 'text',
    status: 'text',
});

module.exports = mongoose.model('OrderRequest', orderRequestSchema);