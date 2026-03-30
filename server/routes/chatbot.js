const express = require('express');
const router = express.Router();

// Simple rule-based chatbot for demonstration
router.post('/message', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const lowerMsg = message.toLowerCase();
        let reply = "I am the GUTECH AI Assistant. How can I help you today? Please ask about admissions, programs, or contacting us.";

        if (lowerMsg.includes('admission') || lowerMsg.includes('apply')) {
            reply = "GUTECH admissions are currently open for the Fall semester. You can apply online through our Admission Portal. Would you like the link?";
        } else if (lowerMsg.includes('program') || lowerMsg.includes('courses')) {
            reply = "We offer Undergraduate, Postgraduate, and Certification programs. Our flagship programs include BS Computer Science and MS in Data Science & AI.";
        } else if (lowerMsg.includes('fee') || lowerMsg.includes('cost')) {
            reply = "Fee structures vary by program. Please visit the Scholarships & Financial Aid section for detailed information and support options.";
        } else if (lowerMsg.includes('data science') || lowerMsg.includes('ai')) {
            reply = "Our MS in Data Science & AI is a prestigious, Stanford-inspired program focusing on machine learning, neural networks, and big data.";
        } else if (lowerMsg.includes('contact') || lowerMsg.includes('location')) {
            reply = "Our main campus is Al-Ghazali University in Karachi. You can reach us at info@gutech.edu.pk or +92 (0) 21 111 222 333.";
        } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
            reply = "Hello! Welcome to GUTECH. I can assist you with information regarding programs, admissions, or general inquiries.";
        }

        // Simulate slight delay to feel like AI processing
        setTimeout(() => {
            res.json({ reply });
        }, 800);

    } catch (err) {
        res.status(500).json({ error: 'Server error parsing message' });
    }
});

module.exports = router;
