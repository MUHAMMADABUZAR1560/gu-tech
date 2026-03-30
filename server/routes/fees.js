const express = require('express');
const router = express.Router();
const FeeItem = require('../models/FeeItem');

// GET /api/fees — Public
router.get('/', async (req, res) => {
    try {
        const fees = await FeeItem.find().sort({ program: 1, year: 1 });
        res.json({ success: true, data: fees });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/fees — Create
router.post('/', async (req, res) => {
    try {
        const fee = await FeeItem.create(req.body);
        res.status(201).json({ success: true, data: fee });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// PUT /api/fees/:id — Update
router.put('/:id', async (req, res) => {
    try {
        const fee = await FeeItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!fee) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: fee });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// DELETE /api/fees/:id
router.delete('/:id', async (req, res) => {
    try {
        await FeeItem.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
