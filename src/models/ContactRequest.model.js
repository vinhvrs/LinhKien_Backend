const express = require('express');
const mongoose = require('mongoose');

const contactRequestSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    message: { type: String, required: true },
    subject: { type: String, required: false },
    note: { type: String, required: false },
    status: { type: String, enum: ['new', 'in_progress', 'completed'], default: 'new', required: false },
    hidden: { type: Boolean, default: false, required: false }
}, {
    collection: 'contact_requests',
    timestamps: true
});

contactRequestSchema.index({
    name: 'text',
    phone: 'text',
    email: 'text',
    status: 'text',
})

module.exports = mongoose.model('ContactRequest', contactRequestSchema);