/**
 * Unified News Data Source
 * 
 * This file contains all news items displayed across the site (Home, News, NewsDetail).
 * Each item includes metadata for listing and (optional) content for the detail page.
 */

export const allNews = [
    {
        id: 1,
        slug: 'center-for-ai-talent-accelerator',
        title: 'Center for AI in Healthcare & Genomics — Talent Accelerator Program',
        date: 'Dec 20–24, 2025',
        category: 'Events',
        excerpt: "GU TECH brings an exclusive one-week AI Talent Accelerator Program for intermediate students, covering Design Thinking, Cybersecurity, AI in Healthcare, Python Programming, and Web Development.",
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-blue-500',
        content: `
            <p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">GU TECH brings an exclusive one-week AI Talent Accelerator Program for intermediate students, covering Design Thinking, Cybersecurity, AI in Healthcare, Python Programming, and Web Development.</p>
            
            <h2 className="text-3xl font-outfit font-bold text-brand-navy mt-12 mb-6">Empowering the Next Generation</h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">The program is designed to immerse young minds in the world of high-tech innovation. Participants will engage in hands-on workshops led by industry veterans and academic researchers from the Center for AI in Healthcare & Genomics.</p>
            
            <div className="my-12 p-8 bg-brand-gold/5 border-l-4 border-brand-gold rounded-r-2xl">
                <p className="text-2xl font-outfit font-bold text-brand-navy italic">"Innovation isn't just about code; it's about solving human problems in healthcare and beyond."</p>
                <p className="mt-4 text-brand-navy font-bold">— Program Director</p>
            </div>

            <h3 className="text-2xl font-outfit font-bold text-brand-navy mb-4">Core Modules Covered:</h3>
            <ul className="grid md:grid-cols-2 gap-4 mb-12">
                <li className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-brand-gold" />
                    <span className="font-semibold text-brand-navy">AI Genomics Analysis</span>
                </li>
                <li className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-brand-gold" />
                    <span className="font-semibold text-brand-navy">RegTech in Healthcare</span>
                </li>
                <li className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-brand-gold" />
                    <span className="font-semibold text-brand-navy">Predictive Diagnostics</span>
                </li>
                <li className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-brand-gold" />
                    <span className="font-semibold text-brand-navy">Ethical AI Design</span>
                </li>
            </ul>

            <img src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop" className="w-full h-[500px] object-cover rounded-3xl mb-12 shadow-2xl reveal-image" alt="Tech Lab" />

            <p className="text-gray-600 mb-8 leading-relaxed text-lg">Students will receive certifications upon completion and those exhibiting exceptional talent will be fast-tracked for internships at GU TECH's Innovation and Incubation Center (IIC).</p>
        `
    },
    {
        id: 2,
        slug: 'gutech-kpmg-mou',
        title: "GU TECH & KPMG Sign Memorandum of Understanding",
        date: 'Aug 16, 2024',
        category: 'Partnership',
        excerpt: "GU TECH and KPMG officially signed an MOU, with KPMG agreeing to work with the Innovation and Incubation Center (IIC) to solve digital transformation and AI-related industrial problems.",
        image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop',
        color: 'bg-brand-gold',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">GU TECH and KPMG officially signed an MOU, with KPMG agreeing to work with the Innovation and Incubation Center (IIC).</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">This partnership aims to solve digital transformation and AI-related industrial problems, providing students with real-world exposure and internship opportunities.</p>`
    },
    {
        id: 3,
        slug: 'dr-sajid-bashir-research-milestone',
        title: "Dr. Sajid Bashir Achieves Milestone with Research Paper Acceptance",
        date: 'Dec 2024',
        category: 'Research',
        excerpt: "Dr. Sajid Bashir, Dean Faculty of Management, had his research paper accepted in SAGE Open (impact factor 2.00). With over 30 high-impact publications, his cumulative impact factor exceeds 100.",
        image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-purple-500',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">Dr. Sajid Bashir, Dean Faculty of Management, had his research paper accepted in SAGE Open (impact factor 2.00). With over 30 high-impact publications, his cumulative impact factor exceeds 100.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">This achievement underscores GUTECH's commitment to academic excellence and scholarly contribution to global management literature.</p>`
    },
    {
        id: 4,
        slug: 'mou-techwards',
        title: "MOU Signing GU TECH & TECHWARDS",
        date: 'Nov 2024',
        category: 'Partnership',
        excerpt: "A groundbreaking partnership between Techwards and GU TECH, merging visionary education with cutting-edge technology to shape the future of AI and entrepreneurial innovation.",
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-brand-gold',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">A groundbreaking partnership between Techwards and GU TECH, merging visionary education with cutting-edge technology.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">Techwards will provide mentorship and recruitment opportunities for BS CS students, ensuring they are job-ready for the global tech market.</p>`
    },
    {
        id: 5,
        slug: 'mou-aks-iq',
        title: "GU TECH Signs MOU with AKS iQ",
        date: 'Oct 2024',
        category: 'Partnership',
        excerpt: "GU TECH signed an MOU with AKS iQ, a leading RegTech company specializing in AI solutions for banking. Students will receive guest speaker sessions, internships, and project work.",
        image: 'https://images.unsplash.com/photo-1454165833072-ed214a1e944c?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-brand-gold'
    },
    {
        id: 6,
        slug: 'dr-zeeshan-tarbiyah-session',
        title: "Dr. Zeeshan's Insightful Tarbiyah Session",
        date: 'Oct 2024',
        category: 'Campus Life',
        excerpt: "Dr. Zeeshan conducted an insightful Tarbiyah session at GU TECH, guiding students on personal growth, values, and leadership. A session filled with wisdom and inspiration.",
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-green-600'
    },
    {
        id: 7,
        slug: 'alumni-feedback-ms-ibf',
        title: "GU TECH Hosts Alumni Feedback Session for MS IBF Program",
        date: 'Jul 7, 2024',
        category: 'Events',
        excerpt: "GU TECH hosted a session to introduce the MS Islamic Banking and Finance program to Jamia Tur Rasheed alumni working in various financial organizations in Pakistan.",
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-blue-500'
    },
    {
        id: 8,
        slug: 'gu-talks-javed-ghani',
        title: "GU TALKS: Dr. Javed Ghani's Podcast Live Now",
        date: 'Jun 2024',
        category: 'Media',
        excerpt: "Dr. Jawaid Ghani, former MIT professor and LUMS Dean, shares insights on skill vs degree programs, the future of AI, and his vision for GU TECH's Computer Science department.",
        image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-red-500'
    },
    {
        id: 9,
        slug: 'industrial-collaboration-faysal-bank',
        title: "Real-time Industrial Collaboration from Faysal House, Karachi",
        date: 'Jun 2024',
        category: 'Industry',
        excerpt: "Mr. Muhammad Faisal Shaikh, Head of Islamic Banking at Faysal Bank, discusses how GU TECH will make a real difference in Islamic finance education across Pakistan.",
        image: 'https://images.unsplash.com/photo-1444653300602-d608031d106a?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-orange-500'
    },
    {
        id: 10,
        slug: 'mou-gyb-commerce',
        title: "MOU Signing with GYB Commerce",
        date: 'May 2024',
        category: 'Partnership',
        excerpt: "This collaboration creates opportunities for students to engage in innovative projects including ERP systems, app development, cloud infrastructure, and AI.",
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-brand-gold'
    },
    {
        id: 11,
        slug: 'personality-dimensions-training',
        title: "Personality Dimensions Training at GU TECH",
        date: 'May 2024',
        category: 'Campus Life',
        excerpt: "A full-day session was arranged at GU TECH for counselors of leading academic institutions of Karachi. Arranged by Mr. Ali Dossa, it received high appreciation.",
        image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f0484c?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-green-600'
    },
    {
        id: 12,
        slug: 'gu-education-expo',
        title: "Al Ghazali University in Education Expo",
        date: 'Jun 8–9, 2024',
        category: 'Events',
        excerpt: "Parents and students showed keen interest in Al Ghazali University and GU TECH's stall in The News Education Expo, held in the Expo Centre.",
        image: 'https://images.unsplash.com/photo-1540575861501-7ad0582371f3?q=80&w=2070&auto=format&fit=crop',
        color: 'bg-blue-500'
    },
];

// Create a map for quick lookup by slug
export const newsData = allNews.reduce((acc, item) => {
    acc[item.slug] = item;
    return acc;
}, {});
