const express = require('express');
const router = express.Router();
const News = require('../models/News');

// GET /api/news - List all news
router.get('/', async (req, res) => {
    try {
        const news = await News.find().sort({ createdAt: -1 });
        res.json({ success: true, count: news.length, data: news });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/news/slug/:slug - Get single news by slug
router.get('/slug/:slug', async (req, res) => {
    try {
        const news = await News.findOne({ slug: req.params.slug });
        if (!news) return res.status(404).json({ success: false, message: 'News article not found' });
        res.json({ success: true, data: news });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/news - Create a new article
router.post('/', async (req, res) => {
    try {
        const { title, date, category, excerpt, image, content, color, author } = req.body;
        
        // Basic slug generation
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        
        const news = await News.create({
            title,
            slug,
            date,
            category,
            excerpt,
            image,
            content,
            color,
            author
        });
        
        res.status(201).json({ success: true, data: news });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT /api/news/:id - Update an existing article
router.put('/:id', async (req, res) => {
    try {
        const updates = req.body;
        if (updates.title) {
            updates.slug = updates.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }
        
        const news = await News.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!news) return res.status(404).json({ success: false, message: 'News article not found' });
        
        res.json({ success: true, data: news });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE /api/news/:id - Delete an article
router.delete('/:id', async (req, res) => {
    try {
        const news = await News.findByIdAndDelete(req.params.id);
        if (!news) return res.status(404).json({ success: false, message: 'News article not found' });
        res.json({ success: true, message: 'News article deleted successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/news/seed - Migrate initial data
router.post('/seed', async (req, res) => {
    try {
        const newsData = req.body; // Expecting the array from newsData.js
        if (!Array.isArray(newsData)) return res.status(400).json({ success: false, message: 'Invalid data format' });
        
        // Remove existing to avoid duplicates if re-seeding
        await News.deleteMany({});
        
        const seeded = await News.insertMany(newsData.map(n => ({
            title: n.title,
            slug: n.slug,
            date: n.date,
            category: n.category,
            excerpt: n.excerpt,
            image: n.image,
            platform: n.platform,
            sourceUrl: n.sourceUrl,
            color: n.color || 'bg-brand-gold',
            content: n.content || ''
        })));
        
        res.json({ success: true, count: seeded.length, message: 'News seeded successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
