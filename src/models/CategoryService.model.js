const mongoose = require('mongoose');

const categoryServiceSchema = new mongoose.Schema({
    service_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    type: { type: String, enum: ['Computer', 'Laptop', 'Mobile', 'Tablet'], required: true },
}, {
    collection: 'category_services',
    timestamps: true
});

module.exports = mongoose.model('CategoryService', categoryServiceSchema);