const express = require('express');
const mongoose = require('mongoose');
const paginate = require("mongoose-paginate-v2");

const productSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    quantity: {type: Number, required: true},
    category_id: {type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true},
    brand: {type: String, required: false},
    image: {type: Array, required: false},
    status: {type: String, enum: ['available', 'out_of_stock', 'hidden'], default: 'available', required: false},
},
    {
        collection: 'products',
        timestamps: true
    }
)

productSchema.index({ name: 'text', description: 'text', brand: 'text' });
productSchema.index({ name: 1, quantity: -1 });

productSchema.index({ category_id: 1, quantity: -1 });
productSchema.index({ category_id: 1, price: -1 });
productSchema.index({ category_id: 1, brand: 1 });

productSchema.index({ price: 1, status: 1 });

productSchema.plugin(paginate);

module.exports = mongoose.model('Product', productSchema);