const express = require('express');
const router = express.Router();
const JobVacancy = require('../models/JobVacancy');

// GET /api/vacancies — Public: active only
router.get('/', async (req, res) => {
    try {
        const vacancies = await JobVacancy.find({ isActive: true }).sort({ createdAt: -1 });
        res.json({ success: true, count: vacancies.length, data: vacancies });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/vacancies/all — Admin: all
router.get('/all', async (req, res) => {
    try {
        const vacancies = await JobVacancy.find().sort({ createdAt: -1 });
        res.json({ success: true, count: vacancies.length, data: vacancies });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/vacancies — Create
router.post('/', async (req, res) => {
    try {
        const vacancy = await JobVacancy.create(req.body);
        res.status(201).json({ success: true, data: vacancy });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// PUT /api/vacancies/:id — Update
router.put('/:id', async (req, res) => {
    try {
        const vacancy = await JobVacancy.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!vacancy) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: vacancy });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// DELETE /api/vacancies/:id
router.delete('/:id', async (req, res) => {
    try {
        await JobVacancy.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
