const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
    name: { type: String, required: true },
    title: { type: String, required: true },
    department: { type: String, required: true },
    image: { type: String, default: '' },
    bio: { type: String, default: '' },
    email: { type: String, default: '' },
    specialization: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Faculty', facultySchema);
