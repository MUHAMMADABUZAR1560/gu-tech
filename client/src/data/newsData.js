/**
 * Unified News Data Source
 * 
 * This file contains all news items displayed across the site (Home, News, NewsDetail).
 * Each item includes metadata for listing and (optional) content for the detail page.
 */

export const allNews = [
    {
        id: 16,
        slug: 'bscs-open-house-2026',
        title: "BS Computer Science Open House — Shaping Futures with Purpose",
        date: 'Apr 11, 2026',
        category: 'Events',
        excerpt: "Join us for an insightful Open House session dedicated to our BS Computer Science program. Meet the faculty, explore scholarships, and see your future in tech.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-brand-navy',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">Ready to lead the AI revolution? Join the GU TECH Open House for BS Computer Science.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">Event Highlights: Program Overview, Faculty Counseling, Scholarship Opportunities, and Application Assistance. 📅 Date: Saturday, April 11th, 2026 | 🕚 Time: 11:00 AM.</p>`
    },
    {
        id: 17,
        slug: 'fall-26-admissions-open',
        title: "Fall 2026 Admissions Now Open at GU TECH",
        date: 'Apr 2, 2026',
        category: 'Admissions',
        excerpt: "Apply now to join the next generation of tech leaders. Admissions are open for all undergraduate and graduate programs for the Fall 2026 session.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-brand-gold',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">Your future with purpose starts here. Fall 2026 Admissions are officially open across all departments.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">Explore programs in Computer Science, Data Science, AI, and Management. Early applications are encouraged for merit-based scholarships.</p>`
    },
    {
        id: 18,
        slug: 'ms-data-science-hec-approval',
        title: "MS Data Science & AI Program Receives HEC Approval",
        date: 'Apr 1, 2026',
        category: 'Academic',
        excerpt: "A major milestone for GU TECH as our MS Data Science & AI program receives official approval from the Higher Education Commission (HEC).",
        image: 'https://static.wixstatic.com/media/db6d86_e0517c78fd8344a5807080fa3d58e323~mv2.jpg',
        color: 'bg-purple-600',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">We are proud to announce that the Higher Education Commission (HEC) has officially approved our MS Data Science and Artificial Intelligence program.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">This approval reinforces our commitment to academic excellence and industry-aligned higher education in the field of cutting-edge technology.</p>`
    },
    {
        id: 19,
        slug: 'odoo-erp-training-workshop',
        title: "Hands-on Workshop: Mastering Odoo ERP Systems",
        date: 'Mar 26, 2026',
        category: 'Social Update',
        excerpt: "A specialized training session for students to master Odoo ERP, the world's fastest-growing business software ecosystem.",
        image: 'https://static.wixstatic.com/media/a93df4_6be3a43554194068872f084a1a862a84~mv2.jpg',
        color: 'bg-blue-600',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">Students gained practical insights into Odoo ERP during this intensive workshop.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">The session covered modules ranging from CRM to Inventory Management, preparing our students for digital transformation roles in industry.</p>`
    },
    {
        id: 20,
        slug: 'admissions-round-1-deadline',
        title: "Deadline Alert: Admissions Round 1 Closing Soon",
        date: 'Mar 19, 2026',
        category: 'Admissions',
        excerpt: "Don't miss out on Round 1 admissions. Secure your spot and maximize your scholarship chances by applying before the final deadline.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-red-600'
    },
    {
        id: 21,
        slug: 'leadership-mentorship-ghani',
        title: "Leadership Insights with Dr. Javed Ghani",
        date: 'Mar 15, 2026',
        category: 'Social Update',
        excerpt: "An exclusive mentorship session where Dr. Javed Ghani shared his vision on leadership and the evolving tech landscape for GU TECH students.",
        image: 'https://static.wixstatic.com/media/035244_516142e5fd21466aaf92b39e0883e66f~mv2.png',
        color: 'bg-brand-navy'
    },
    {
        id: 22,
        slug: 'genomics-ai-pharma-26',
        title: "Genomics & AI: Transforming Pharma R&D",
        date: 'Mar 12, 2026',
        category: 'Research',
        excerpt: "Experts from top pharma firms joined GU TECH researchers to discuss how AI is accelerating genomic research in Pakistan.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-purple-500'
    },
    {
        id: 23,
        slug: 'hec-sindh-collaboration-26',
        title: "HEC Sindh and GU TECH Strengthen Collaborative Ties",
        date: 'Mar 10, 2026',
        category: 'Institutional',
        excerpt: "A high-level meeting between HEC Sindh officials and GU TECH leadership to foster research and development across the province.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-brand-gold'
    },
    {
        id: 24,
        slug: 'tech-trends-2026-insights',
        title: "Insights: Tech Trends Shaping 2026",
        date: 'Mar 8, 2026',
        category: 'Media',
        excerpt: "Stay ahead of the curve. Our latest insights into the AI and tech trends that will define the industrial landscape in 2026.",
        image: 'https://static.wixstatic.com/media/035244_516142e5fd21466aaf92b39e0883e66f~mv2.png',
        color: 'bg-blue-500'
    },
    {
        id: 25,
        slug: 'branding-visual-update',
        title: "GU TECH Refines Visual Identity for 2026",
        date: 'Mar 5, 2026',
        category: 'Campus Life',
        excerpt: "We've updated our visual branding to reflect our commitment to modern tech education while honoring our academic roots.",
        image: 'https://static.wixstatic.com/media/a93df4_fda6c418c6da44aeb2257a5f3a38d46e~mv2.png',
        color: 'bg-brand-navy'
    },
    {
        id: 13,
        slug: 'dr-sajid-bashir-hec-sindh-training',
        title: "Dr. Sajid Bashir Trains Faculty at HEC Sindh's Workshop",
        date: 'Dec 19, 2024',
        category: 'Institutional',
        excerpt: "Dr. Sajid Bashir, Dean of Management Sciences, conducted a comprehensive training on 'Winning Research Grants' for faculty across Sindh, organized by HEC Sindh.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-brand-navy',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">Dr. Sajid Bashir conducted a comprehensive day-long training session titled 'Winning Research Grants: Proposal Writing Excellence'.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">The session was organized by the Higher Education Commission (HEC) Sindh and brought together faculty members from universities across Sindh to enhance their research capabilities and grant acquisition skills.</p>`
    },
    {
        id: 14,
        slug: 'genomics-opportunities-pharma-workshop',
        title: "Genomics Opportunities for Pharma in Pakistan Workshop",
        date: 'Dec 13, 2024',
        category: 'Research',
        excerpt: "A specialized workshop at GU TECH explored AI's role in genomic transformation and Pharma R&D, led by Dr. Rauf Ahmed and Dr. Muhammad Shahzad.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-purple-600',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">This workshop focused on the intersection of AI, Genomics, and the Pharmaceutical industry in Pakistan.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">Experts discussed how genomic data coupled with AI can revolutionize drug discovery and personalized medicine in the local context.</p>`
    },
    {
        id: 15,
        slug: 'gu-tech-mentors-programme',
        title: "Meet Your Mentors: Leadership Excellence at GU TECH",
        date: 'Dec 2024',
        category: 'Campus Life',
        excerpt: "GU TECH introduces its distinguished mentorship panel including Dr. Jawaid Ghani and Dr. Zeeshan Ahmed, bridging the gap between academia and industry.",
        image: 'https://static.wixstatic.com/media/a93df4_fda6c418c6da44aeb2257a5f3a38d46e~mv2.png',
        color: 'bg-brand-gold',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">The 'Meet Your Mentors' programme connects students with industry legends.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">Mentors include Dr. Jawaid Abdul Ghani (Pro-Vice Chancellor) and Dr. Zeeshan Ahmed, providing students with unparalleled guidance for their professional journeys.</p>`
    },
    {
        id: 1,
        slug: 'center-for-ai-talent-accelerator',
        title: 'Center for AI in Healthcare & Genomics — Talent Accelerator Program',
        date: 'Dec 20–24, 2025',
        category: 'Events',
        excerpt: "GU TECH brings an exclusive one-week AI Talent Accelerator Program for intermediate students, covering Design Thinking, Cybersecurity, AI in Healthcare, Python Programming, and Web Development.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-blue-500',
        content: `
            <p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">GU TECH brings an exclusive one-week AI Talent Accelerator Program designed especially for intermediate students who want to explore AI, technology, innovation, and leadership.</p>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">This program places you directly in the driving seat of innovation—helping you understand modern technology, build hands-on skills, and discover your leadership potential. Through a dynamic mix of Design Thinking, Cybersecurity Fundamentals, AI in Healthcare, Python Programming, and Web Development, students gain practical knowledge demanded by the workforce of tomorrow.</p>
        `
    },
    {
        id: 2,
        slug: 'gutech-kpmg-mou',
        title: "GU TECH & KPMG Sign Memorandum of Understanding",
        date: 'Aug 16, 2024',
        category: 'Partnership',
        excerpt: "GU TECH and KPMG officially signed an MOU, marking a significant partnership to solve digital transformation and AI industrial problems.",
        image: 'https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
        color: 'bg-brand-gold',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">On August 16, 2024, GU TECH and KPMG officially signed a Memorandum of Understanding (MOU).</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">KPMG agreed to work with Innovation and Incubation Center (IIC) at Department of Computer Science to solve the digital transformation and AI related industrial problems.</p>`
    },
    {
        id: 3,
        slug: 'dr-sajid-bashir-research-milestone',
        title: "Dr. Sajid Bashir Achieves Milestone with Research Paper Acceptance",
        date: 'Dec 2024',
        category: 'Research',
        excerpt: "Dr. Sajid Bashir, Dean Faculty of Management, has achieved another milestone with the acceptance of his research paper in SAGE Open.",
        image: 'https://static.wixstatic.com/media/db6d86_e0517c78fd8344a5807080fa3d58e323~mv2.jpg',
        color: 'bg-purple-500',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">Dr. Sajid Bashir has achieved another milestone with the acceptance of his research paper in SAGE Open, a prestigious peer-reviewed journal with an impact factor of 2.00.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">Dr. Bashir, a recipient of the HEC Award for Outstanding Research, is renowned for his scholarly contributions with over 30 high-impact publications.</p>`
    },
    {
        id: 4,
        slug: 'mou-gyb-commerce',
        title: "MOU Signing with GYB Commerce",
        date: 'May 2024',
        category: 'Partnership',
        excerpt: "This collaboration will create opportunities for students to engage in innovative projects including ERP, app development, and AI.",
        image: 'https://static.wixstatic.com/media/a93df4_6be3a43554194068872f084a1a862a84~mv2.jpg',
        color: 'bg-brand-gold',
        content: `<p className="text-xl font-medium text-brand-navy mb-8 leading-relaxed">This collaboration with GYB Commerce will create opportunities for students to engage in innovative projects.</p><p className="text-gray-600 mb-6 leading-relaxed text-lg">Students will work on real-world systems including ERP, cloud infrastructure, and AI-driven business solutions.</p>`
    },
    {
        id: 5,
        slug: 'dr-zeeshan-tarbiyah-session',
        title: "Dr. Zeeshan's Insightful Tarbiyah Session",
        date: 'Oct 2024',
        category: 'Campus Life',
        excerpt: "Dr. Zeeshan guided students on personal growth, values, and leadership in an insightful session at GU TECH.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-green-600'
    },
    {
        id: 6,
        slug: 'mou-aks-iq',
        title: "GU TECH Signs MOU with AKS iQ",
        date: 'Oct 2024',
        category: 'Partnership',
        excerpt: "GU TECH has signed an MOU with AKS iQ, a leading RegTech company specializing in AI solutions for the banking industry.",
        image: 'https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
        color: 'bg-brand-gold'
    },
    {
        id: 7,
        slug: 'alumni-feedback-ms-ibf',
        title: "GU TECH Hosts Alumni Feedback Session for MS IBF Program",
        date: 'Jul 7, 2024',
        category: 'Events',
        excerpt: "GU TECH hosted a session to introduce the MS Islamic Banking and Finance program to Jamia Tur Rasheed alumni working in various financial organizations in Pakistan.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-blue-500'
    },
    {
        id: 8,
        slug: 'gu-talks-javed-ghani',
        title: "GU TALKS: Dr. Javed Ghani's Podcast Live Now",
        date: 'Jun 2024',
        category: 'Media',
        excerpt: "Dr. Jawaid Ghani, former MIT professor and LUMS Dean, shares insights on skill vs degree programs, the future of AI, and his vision for GU TECH's Computer Science department.",
        image: 'https://static.wixstatic.com/media/035244_516142e5fd21466aaf92b39e0883e66f~mv2.png',
        color: 'bg-red-500'
    },
    {
        id: 9,
        slug: 'industrial-collaboration-faysal-bank',
        title: "Real-time Industrial Collaboration from Faysal House, Karachi",
        date: 'Jun 2024',
        category: 'Industry',
        excerpt: "Mr. Muhammad Faisal Shaikh, Head of Islamic Banking at Faysal Bank, discusses how GU TECH will make a real difference in Islamic finance education across Pakistan.",
        image: 'https://static.wixstatic.com/media/035244_516142e5fd21466aaf92b39e0883e66f~mv2.png',
        color: 'bg-orange-500'
    },
    {
        id: 10,
        slug: 'mou-gyb-commerce',
        title: "MOU Signing with GYB Commerce",
        date: 'May 2024',
        category: 'Partnership',
        excerpt: "This collaboration creates opportunities for students to engage in innovative projects including ERP systems, app development, cloud infrastructure, and AI.",
        image: 'https://static.wixstatic.com/media/a93df4_6be3a43554194068872f084a1a862a84~mv2.jpg',
        color: 'bg-brand-gold'
    },
    {
        id: 11,
        slug: 'personality-dimensions-training',
        title: "Personality Dimensions Training at GU TECH",
        date: 'May 2024',
        category: 'Campus Life',
        excerpt: "A full-day session was arranged at GU TECH for counselors of leading academic institutions of Karachi. Arranged by Mr. Ali Dossa, it received high appreciation.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-green-600'
    },
    {
        id: 12,
        slug: 'gu-education-expo',
        title: "Al Ghazali University in Education Expo",
        date: 'Jun 8–9, 2024',
        category: 'Events',
        excerpt: "Parents and students showed keen interest in Al Ghazali University and GU TECH's stall in The News Education Expo, held in the Expo Centre.",
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        color: 'bg-blue-500'
    },
];

// Create a map for quick lookup by slug
export const newsData = allNews.reduce((acc, item) => {
    acc[item.slug] = item;
    return acc;
}, {});
