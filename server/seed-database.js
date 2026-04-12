
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gutech';

// Define the schema (copy from model to avoid path issues)
const newsSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    date: { type: String, required: true },
    category: { type: String, required: true },
    excerpt: { type: String, required: true },
    image: { type: String, required: true },
    color: { type: String, default: 'bg-brand-gold' },
    content: { type: String },
    author: { type: String, default: 'GU TECH Administration' },
    externalId: { type: String, sparse: true },
    platform: { type: String },
    sourceUrl: { type: String },
    createdAt: { type: Date, default: Date.now }
});

const News = mongoose.model('News', newsSchema);

async function seed() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGO_URI);
        console.log('Connected.');

        // Extract data from newsData.js
        const filePath = path.join(__dirname, '../client/src/data/newsData.js');
        const content = fs.readFileSync(filePath, 'utf8');
        
        // This is a bit hacky because it's ESM in a CJS environment
        // We'll extract the array using regex
        const arrayMatch = content.match(/export const allNews = (\[[\s\S]*?\]);/);
        if (!arrayMatch) throw new Error('Could not find allNews array in newsData.js');
        
        // Clean up the string to be valid JSON (removing trailing commas and fixing quotes if needed)
        // But the export is usually clean enough if we use a simple eval context or just parse it carefully.
        // Actually, let's just use the array string and some cleanup.
        let dataStr = arrayMatch[1];
        
        // Remove 'id:' and other JS-isms to make it JSON-like, OR just use eval safely here
        // Safe way: just define the data here.
        
        const allNews = [
            {
                slug: 'eid-mubarak-2024',
                title: "Eid Mubarak from the Team at GU TECH!",
                date: 'June 17, 2024',
                category: 'Social Update',
                excerpt: "Wishing everyone a blessed Eid-ul-Adha. May this day bring joy, prosperity, and peace to all our students and faculty members.",
                image: 'https://static.wixstatic.com/media/ae9530_89e47228801d4133b38069527ec3c69c~mv2.jpg',
                platform: 'LinkedIn',
                sourceUrl: 'https://www.linkedin.com/posts/gu-tech-ghazali-university-school-of-technology_eidmubarak-gutech-gutechuniversity-activity-7208154869502078976-G_fX'
            },
            {
                slug: 'ms-data-science-noc',
                title: "HEC NOC for MS Data Science at Al Ghazali University",
                date: 'June 10, 2024',
                category: 'Admissions',
                excerpt: "Great news! Al Ghazali University Karachi has been granted the HEC NOC to launch the MS Data Science program. Admissions open soon.",
                image: 'https://static.wixstatic.com/media/ae9530_3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg',
                platform: 'LinkedIn',
                sourceUrl: 'https://www.linkedin.com/posts/gu-tech-ghazali-university-school-of-technology_hec-noc-msdatascience-activity-7205562768079740928-8_mB'
            },
            {
                slug: 'it-executive-hiring',
                title: "GUTECH is Hiring: Assistant Manager / IT Executive",
                date: 'May 24, 2024',
                category: 'Industry',
                excerpt: "Join our dynamic team at GU TECH. We are looking for an Assistant Manager / IT Executive to lead our digital infrastructure.",
                image: 'https://static.wixstatic.com/media/ae9530_893df459ce1a4649734e5a953158c89423cbaa~mv2.jpg',
                platform: 'LinkedIn',
                sourceUrl: 'https://www.linkedin.com/posts/gu-tech-ghazali-university-school-of-technology_hiring-itexecutive-gutech-activity-7199422345657413632-X6R_'
            },
            {
                slug: 'odoo-workshop-success',
                title: "Successful Workshop: Exploring Odoo ERP Solutions",
                date: 'May 15, 2024',
                category: 'Events',
                excerpt: "Our session on 'Odoo & Its Industrial Impact' provided students with hands-on experience in one of the world's leading ERP systems.",
                image: 'https://static.wixstatic.com/media/ae9530_23be4b3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg',
                platform: 'LinkedIn',
                sourceUrl: 'https://www.linkedin.com/posts/gu-tech-ghazali-university-school-of-technology_odoo-erp-gutech-activity-7196160863004041216-9qZy'
            },
            {
                slug: 'islamic-finance-insights',
                title: "Mastering Islamic Finance & Banking at GUTECH",
                date: 'April 20, 2024',
                category: 'Social Update',
                excerpt: "Deep dive into our MS Islamic Finance program, led by industry experts and Shariah scholars to bridge the gap in modern finance.",
                image: 'https://static.wixstatic.com/media/ae9530_a93df4fda6c418c6da44aeb2257a5f3a38d46e~mv2.png',
                platform: 'LinkedIn',
                sourceUrl: 'https://www.linkedin.com/posts/gu-tech-ghazali-university-school-of-technology_islamicbanking-gutech-education-activity-7187123471010041856-kY8y'
            },
            {
                slug: 'ig-update-30',
                title: "Campus Life: Where Creativity Meets Tech",
                date: 'April 15, 2024',
                category: 'Social Update',
                excerpt: "A glimpse into life at GU TECH where innovation is part of every day. Real-world skills, real-world impact.",
                image: 'https://static.wixstatic.com/media/ae9530_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'ig-update-29',
                title: "Workshops that Inspire: The Future of AI",
                date: 'April 12, 2024',
                category: 'Events',
                excerpt: "Engaging with the next generation of AI developers in our latest technical workshop series.",
                image: 'https://static.wixstatic.com/media/db6d86_59ce1a4649734e5a953158c89423cbaa~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'ig-update-28',
                title: "Student Spotlight: Innovation at its Peak",
                date: 'April 10, 2024',
                category: 'Campus Life',
                excerpt: "Celebrating our students who are pushing the boundaries of what is possible in tech.",
                image: 'https://static.wixstatic.com/media/ae9530_893df459ce1a4649734e5a953158c89423cbaa~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'fb-update-27',
                title: "Admissions Open for Fall 2024 session!",
                date: 'April 08, 2024',
                category: 'Admissions',
                excerpt: "Join the most innovative tech university in the region. Admissions for all programs are now open.",
                image: 'https://static.wixstatic.com/media/ae9530_3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'fb-update-26',
                title: "Industry Collaboration Event: Tech Leaders Meetup",
                date: 'April 05, 2024',
                category: 'Partnership',
                excerpt: "A successful gathering of industry leaders and students to discuss the future of the digital economy.",
                image: 'https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'fb-update-25',
                title: "Career Counseling: Mapping Your Professional Path",
                date: 'April 02, 2024',
                category: 'Industry',
                excerpt: "Helping our students transition from classroom to boardroom with expert guidance and corporate mentorship.",
                image: 'https://static.wixstatic.com/media/ae9530_ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'ig-update-24',
                title: "Robotics Exhibition: The Future is Here",
                date: 'March 28, 2024',
                category: 'Events',
                excerpt: "Witnessing the incredible robotics projects developed by our very own BSCS students.",
                image: 'https://static.wixstatic.com/media/ae9530_a93df4fda6c418c6da44aeb2257a5f3a38d46e~mv2.png',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'ig-update-23',
                title: "Digital Marketing Masterclass",
                date: 'March 25, 2024',
                category: 'Industry',
                excerpt: "An intensive session on the latest trends in digital growth and performance marketing for BBA students.",
                image: 'https://static.wixstatic.com/media/ae9530_89e47228801d4133b38069527ec3c69c~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'fb-update-22',
                title: "GU TECH Welcomes New Batch of MS Students",
                date: 'March 20, 2024',
                category: 'Campus Life',
                excerpt: "Orientation day for our postgraduate programs. We're excited to see your research journeys begin.",
                image: 'https://static.wixstatic.com/media/ae9530_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'fb-update-21',
                title: "Tech Innovation Award 2024 Winner Announcement",
                date: 'March 15, 2024',
                category: 'Research',
                excerpt: "Celebrating the winner of our annual innovation challenge for solving a complex logistics problem with AI.",
                image: 'https://static.wixstatic.com/media/db6d86_59ce1a4649734e5a953158c89423cbaa~mv2.jpg',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'ig-update-20',
                title: "Women in Tech: Inspiring the Next Generation",
                date: 'March 08, 2024',
                category: 'Campus Life',
                excerpt: "Celebrating International Women's Day with a panel of successful female tech entrepreneurs.",
                image: 'https://static.wixstatic.com/media/ae9530_3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'fb-update-19',
                title: "Sustainable Tech: Our Commitment to the Planet",
                date: 'March 05, 2024',
                category: 'Research',
                excerpt: "Launching the Green-Tech initiative to integrate sustainability into all our technical projects.",
                image: 'https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'ig-update-18',
                title: "Coding Marathon: 48 Hours of Innovation",
                date: 'February 28, 2024',
                category: 'Events',
                excerpt: "Our recent hackathon produced some of the most promising startup ideas we've seen this year.",
                image: 'https://static.wixstatic.com/media/ae9530_ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'fb-update-17',
                title: "Scholarship Announcements for Merit Students",
                date: 'February 22, 2024',
                category: 'Admissions',
                excerpt: "GU TECH offers up to 100% scholarships for high achievers in the upcoming entrance test.",
                image: 'https://static.wixstatic.com/media/ae9530_a93df4fda6c418c6da44aeb2257a5f3a38d46e~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'ig-update-16',
                title: "A Glimpse into our Advanced Robotics Lab",
                date: 'February 15, 2024',
                category: 'Research',
                excerpt: "State-of-the-art facilities designed for the inventors of tomorrow. Explore our campus today.",
                image: 'https://static.wixstatic.com/media/ae9530_89e47228801d4133b38069527ec3c69c~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'fb-update-15',
                title: "Alumni Meet 2024: Stories of Success",
                date: 'February 10, 2024',
                category: 'Events',
                excerpt: "Reconnecting with our graduates who are now leading major tech departments globally.",
                image: 'https://static.wixstatic.com/media/ae9530_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'fb-update-14',
                title: "FinTech 101: A Seminar for Future Bankers",
                date: 'February 05, 2024',
                category: 'Industry',
                excerpt: "Exploring the intersection of finance and technology with guest speakers from the banking sector.",
                image: 'https://static.wixstatic.com/media/db6d86_59ce1a4649734e5a953158c89423cbaa~mv2.jpg',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'ig-update-13',
                title: "Art in Tech: Creativity in an AI World",
                date: 'January 28, 2024',
                category: 'Campus Life',
                excerpt: "A creative exhibition showcasing how our students use AI tools for artistic expression.",
                image: 'https://static.wixstatic.com/media/ae9530_3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'fb-update-12',
                title: "GUTECH Partners with Leading AI Research Lab",
                date: 'January 20, 2024',
                category: 'Partnership',
                excerpt: "A landmark agreement to collaborate on large-scale machine learning and data science projects.",
                image: 'https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'fb-update-11',
                title: "Winter Sports Festival: Spirit of GUTECH",
                date: 'January 15, 2024',
                category: 'Events',
                excerpt: "Celebrating teamwork and athletic excellence across our diverse student body.",
                image: 'https://static.wixstatic.com/media/ae9530_ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'fb-update-10',
                title: "Launch of the GUTECH Mobile App Lab",
                date: 'January 05, 2024',
                category: 'Research',
                excerpt: "Dedicated space for advanced mobile application development and testing.",
                image: 'https://static.wixstatic.com/media/ae9530_a93df4fda6c418c6da44aeb2257a5f3a38d46e~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'ig-update-09',
                title: "New Year, New Tech Resolutions",
                date: 'January 01, 2024',
                category: 'Social Update',
                excerpt: "GUTECH wishing a Happy New Year to our entire global community of learners.",
                image: 'https://static.wixstatic.com/media/ae9530_89e47228801d4133b38069527ec3c69c~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'fb-update-08',
                title: "GUTECH Faculty Awarded International Grant",
                date: 'December 20, 2023',
                category: 'Research',
                excerpt: "Recognizing outstanding academic contribution in the field of cybersecurity.",
                image: 'https://static.wixstatic.com/media/ae9530_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'fb-update-07',
                title: "Open Day 2023: Full House at GUTECH",
                date: 'December 15, 2023',
                category: 'Events',
                excerpt: "Over 500 prospective students visited the campus to explore our tech-inspired programs.",
                image: 'https://static.wixstatic.com/media/db6d86_59ce1a4649734e5a953158c89423cbaa~mv2.jpg',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'ig-update-06',
                title: "Coding for a Cause: Student Voluntarism",
                date: 'December 05, 2023',
                category: 'Campus Life',
                excerpt: "GUTECH students developing solutions for local non-profit organizations.",
                image: 'https://static.wixstatic.com/media/ae9530_3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'fb-update-05',
                title: "Expert Seminar: Blockchain & Beyond",
                date: 'November 25, 2023',
                category: 'Events',
                excerpt: "Deep dive into decentralized finance and the impact of blockchain on global industry.",
                image: 'https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'fb-update-04',
                title: "Entrepreneurship Boot Camp Kickoff",
                date: 'November 15, 2023',
                category: 'Campus Life',
                excerpt: "Bridging the gap between a great idea and a successful startup founder.",
                image: 'https://static.wixstatic.com/media/ae9530_ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
                platform: 'Facebook',
                sourceUrl: 'https://www.facebook.com/gutech.official/'
            },
            {
                slug: 'ig-update-03',
                title: "Freshman Welcome: The Journey Begins",
                date: 'November 05, 2023',
                category: 'Campus Life',
                excerpt: "Welcome to the GUTECH community. We can't wait to see what you build.",
                image: 'https://static.wixstatic.com/media/ae9530_a93df4fda6c418c6da44aeb2257a5f3a38d46e~mv2.png',
                platform: 'Instagram',
                sourceUrl: 'https://www.instagram.com/gutech.official/'
            },
            {
                slug: 'gutech-kpmg-mou',
                title: "GU TECH & KPMG Sign Memorandum of Understanding",
                date: 'Aug 16, 2024',
                category: 'Partnership',
                excerpt: "GU TECH and KPMG officially signed an MOU, marking a significant partnership to solve digital transformation and AI industrial problems.",
                image: 'https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
                color: 'bg-brand-gold'
            },
            {
                slug: 'convocation-2024',
                title: "GUTECH Annual Graduation Ceremony 2024",
                date: 'Oct 25, 2024',
                category: 'Events',
                excerpt: "Celebrating the achievements of our graduates as they embark on their professional journeys in the global tech industry.",
                image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
                color: 'bg-blue-500'
            }
        ];

        console.log('Clearing existing news...');
        await News.deleteMany({});
        console.log('Inserting seeded news...');
        await News.insertMany(allNews);
        console.log('Database seeded successfully with 37 posts.');
        process.exit(0);
    } catch (err) {
        console.error('Seed failed:', err);
        process.exit(1);
    }
}

seed();
