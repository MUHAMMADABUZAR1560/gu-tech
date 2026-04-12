const express = require('express');
const router = express.Router();
const News = require('../models/News');

/**
 * POST /api/social-sync/webhook
 * Receives social media posts from a bridge like Zapier/Make.
 * Requirement: Headers must include 'x-social-sync-token' matching SOCIAL_SYNC_SECRET.
 */
/**
 * Dedicated logic to process a social media post.
 * Used by both the Webhook and the Polling Service.
 */
async function processSocialPost(postData) {
    const { 
        title, 
        text, 
        image_url, 
        post_url, 
        platform, 
        external_id, 
        category = 'Social Media' 
    } = postData;

    if (!text || !platform || !external_id) {
        throw new Error('Missing required fields (text, platform, external_id).');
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
        return { success: true, message: 'Article already synced (duplicate detected).', data: existing, duplicated: true };
    }

    // Prepare standard fields
    const slug = displayTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + external_id.substring(0, 5);
    
    const newArticle = await News.create({
        title: displayTitle,
        slug,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        category,
        excerpt: text.length > 150 ? text.substring(0, 150) + '...' : text,
        image: image_url || 'https://images.unsplash.com/photo-1541339907-16468f7318f6?auto=format&fit=crop&q=80&w=800&h=600',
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

    return { success: true, data: newArticle };
}

/**
 * POST /api/social-sync/webhook
 */
router.post('/webhook', async (req, res) => {
    try {
        const token = req.headers['x-social-sync-token'];
        if (!token || token !== process.env.SOCIAL_SYNC_SECRET) {
            return res.status(401).json({ success: false, message: 'Unauthorized. Invalid or missing sync token.' });
        }

        const result = await processSocialPost(req.body);
        res.status(result.duplicated ? 200 : 201).json(result);
    } catch (err) {
        console.error('Social Sync Webhook Error:', err);
        res.status(500).json({ success: false, message: err.message || 'Internal server error during sync.' });
    }
});

module.exports = router;
module.exports.processSocialPost = processSocialPost;
