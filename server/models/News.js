const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    date: { type: String, required: true },
    category: { type: String, required: true },
    excerpt: { type: String, required: true },
    image: { type: String, required: true },
    color: { type: String, default: 'bg-brand-gold' },
    content: { type: String }, // HTML content
    author: { type: String, default: 'GU TECH Administration' },
    externalId: { type: String, sparse: true }, // For social media post IDs
    sourcePlatform: { type: String }, // e.g., 'LinkedIn', 'Instagram'
    sourceUrl: { type: String }, // Link back to original post
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('News', newsSchema);
