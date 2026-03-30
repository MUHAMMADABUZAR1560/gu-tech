const express = require('express');
const router = express.Router();

// Mock Program data
const programs = [
    { id: 1, title: 'BS Computer Science', type: 'Undergraduate', department: 'Computer Science' },
    { id: 2, title: 'MS Data Science & AI', type: 'Postgraduate', department: 'Computer Science' },
    { id: 3, title: 'BBA', type: 'Undergraduate', department: 'Management Sciences' }
];

router.get('/', (req, res) => {
    res.json({ success: true, count: programs.length, data: programs });
});

module.exports = router;
