const express = require('express');
const mongoose = require('mongoose');

const contactRequestSchema = new mongoose.Schema({
    customer_name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    message: { type: String, required: true },
    status: { type: String, enum: ['new', 'in_progress', 'completed'], required: true },
    hidden: { type: Boolean, default: false, required: false }
}, {
    collection: 'contact_requests',
    timestamps: true
});

contactRequestSchema.index({
    customer_name: 'text',
    phone: 'text',
    email: 'text',
    status: 'text',
})

module.exports = mongoose.model('ContactRequest', contactRequestSchema);