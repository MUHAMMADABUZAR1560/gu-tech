const mongoose = require('mongoose');

const jobVacancySchema = new mongoose.Schema({
    title: { type: String, required: true },
    department: { type: String, required: true },
    type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Visiting'], default: 'Full-time' },
    location: { type: String, default: 'Karachi, Pakistan' },
    description: { type: String, required: true },
    requirements: { type: String },
    deadline: { type: String },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('JobVacancy', jobVacancySchema);
