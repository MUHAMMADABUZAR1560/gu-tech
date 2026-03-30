const mongoose = require('mongoose');

const feeItemSchema = new mongoose.Schema({
    program: { type: String, required: true },
    year: { type: String, required: true },
    tuitionFee: { type: Number, default: 0 },
    registrationFee: { type: Number, default: 0 },
    examFee: { type: Number, default: 0 },
    otherFee: { type: Number, default: 0 },
    currency: { type: String, default: 'PKR' },
    notes: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('FeeItem', feeItemSchema);
