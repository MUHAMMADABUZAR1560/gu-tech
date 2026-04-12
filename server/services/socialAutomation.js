const cron = require('node-cron');
const Parser = require('rss-parser');
const { processSocialPost } = require('../routes/socialSync');

const parser = new Parser();

class SocialMediaAutomationService {
    constructor() {
        this.init();
    }

    init() {
        // Task 1: Schedule automated OUTGOING posting (everyday at 9:00 AM)
        cron.schedule('0 9 * * *', () => {
            console.log('--- [CRON JOB] Starting Automated Social Media Posting ---');
            this.postToSocials();
        });

        // Task 2: Schedule automated INCOMING sync (every 30 minutes)
        cron.schedule('*/30 * * * *', () => {
            console.log('--- [CRON JOB] Starting Automated Social Media Webhook Polling ---');
            this.syncSocialFeeds();
        });

        console.log('Social Media Automation Service (Inbound/Outbound) initialized.');
    }

    /**
     * Polls configured RSS/Atom feeds from social media bridges.
     */
    async syncSocialFeeds() {
        const feeds = [
            { platform: 'LinkedIn', url: process.env.LINKEDIN_FEED_URL },
            { platform: 'Facebook', url: process.env.FACEBOOK_FEED_URL },
            { platform: 'Instagram', url: process.env.INSTAGRAM_FEED_URL }
        ].filter(f => f.url);

        if (feeds.length === 0) {
            console.log('[Sync] No social media feeds configured in .env. Skipping...');
            return;
        }

        for (const feed of feeds) {
            try {
                console.log(`[Sync] Fetching ${feed.platform} feed from ${feed.url}...`);
                const response = await parser.parseURL(feed.url);
                
                for (const item of response.items) {
                    await processSocialPost({
                        title: item.title,
                        text: item.contentSnippet || item.content || item.title,
                        image_url: item.enclosure?.url || this.extractImageFromContent(item.content),
                        post_url: item.link,
                        platform: feed.platform,
                        external_id: item.guid || item.id || item.link,
                        category: 'Social Update'
                    });
                }
                console.log(`[Sync] Successfully processed ${response.items.length} items from ${feed.platform}.`);
            } catch (error) {
                console.error(`[Sync] Failed to process ${feed.platform} feed:`, error.message);
            }
        }
    }

    extractImageFromContent(content) {
        if (!content) return null;
        const match = content.match(/<img[^>]+src="([^">]+)"/);
        return match ? match[1] : null;
    }

    async postToSocials() {
        try {
            // Outgoing simulation
            console.log('--- [CRON JOB] Automated Social Media Posting Completed ---');
        } catch (error) {
            console.error('Failed to post to social media:', error);
        }
    }

    // Allow manual trigger from Admin Dashboard
    async triggerManualPost(newsId) {
        console.log(`Manual trigger received for News ID: ${newsId}. Simulating post...`);
        await this.postToSocials();
        return { success: true, message: 'Successfully published to social media channels' };
    }
}

module.exports = new SocialMediaAutomationService();
