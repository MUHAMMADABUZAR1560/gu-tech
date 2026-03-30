const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');
const Setting = require('../models/Setting');
const Subscription = require('../models/Subscription');

const ensureSettings = async () => {
    try {
        let settings = await Setting.findOne();
        if (!settings) {
            settings = await Setting.create({});
            console.log('Default Site Settings Initialized');
        }
        return settings;
    } catch (err) {
        console.error('Error initializing settings:', err);
    }
};

// GET /api/inquiries
router.get('/', async (req, res) => {
    try {
        const inquiries = await Inquiry.find().sort({ createdAt: -1 });
        res.json({ success: true, count: inquiries.length, data: inquiries });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/inquiries/settings
router.get('/settings', async (req, res) => {
    try {
        const settings = await ensureSettings();
        res.json({ success: true, data: settings });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PATCH /api/inquiries/settings
router.patch('/settings', async (req, res) => {
    try {
        const updates = req.body;
        let settings = await Setting.findOne();
        if (!settings) settings = await ensureSettings();

        if (updates.alertBanner && typeof updates.alertBanner === 'object') {
            settings.alertBanner = { ...settings.alertBanner.toObject(), ...updates.alertBanner };
            delete updates.alertBanner;
        }
        if (updates.socialLinks && typeof updates.socialLinks === 'object') {
            settings.socialLinks = { ...settings.socialLinks.toObject(), ...updates.socialLinks };
            delete updates.socialLinks;
        }

        Object.assign(settings, updates);
        await settings.save();
        res.json({ success: true, data: settings });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/inquiries/stats
router.get('/stats', async (req, res) => {
    try {
        const stats = {
            total: await Inquiry.countDocuments(),
            pending: await Inquiry.countDocuments({ status: 'Pending' }),
            reviewed: await Inquiry.countDocuments({ status: 'Reviewed' }),
            approved: await Inquiry.countDocuments({ status: 'Approved' }),
            unread: await Inquiry.countDocuments({ isRead: false }),
        };
        res.json({ success: true, data: stats });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/inquiries/subscribers
router.get('/subscribers', async (req, res) => {
    try {
        const subscribers = await Subscription.find().sort({ createdAt: -1 });
        res.json({ success: true, count: subscribers.length, data: subscribers });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// DELETE /api/inquiries/subscribers/:id
router.delete('/subscribers/:id', async (req, res) => {
    try {
        await Subscription.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Subscriber removed' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// PATCH /api/inquiries/:id — Update status and/or read
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = {};
        if (req.body.status) updates.status = req.body.status;
        if (typeof req.body.isRead === 'boolean') updates.isRead = req.body.isRead;
        if (req.body.repliedAt) updates.repliedAt = req.body.repliedAt;

        const inquiry = await Inquiry.findByIdAndUpdate(id, updates, { new: true });
        if (!inquiry) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: inquiry });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/inquiries/contact
router.post('/contact', async (req, res) => {
    try {
        const { firstName, lastName, email, inquiryType, message } = req.body;
        if (!firstName || !email || !message) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }
        const newInquiry = await Inquiry.create({ firstName, lastName, email, inquiryType, message });
        res.status(201).json({ success: true, message: 'Inquiry received successfully', data: newInquiry });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/inquiries/subscribe
router.post('/subscribe', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ success: false, message: 'Email required' });
        const newSub = await Subscription.create({ email });
        res.status(201).json({ success: true, message: 'Subscribed!', data: newSub });
    } catch (err) {
        if (err.code === 11000) return res.json({ success: true, message: 'Already subscribed' });
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
