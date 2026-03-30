const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, default: '' },
    email: { type: String, required: true },
    inquiryType: { type: String, default: 'General' },
    message: { type: String, default: '' },
    status: { type: String, enum: ['Pending', 'Reviewed', 'Approved'], default: 'Pending' },
    isRead: { type: Boolean, default: false },
    repliedAt: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Inquiry', inquirySchema);
