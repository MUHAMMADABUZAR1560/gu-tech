const express = require('express');
const router = express.Router();
const News = require('../models/News');

/**
 * POST /api/social-sync/webhook
 * Receives social media posts from a bridge like Zapier/Make.
 * Requirement: Headers must include 'x-social-sync-token' matching SOCIAL_SYNC_SECRET.
 */
router.post('/webhook', async (req, res) => {
    try {
        const token = req.headers['x-social-sync-token'];
        
        if (!token || token !== process.env.SOCIAL_SYNC_SECRET) {
            return res.status(401).json({ success: false, message: 'Unauthorized. Invalid or missing sync token.' });
        }

        const { 
            title, 
            text, 
            image_url, 
            post_url, 
            platform, 
            external_id, 
            category = 'Social Media' 
        } = req.body;

        if (!text || !platform || !external_id) {
            return res.status(400).json({ success: false, message: 'Missing required fields (text, platform, external_id).' });
        }

        // Check if article already exists (by ID or exact Title/Text match to catch cross-platform duplicates)
        const displayTitle = title || (text.length > 60 ? text.substring(0, 60) + '...' : text);
        const shortText = text.substring(0, 100);

        const existing = await News.findOne({ 
            $or: [
                { externalId: external_id }, 
                { title: displayTitle },
                { excerpt: { $regex: new RegExp('^' + shortText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') } }
            ] 
        });

        if (existing) {
            return res.status(200).json({ 
                success: true, 
                message: 'Article already synced (cross-platform duplicate detected).', 
                data: existing 
            });
        }

        // Prepare standard fields
        const slug = displayTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + external_id.substring(0, 5);
        
        const newArticle = await News.create({
            title: displayTitle,
            slug,
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            category,
            excerpt: text.length > 150 ? text.substring(0, 150) + '...' : text,
            image: image_url || 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
            content: `<p class="text-lg leading-relaxed mb-6">${text.replace(/\n/g, '<br/>')}</p>
                      <div class="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-100 italic font-medium text-brand-navy">
                        This update was originally posted on ${platform}. 
                        <a href="${post_url}" target="_blank" class="text-brand-gold underline ml-1">View Original Post</a>
                      </div>`,
            author: platform + ' Update',
            externalId: external_id,
            sourcePlatform: platform,
            sourceUrl: post_url
        });

        res.status(201).json({ success: true, data: newArticle });
    } catch (err) {
        console.error('Social Sync Error:', err);
        res.status(500).json({ success: false, message: 'Internal server error during sync.' });
    }
});

module.exports = router;
