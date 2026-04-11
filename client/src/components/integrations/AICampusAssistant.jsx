import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, CornerDownRight } from 'lucide-react';
import gsap from 'gsap';
import axios from 'axios';
import { cn } from '../../utils/cn';

export function AICampusAssistant({ isVisible }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { 
            sender: 'bot', 
            text: `Hello 👋 Welcome to GU TECH University Assistant Bot!
I can help you with:
- Admissions
- Programs (BS CS, BBA, MS IBF)
- Fee structure
- Scholarships
- Eligibility
- Application process

How can I help you today?` 
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const chatRef = useRef(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            gsap.fromTo(chatRef.current,
                { y: 50, opacity: 0, scale: 0.9 },
                { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' }
            );
        }
    }, [isOpen]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const generateResponse = (message) => {
        const query = message.toLowerCase().trim();

        // --- 1. INTENT CLASSIFICATION ---
        let intent = 'FALLBACK';

        const greetingKeywords = ['hi', 'hello', 'hey', 'assalam', 'morning', 'aao', 'salam', 'adaab'];
        if (greetingKeywords.some(key => query.includes(key))) intent = 'GREETING';

        const admissionKeywords = ['apply', 'admission', 'process', 'requirement', 'eligibility', 'documents', 'how to', 'dakhla', 'apply krein', 'apply kerna', 'process kia hai'];
        if (admissionKeywords.some(key => query.includes(key))) intent = 'ADMISSION';

        const feeKeywords = ['fee', 'cost', 'charge', 'tuition', 'semester fee', 'pesa', 'kharcha', 'kitne rupaay', 'fee kia hai'];
        if (feeKeywords.some(key => query.includes(key))) intent = 'FEE';

        const programKeywords = ['course', 'degree', 'program', 'study', 'study what', 'konse programs', 'parhai', 'courses kia hain'];
        if (programKeywords.some(key => query.includes(key))) intent = 'PROGRAM';

        const scholarshipKeywords = ['scholarship', 'financial aid', 'discount', 'mufat', 'riayat', 'scolership', 'pesay kam'];
        if (scholarshipKeywords.some(key => query.includes(key))) intent = 'SCHOLARSHIP';

        // --- 2. FAQ MATCHING ---
        if (query.includes('private') || query.includes('government') || query.includes('sarkari')) {
            return "GU TECH is a private-sector university focused on industry-driven education. We are registered with the relevant authorities to provide high-quality degree programs.";
        }
        if (query.includes('location') || query.includes('kahann hai') || query.includes('address') || (query.includes('where') && query.includes('gutech'))) {
            return "GU TECH is located in Islamabad, Pakistan. Our campus provides a state-of-the-art learning environment.";
        }
        if (query.includes('entry test') || query.includes('test') || query.includes('gsat') || query.includes('paper')) {
            return "Yes, GU TECH conducts the GSAT entry test. We also accept valid scores from SAT, HEC, or NAT for admission purposes.";
        }
        if (query.includes('waiting') || query.includes('result') || query.includes('awaiting')) {
            return "Yes, students awaiting their intermediate or A-Level results can apply for admission on a provisional basis.";
        }
        if (query.includes('hostel') || query.includes('rehaish')) {
            return "Currently, we offer guidance on nearby independent hostel facilities. Please contact our admissions office for the latest availability and recommendations.";
        }

        // --- 3. RESPONSE ENGINE ---
        switch (intent) {
            case 'GREETING':
                return `Hello 👋 Welcome to GU TECH University Assistant Bot!
I can help you with:
- Admissions
- Programs (BS CS, BBA, MS IBF)
- Fee structure
- Scholarships
- Eligibility
- Application process

How can I help you today?`;

            case 'ADMISSION':
                return `📌 Admission Process at GU TECH:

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

            case 'FEE':
                return `💰 GU TECH Fee Structure:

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

            case 'PROGRAM':
                return `🎓 GU TECH Programs:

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

            case 'SCHOLARSHIP':
                return `🎓 Scholarships & Financial Aid:

GU TECH offers:
- Merit-based scholarships
- Need-based financial assistance
- Installment payment plans

📌 Special Offer:
Up to 50% tuition fee reduction (limited seats)

Do you want eligibility details?`;

            default:
                return `I’m sorry, I don’t have official information for that question right now.

Please contact GU TECH admissions:
📧 admissions@gutech.edu.pk
📞 +92 311 4488324`;
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = input.trim();
        setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
        setInput('');
        setIsTyping(true);

        // Client-side response generation for 100% reliability
        setTimeout(() => {
            const reply = generateResponse(userMessage);
            setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
            setIsTyping(false);
        }, 800);
    };

    return (
        <div className={cn(
            "fixed bottom-6 right-6 z-50 transition-all duration-500",
            (isVisible || isOpen) ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10 pointer-events-none"
        )}>
            {/* Floating Toggle Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 bg-brand-navy border-2 border-brand-gold text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 interactive group relative"
                >
                    <div className="absolute inset-0 bg-brand-gold rounded-full opacity-0 group-hover:animate-ping"></div>
                    <Bot size={28} className="relative z-10 group-hover:text-brand-gold transition-colors" />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div
                    ref={chatRef}
                    className="w-[350px] sm:w-[400px] h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
                >
                    {/* Header */}
                    <div className="bg-brand-navy p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-brand-gold/20 rounded-full flex items-center justify-center">
                                <Bot size={20} className="text-brand-gold" />
                            </div>
                            <div>
                                <h3 className="text-white font-outfit font-semibold text-sm">GUTECH AI Assistant</h3>
                                <p className="text-brand-gold text-xs flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span> Online
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-gray-400 hover:text-white transition-colors p-1"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-grow p-4 overflow-y-auto bg-gray-50 flex flex-col gap-4">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={cn(
                                    'max-w-[85%] rounded-2xl p-3 text-sm flex items-start gap-2',
                                    msg.sender === 'user'
                                        ? 'bg-brand-navy text-white ml-auto rounded-tr-sm'
                                        : 'bg-white border border-gray-100 text-brand-navy mr-auto rounded-tl-sm shadow-sm'
                                )}
                            >
                                {msg.sender === 'bot' && (
                                    <div className="mt-0.5 text-brand-gold flex-shrink-0">
                                        <Bot size={16} />
                                    </div>
                                )}
                                <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="bg-white border border-gray-100 text-brand-navy mr-auto rounded-2xl rounded-tl-sm shadow-sm p-4 w-16">
                                <div className="flex gap-1 justify-center">
                                    <span className="w-2 h-2 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-brand-gold rounded-full animate-bounce"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-gray-100">
                        <form onSubmit={handleSend} className="relative flex items-center">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your question..."
                                className="w-full bg-gray-50 border border-gray-200 text-brand-navy text-sm rounded-full pl-4 pr-12 py-3 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-navy text-white rounded-full flex items-center justify-center disabled:opacity-50 hover:bg-brand-gold transition-colors interactive"
                            >
                                <Send size={14} className={input.trim() ? "translate-x-[1px]" : ""} />
                            </button>
                        </form>
                        <div className="text-center mt-2 text-[10px] text-gray-400">
                            Powered by GUTECH Innovation Labs
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
