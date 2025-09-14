const express = require('express');
const mongoose = require('mongoose');

const orderRequestSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    cta_text: { type: String, required: true },
    cta_link: { type: String, required: true },
    image: { type: String, required: true }
}, {
    collection: 'banners',
    timestamps: true
});

module.exports = mongoose.model('Banner', orderRequestSchema);