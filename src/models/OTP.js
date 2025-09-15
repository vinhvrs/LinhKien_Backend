const mongoose = require('mongoose');

const OTPSchema = new mongoose.Schema({
    _userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    code: { type: String, required: true },
    expireAt: { type: Date, default: Date.now() + 5*60*1000, index: { expires: 60 } }
});

const OTP = mongoose.model('OTP', OTPSchema);

module.exports = OTP;
