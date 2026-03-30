const express = require('express');
const router = express.Router();
const Faculty = require('../models/Faculty');

// GET /api/faculty — Public (active only, sorted by order)
router.get('/', async (req, res) => {
    try {
        const faculty = await Faculty.find({ isActive: true }).sort({ order: 1, createdAt: 1 });
        res.json({ success: true, count: faculty.length, data: faculty });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/faculty/all — Admin: all
router.get('/all', async (req, res) => {
    try {
        const faculty = await Faculty.find().sort({ order: 1, createdAt: 1 });
        res.json({ success: true, count: faculty.length, data: faculty });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/faculty — Create
router.post('/', async (req, res) => {
    try {
        const member = await Faculty.create(req.body);
        res.status(201).json({ success: true, data: member });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// POST /api/faculty/seed — Seed default faculty
router.post('/seed', async (req, res) => {
    try {
        const count = await Faculty.countDocuments();
        if (count > 0) return res.json({ success: true, message: 'Faculty already seeded' });
        const items = req.body;
        await Faculty.insertMany(items);
        res.json({ success: true, message: `Seeded ${items.length} faculty members` });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PUT /api/faculty/:id — Update
router.put('/:id', async (req, res) => {
    try {
        const member = await Faculty.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!member) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: member });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// DELETE /api/faculty/:id
router.delete('/:id', async (req, res) => {
    try {
        await Faculty.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
