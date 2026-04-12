import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { BookOpen, ArrowRight, ExternalLink } from 'lucide-react';
import { allNews } from '../data/newsData';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '../components/ui/SocialIcons';

const CardWrapper = ({ item, className, children }) => {
    if (item.sourceUrl) {
        return <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
    }
    return <Link to={`/news/${item.slug}`} className={className}>{children}</Link>;
};

export function News() {
    const ref = useRef(null);
    const [active, setActive] = useState('All');
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    const categories = ['All', 'Social Update', 'Events', 'Admissions', 'Partnership', 'Research', 'Campus Life', 'Media', 'Industry', 'Institutional'];

    const filtered = active === 'All' ? news : news.filter(n => n.category === active);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await fetch('/api/news');
                const data = await res.json();
                
                // Start with our robust static sync data
                let combinedNews = [...allNews];
                
                if (data.success && Array.isArray(data.data)) {
                    // Create a map to deduplicate by slug, with live data having priority
                    const newsMap = new Map();
                    
                    // Add static news first
                    combinedNews.forEach(item => newsMap.set(item.slug, item));
                    
                    // Overwrite/Add with live news from API
                    data.data.forEach(item => {
                        // Only add if it doesn't look like a broken placeholder
                        if (item.title && !item.title.toLowerCase().includes('404')) {
                            newsMap.set(item.slug, {
                                ...item,
                                // Normalize platform field
                                platform: item.platform || item.sourcePlatform
                            });
                        }
                    });
                    
                    combinedNews = Array.from(newsMap.values());
                }

                // Safe sorting with date validation
                combinedNews.sort((a, b) => {
                    const dateA = new Date(a.date || 0);
                    const dateB = new Date(b.date || 0);
                    // Handle invalid dates by pushing them to the end
                    if (isNaN(dateA)) return 1;
                    if (isNaN(dateB)) return -1;
                    return dateB - dateA;
                });
                
                setNews(combinedNews);
                setLoading(false);
            } catch (err) {
                console.error('API Error, using fallback:', err);
                setNews(Array.isArray(allNews) ? allNews : []);
                setLoading(false);
            }
        };
        fetchNews();
    }, []);

    useEffect(() => {
        if (loading) return;
        const ctx = gsap.context(() => {
            gsap.fromTo('.news-card', 
            { y: 40, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                stagger: 0.1, 
                duration: 0.6, 
                ease: 'power3.out',
                clearProps: "all",
                scrollTrigger: { 
                    trigger: '.news-grid', 
                    start: 'top 85%',
                    once: true
                } 
            }
        );
        }, ref);
        return () => ctx.revert();
    }, [active, loading]);

    return (
        <div ref={ref} className="w-full pt-20 bg-brand-light min-h-screen">
            {/* Header */}
            <section className="bg-brand-navy py-20 px-6 text-center border-b border-white/5">
                <div className="max-w-[1340px] mx-auto">
                    <span className="accent-line mx-auto" />
                    <h1 className="text-4xl md:text-6xl font-outfit font-black text-white mb-4">News & Updates</h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">Stay up to date with the latest happenings, events, and achievements at GU TECH.</p>
                </div>
            </section>

            {/* Filter Tabs */}
            <section className="bg-white border-b border-gray-100 sticky top-16 z-30 shadow-sm">
                <div className="max-w-[1340px] mx-auto px-4 md:px-10">
                    <div className="flex gap-2 py-3 md:py-4 no-scrollbar overflow-x-auto">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActive(cat)}
                                className={`px-4 py-1.5 md:px-5 md:py-2 rounded-full text-xs md:text-sm font-bold whitespace-nowrap transition-all ${active === cat
                                    ? 'bg-brand-gold text-white shadow-md'
                                    : 'text-gray-500 hover:text-brand-navy hover:bg-gray-100 border border-transparent hover:border-gray-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* News Grid */}
            <section className="py-20">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10">
                    <div className="news-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filtered.map((item, i) => (
                            <CardWrapper
                                key={i}
                                item={item}
                                className="news-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-[box-shadow,transform,background-color] duration-300 flex flex-col group h-full border border-gray-100"
                            >
                                {/* Image Area */}
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-brand-navy/10 transition-colors" />

                                    {/* Badge Overlay */}
                                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                                        <span className="flex items-center gap-1.5 bg-brand-navy/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-white/10">
                                            <BookOpen size={12} className="text-brand-gold" />
                                            {item.category}
                                        </span>
                                        {item.platform && (
                                            <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border border-white/10 shadow-xl backdrop-blur-md text-white ${
                                                item.platform === 'Facebook' ? 'bg-[#1877f2]/90' : 
                                                item.platform === 'Instagram' ? 'bg-[#e4405f]/90' : 
                                                'bg-[#0077b5]/90'
                                            }`}>
                                                {item.platform === 'Facebook' && <FacebookIcon size={12} />}
                                                {item.platform === 'Instagram' && <InstagramIcon size={12} />}
                                                {item.platform === 'LinkedIn' && <LinkedinIcon size={12} />}
                                                {item.platform}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-1.5 text-gray-400 font-medium text-[11px]">
                                            <div className="w-1 h-1 rounded-full bg-brand-gold" />
                                            {item.date}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-outfit font-bold text-brand-navy mb-4 leading-tight group-hover:text-brand-gold transition-colors line-clamp-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-500 text-[14px] leading-relaxed line-clamp-3 mb-8">
                                        {item.excerpt}
                                    </p>
                                    <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                                        <span className="text-sm font-bold text-brand-navy group-hover:text-brand-gold transition-colors flex items-center gap-2 uppercase tracking-widest">
                                            Read More
                                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                        </span>
                                        {item.sourceUrl && (
                                            <a 
                                                href={item.sourceUrl} 
                                                target="_blank" 
                                                rel="noopener noreferrer" 
                                                className="flex items-center gap-1 text-[10px] font-bold text-gray-400 hover:text-brand-navy transition-colors"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <ExternalLink size={12} />
                                                View Original
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </CardWrapper>
                        ))}
                    </div>
                    {filtered.length === 0 && (
                        <div className="text-center py-32">
                            <div className="text-brand-navy/10 font-outfit font-black text-8xl mb-4">Empty</div>
                            <p className="text-gray-400">No updates found in this category.</p>
                        </div>
                    )}
                </div>
            </section>

        </div>
    );
}
