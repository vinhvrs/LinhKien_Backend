const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    createdAt: { type: Date, default: Date.now, expires: '2h' } // Session expires after 2 hours
});

const Session = mongoose.model('Session', sessionSchema);
module.exports = Session;