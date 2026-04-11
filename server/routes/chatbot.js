const express = require('express');
const router = express.Router();

/**
 * GUTECH AI Assistant - Hybrid Rule-Based Intent System
 * Handles official university data, Roman Urdu support, and Fallback routing.
 */
router.post('/message', async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) return res.status(400).json({ error: 'Message is required' });

        const query = message.toLowerCase().trim();

        // --- 1. INTENT CLASSIFICATION SYSTEM ---
        let intent = 'FALLBACK';

        // GREETING INTENT
        const greetingKeywords = ['hi', 'hello', 'hey', 'assalam', 'morning', 'aao', 'salam', 'adaab'];
        if (greetingKeywords.some(key => query.includes(key))) intent = 'GREETING';

        // ADMISSION INTENT
        const admissionKeywords = ['apply', 'admission', 'process', 'requirement', 'eligibility', 'documents', 'how to', 'dakhla', 'apply krein', 'apply kerna', 'process kia hai'];
        if (admissionKeywords.some(key => query.includes(key))) intent = 'ADMISSION';

        // FEE STRUCTURE INTENT
        const feeKeywords = ['fee', 'cost', 'charge', 'tuition', 'semester fee', 'pesa', 'kharcha', 'kitne rupaay', 'fee kia hai'];
        if (feeKeywords.some(key => query.includes(key))) intent = 'FEE';

        // PROGRAM INTENT
        const programKeywords = ['course', 'degree', 'program', 'study', 'study what', 'konse programs', 'parhai', 'courses kia hain'];
        if (programKeywords.some(key => query.includes(key))) intent = 'PROGRAM';

        // SCHOLARSHIP INTENT
        const scholarshipKeywords = ['scholarship', 'financial aid', 'discount', 'mufat', 'riayat', 'scolership', 'pesay kam'];
        if (scholarshipKeywords.some(key => query.includes(key))) intent = 'SCHOLARSHIP';

        // --- 2. FAQ DATABASE (EXACT MATCHING) ---
        if (query.includes('private') || query.includes('government') || query.includes('sarkari')) {
            return res.json({ reply: "GU TECH is a private-sector university focused on industry-driven education." });
        }
        if (query.includes('location') || query.includes('kahann hai') || query.includes('address') || (query.includes('where') && query.includes('gutech'))) {
            return res.json({ reply: "GU TECH is located in Islamabad, Pakistan." });
        }
        if (query.includes('entry test') || query.includes('test') || query.includes('gsat') || query.includes('paper')) {
            return res.json({ reply: "Yes, GU TECH conducts GSAT test or accepts SAT/HEC/NAT scores." });
        }
        if (query.includes('waiting') || query.includes('result') || query.includes('awaiting')) {
            return res.json({ reply: "Yes, students awaiting results can apply provisionally." });
        }
        if (query.includes('hostel') || query.includes('rehaish')) {
            return res.json({ reply: "Please contact admissions office for hostel availability." });
        }

        // --- 3. RESPONSE ENGINE ---
        let reply = "";

        switch (intent) {
            case 'GREETING':
                reply = `Hello 👋 Welcome to GU TECH University Assistant Bot!
I can help you with:
- Admissions
- Programs (BS CS, BBA, MS IBF)
- Fee structure
- Scholarships
- Eligibility
- Application process

How can I help you today?`;
                break;

            case 'ADMISSION':
                reply = `📌 Admission Process at GU TECH:

1. Select your program
2. Check eligibility
3. Fill online application form
4. Submit documents to admissions email
5. Appear in admission test/interview (if required)

📄 Required Documents:
- Matric Certificate
- Intermediate Certificate
- CNIC / B-Form
- Equivalence Certificate (if needed)

🎯 Eligibility:
- BS programs: 12 years education with minimum 50%
- MS programs: 16 years education with minimum 50% or 2.0 CGPA

Need help with a specific program?`;
                break;

            case 'FEE':
                reply = `💰 GU TECH Fee Structure:

📌 Application Fee: Rs. 1,000 (non-refundable)
📌 Admission Fee: Rs. 10,000 (one-time)
📌 Security Deposit: Rs. 10,000 (refundable)

📌 Tuition Fee per Credit Hour:
- BS Computer Science: Rs. 16,000
- BBA / Business Programs: Rs. 14,000
- MS Islamic Banking & Finance: Rs. 14,000

📌 Additional:
- Semester exam fee: Rs. 10,000

⚠️ Note: Total semester fee depends on courses taken.

Do you want an estimated total fee for your program?`;
                break;

            case 'PROGRAM':
                reply = `🎓 GU TECH Programs:

📌 Undergraduate:
- BS Computer Science
- BBA (Business Administration)

📌 Graduate:
- MS Islamic Banking & Finance

📌 Special Features:
- Industry-focused curriculum
- “Earn as you learn” model
- Scholarships available

Which program are you interested in?`;
                break;

            case 'SCHOLARSHIP':
                reply = `🎓 Scholarships & Financial Aid:

GU TECH offers:
- Merit-based scholarships
- Need-based financial assistance
- Installment payment plans

📌 Special Offer:
Up to 50% tuition fee reduction (limited seats)

Do you want eligibility details?`;
                break;

            default:
                reply = `I’m sorry, I don’t have official information for that question right now.

Please contact GU TECH admissions:
📧 admissions@gutech.edu.pk
📞 +92 311 4488324`;
        }

        // Simulate processing delay for natural feel
        setTimeout(() => {
            res.json({ reply });
        }, 600);

    } catch (err) {
        console.error('Chatbot error:', err);
        res.status(500).json({ error: 'I am sorry, my internal brain is currently undergoing maintenance. Please contact support.' });
    }
});

module.exports = router;
