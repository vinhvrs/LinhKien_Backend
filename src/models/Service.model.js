const express = require ('express');
const mongoose = require ('mongoose');

const serviceSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    type:{type: String, enum: ['at_home', 'at_store'], required: true},
    estimated_time: {type: String, required: true},
    image: {type: Array, default: [], required: false},
    status: {type: String, enum: ['active', 'inactive', 'hidden'], required: true},
},{
    collection: 'services',
    timestamps: true
});

serviceSchema.index({
    name: 'text',
    type: 'text',
    description: 'text',
    status: 'text'
});

module.exports = mongoose.model('Service', serviceSchema);