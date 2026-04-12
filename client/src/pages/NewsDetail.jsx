import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Calendar, Tag, ArrowLeft, Share2, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

import { newsData } from '../data/newsData';

export function NewsDetail() {
    const { slug } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const containerRef = useRef(null);
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const res = await fetch(`/api/news/slug/${slug}`);
                if (!res.ok) throw new Error('API unavailable');
                const data = await res.json();
                if (data.success) {
                    setArticle(data.data);
                } else {
                    // Fall back to static data
                    const staticArticle = newsData[slug];
                    if (staticArticle) setArticle(staticArticle);
                }
                setLoading(false);
            } catch (err) {
                console.error('Error fetching article, using static data:', err);
                const staticArticle = newsData[slug];
                if (staticArticle) setArticle(staticArticle);
                setLoading(false);
            }
        };
        fetchArticle();
    }, [slug]);

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email) return;
        
        setIsSubmitting(true);
        setMessage('');
        
        try {
            const res = await fetch('/api/inquiries/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await res.json();
            
            if (data.success) {
                setMessage('Thanks for subscribing!');
                setEmail('');
            } else {
                setMessage(data.message || 'Something went wrong.');
            }
        } catch (err) {
            setMessage('Server error. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        if (loading || !article) return;

        const ctx = gsap.context(() => {
            // Hero parallax
            gsap.to('.hero-image', {
                yPercent: 30,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero-section',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });

            // Content reveal
            gsap.fromTo('.article-body > *', 
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.article-body',
                        start: 'top 85%'
                    }
                }
            );

            // Scrolly-telling image reveal
            gsap.fromTo('.reveal-image', 
                { scale: 0.9, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 1,
                    scrollTrigger: {
                        trigger: '.reveal-image',
                        start: 'top 80%',
                        scrub: 1
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, [slug]);

    if (loading) return <div className="min-h-screen pt-40 px-6 text-center text-brand-navy font-bold">Loading news...</div>;
    if (!article) return <div className="min-h-screen pt-40 px-6 text-center text-brand-navy font-bold">News article not found. <Link to="/news" className="text-brand-gold underline ml-2">Back to News</Link></div>;

    return (
        <div ref={containerRef} className="w-full bg-white min-h-screen">
            {/* Action Bar */}
            <div className="fixed top-24 left-0 right-0 z-40 pointer-events-none">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10 flex justify-between items-center">
                    <Link to="/news" className="pointer-events-auto flex items-center gap-2 bg-white/90 backdrop-blur-md border border-gray-100 px-4 py-2 rounded-full shadow-lg hover:bg-brand-gold hover:text-white transition-all text-sm font-bold text-brand-navy">
                        <ArrowLeft size={16} /> Back to News
                    </Link>
                </div>
            </div>

            {/* Hero Section */}
            <section className="hero-section relative h-[60vh] md:h-[75vh] overflow-hidden bg-brand-navy">
                <div className="hero-image absolute inset-0">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover opacity-60 scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                </div>

                <div className="absolute inset-0 z-10 flex flex-col justify-end pb-20 px-6">
                    <div className="max-w-[900px] mx-auto w-full">
                        <div className="flex flex-wrap gap-4 mb-6">
                            <span className="bg-brand-gold text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                <Tag size={14} /> {article.category}
                            </span>
                            <span className="bg-brand-navy text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                <Calendar size={14} /> {article.date}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-outfit font-black text-brand-navy leading-tight">
                            {article.title}
                        </h1>
                    </div>
                </div>
            </section>

            {/* Article Content */}
            <section className="py-20 px-6">
                <div className="max-w-[800px] mx-auto">
                    <div className="flex items-center gap-6 mb-12 pb-8 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-brand-navy flex items-center justify-center text-white font-bold">GU</div>
                            <div>
                                <p className="text-sm font-black text-brand-navy uppercase tracking-wider italic">GU TECH Editorial</p>
                                <p className="text-xs text-gray-400">Published 1 day ago • 5 min read</p>
                            </div>
                        </div>
                        <div className="ml-auto flex gap-2">
                            <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-brand-navy hover:bg-brand-gold hover:text-white transition-all">
                                <Share2 size={18} />
                            </button>
                        </div>
                    </div>

                    <div
                        className="article-body font-inter text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />

                    {/* Navigation Footer */}
                    <div className="mt-24 pt-16 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div>
                            <h4 className="text-2xl font-outfit font-black text-brand-navy mb-2">Want more updates?</h4>
                            <p className="text-gray-500">Subscribe to our monthly newsletter for insights.</p>
                        </div>
                        <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                            <div className="flex gap-4">
                                <input 
                                    type="email" 
                                    placeholder="Enter your email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="bg-gray-50 border border-gray-200 px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all" 
                                />
                                <Button type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                                </Button>
                            </div>
                            {message && <p className={`text-sm mt-2 font-bold ${message.includes('Thanks') ? 'text-green-600' : 'text-red-500'}`}>{message}</p>}
                        </form>
                    </div>
                </div>
            </section>

            {/* Sticky Sidebar (Mobile floating) */}
            <div className="sticky bottom-10 left-0 right-0 z-40 pointer-events-none md:hidden px-6">
                <div className="bg-brand-navy text-white p-4 rounded-2xl flex justify-between items-center shadow-2xl pointer-events-auto">
                    <span className="font-bold flex items-center gap-2">Next: MOU Techwards</span>
                    <Button size="sm" variant="secondary">Next Article</Button>
                </div>
            </div>
        </div>
    );
}
