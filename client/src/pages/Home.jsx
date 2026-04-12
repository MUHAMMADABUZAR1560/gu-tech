import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ProgramCard } from '../components/domain/ProgramCard';
import { ProjectShowcase } from '../components/domain/ProjectShowcase';
import { ArrowRight, ChevronDown, Users, BookOpen, FlaskConical, Globe, TrendingUp, GraduationCap, Briefcase, ShieldCheck, ExternalLink } from 'lucide-react';
import { allNews } from '../data/newsData';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '../components/ui/SocialIcons';

const CardWrapper = ({ item, className, children }) => {
    if (item.sourceUrl) {
        return <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
    }
    return <Link to={`/news/${item.slug}`} className={className}>{children}</Link>;
};

const heroSlides = [
    {
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800&h=600',
        label: 'Step into Innovation',
        heading: 'Where Tech Knowledge Meets Purpose',
        sub: 'World-class faculty | Scholarships | Career-focused pathways',
    },
    {
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800&h=600',
        label: 'Academic Excellence',
        heading: 'Earn As You Learn — Build Your Future',
        sub: '65% academic work completed in 2 years, leaving time for earning in 3rd & 4th year.',
    },
    {
        image: 'https://images.unsplash.com/photo-1541339907-16468f7318f6?auto=format&fit=crop&q=80&w=800&h=600',
        label: 'Distinguished Faculty',
        heading: 'Learn from Leaders of Top Global Schools',
        sub: 'Our faculty brings unparalleled expertise from Ivy League and top international institutions.',
    },
    {
        image: 'https://images.unsplash.com/photo-1523580494863-6f30b53f501c?auto=format&fit=crop&q=80&w=800&h=600',
        label: 'Market-Driven',
        heading: 'Tech-Inspired Programs for the Global Market',
        sub: 'Strategic blend of industry domain knowledge and high-demand technical skills.',
    },
];

const stats = [
    { icon: <BookOpen size={24} />, label: 'Academic Programs', value: '3+' },
    { icon: <Users size={24} />, label: 'Expert Faculty', value: '40+' },
    { icon: <FlaskConical size={24} />, label: 'Innovation Centre', value: '1' },
    { icon: <Globe size={24} />, label: 'Global Partnerships', value: '10+' },
];

export function Home() {
    const heroRef = useRef(null);
    const contentRef = useRef(null);
    const [activeSlide, setActiveSlide] = useState(0);
    const [news, setNews] = useState([]);
    const [newsLoading, setNewsLoading] = useState(true);
    const SLIDE_INTERVAL = 6000;

    gsap.registerPlugin(ScrollTrigger);

    // Auto-advance slides
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % heroSlides.length);
        }, SLIDE_INTERVAL);
        return () => clearInterval(timer);
    }, []);

    // Hero text animation on slide change
    useEffect(() => {
        if (!contentRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo('.hero-anim', 
                { y: 30, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
            );
        }, contentRef);
        return () => ctx.revert();
    }, [activeSlide]);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await fetch('/api/news');
                const data = await res.json();
                
                // Start with our robust static sync data
                let combinedNews = [...allNews];
                
                if (data.success && Array.isArray(data.data)) {
                    // Create a map to deduplicate by slug
                    const newsMap = new Map();
                    
                    // Add static news first
                    combinedNews.forEach(item => newsMap.set(item.slug, item));
                    
                    // Overwrite/Add with live news from API
                    data.data.forEach(item => {
                        // Filter out broken placeholder data
                        if (item.title && !item.title.toLowerCase().includes('404')) {
                            newsMap.set(item.slug, {
                                ...item,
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
                    if (isNaN(dateA)) return 1;
                    if (isNaN(dateB)) return -1;
                    return dateB - dateA;
                });

                setNews(combinedNews.slice(0, 3));
                setNewsLoading(false);
            } catch (err) {
                console.error('Home News Error, using fallback:', err);
                setNews(Array.isArray(allNews) ? allNews.slice(0, 3) : []);
                setNewsLoading(false);
            }
        };
        fetchNews();
    }, []);

    // Scroll animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.stat-item', 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.stats-section', start: 'top 85%' } }
            );
            gsap.fromTo('.program-card-anim', 
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.programs-section', start: 'top 80%' } }
            );
            gsap.fromTo('.about-anim', 
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.about-section', start: 'top 75%' } }
            );
            gsap.fromTo('.why-item',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.why-section', start: 'top 70%' } }
            );
            gsap.fromTo('.news-anim',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.2, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.news-section', start: 'top 80%' } }
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    const slide = heroSlides[activeSlide];

    return (
        <div className="w-full" ref={heroRef}>

            {/* ═══════════════════════════════ UNIVERSITY HERO ═══════════════════════════════ */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-brand-navy">
                {/* Background slides */}
                {heroSlides.map((s, i) => (
                    <img
                        key={i}
                        src={s.image}
                        alt={s.label}
                        referrerPolicy="no-referrer"
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 transform ${i === activeSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                    />
                ))}

                {/* Academic Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/60 to-transparent z-10" />

                {/* Hero Content */}
                <div ref={contentRef} className="relative z-20 max-w-[1340px] mx-auto px-6 md:px-10 w-full pt-32 pb-24">
                    <div className="max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 p-10 md:p-14 rounded-2xl shadow-2xl">
                        <div className="hero-anim flex items-center gap-3 mb-6">
                            <span className="w-10 h-1 bg-brand-gold" />
                            <span className="text-brand-gold font-inter text-sm font-bold uppercase tracking-widest">
                                {slide.label}
                            </span>
                        </div>

                        <h1 className="hero-anim text-white mb-6 leading-[1.1]">
                            {slide.heading}
                        </h1>

                        <p className="hero-anim text-gray-300 text-lg md:text-xl font-medium mb-10 max-w-xl">
                            {slide.sub} Ghazali University School of Technology — shaping the leaders of tomorrow.
                        </p>

                        <div className="hero-anim flex flex-wrap items-center gap-5">
                            <Link to="/admissions">
                                <Button size="lg" className="bg-brand-gold hover:bg-red-700 text-white font-bold group">
                                    Apply Now
                                    <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Link to="/programs" className="flex items-center gap-2 text-white hover:text-brand-gold font-bold transition-colors group">
                                Explore Programs <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Slide indicators */}
                <div className="absolute bottom-8 right-10 z-20 flex items-center gap-4 hidden md:flex">
                    {heroSlides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveSlide(i)}
                            className={`transition-all duration-300 interactive flex flex-col justify-end ${i === activeSlide ? 'h-12 w-1.5 bg-brand-gold' : 'h-6 w-1 bg-white/40 hover:bg-white/80'}`}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* ═══════════════════════════════ STATS (Clean Data Strip) ═══════════════════════════════ */}
            <section className="stats-section bg-white border-b border-gray-200">
                <div className="max-w-[1340px] mx-auto">
                    <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-200">
                        {stats.map((s, i) => (
                            <div key={i} className="stat-item flex items-center gap-3 sm:gap-5 py-6 sm:py-10 px-4 sm:px-8 group hover:bg-gray-50 transition-colors border-b lg:border-b-0 border-gray-100 last:border-b-0">
                                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-brand-navy/5 text-brand-navy flex items-center justify-center shrink-0 group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300">
                                    {React.cloneElement(s.icon, { size: 18 })}
                                </div>
                                <div>
                                    <div className="text-xl sm:text-3xl font-outfit font-black text-brand-navy mb-0.5 sm:mb-1">{s.value}</div>
                                    <div className="text-gray-500 font-medium text-[10px] sm:text-sm leading-tight">{s.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ ABOUT TEASER (Editorial Layout) ═══════════════════════════════ */}
            <section className="about-section about-section bg-white overflow-hidden section-padding">
                <div className="max-w-[1340px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="about-anim order-2 lg:order-1">
                            <div className="academic-divider" />
                            <h2 className="text-brand-gold font-bold text-sm tracking-widest uppercase mb-4">A Mission Defined by Possibility</h2>
                            <h3 className="text-4xl md:text-5xl mb-6">
                                Earn As You Learn —<br />
                                Build Your Future.
                            </h3>
                            <p className="text-gray-600 text-lg leading-relaxed mb-6 font-medium">
                                Empowering students with flexibility, our 2+2 program structure and incubation center allow them to earn, learn, and achieve a bachelor's degree simultaneously.
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-10">
                                Our curriculum strategically blends industry domain knowledge, creating an immediate demand in the job market, while our faculty imparts cutting-edge technology and communication skills.
                            </p>
                            <div className="flex items-center gap-4">
                                <Link to="/about">
                                    <Button variant="outline" className="border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white">
                                        More About GUTECH
                                    </Button>
                                </Link>
                            </div>
                        </div>
                        
                        <div className="about-anim order-1 lg:order-2 relative">
                            <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-2xl relative z-10">
                                <img
                                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800&h=600"
                                    alt="GU TECH Campus"
                                    referrerPolicy="no-referrer"
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -left-8 w-2/3 h-2/3 bg-gray-100 rounded-sm z-0" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ PROGRAMS (Academic Grid) ═══════════════════════════════ */}
            <section className="programs-section section-gray">
                <div className="max-w-[1340px] mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div>
                            <div className="academic-divider" />
                            <h3 className="text-4xl md:text-5xl">Explore Our Programs</h3>
                        </div>
                        <div className="max-w-md text-gray-500 font-medium">
                            Market-driven curricula designed to prepare graduates for real-world impact — locally and globally.
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="program-card-anim h-full">
                            <ProgramCard
                                title="BS Computer Science"
                                department="Computer Science"
                                description="Prepare for industry from the outset, instilling entrepreneurship and innovation. Earn as you learn through IIC."
                                link="/programs/cs"
                                image="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800&h=600"
                            />
                        </div>
                        <div className="program-card-anim h-full">
                            <ProgramCard
                                title="MS Islamic Banking"
                                department="Postgraduate"
                                description="Backed by leading Shariah scholars and finance experts. Equip students with comprehensive knowledge of banking and finance."
                                isNew={true}
                                link="/programs/islamic-finance"
                                image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800&h=600"
                            />
                        </div>
                        <div className="program-card-anim h-full">
                            <ProgramCard
                                title="BBA (Hons)"
                                department="Management Sciences"
                                description="Market-driven program with C-suite mentorship, Python/tech skills, and on-campus incubation."
                                link="/programs/bba"
                                image="https://images.unsplash.com/photo-1516321497483-d706f80ee011?auto=format&fit=crop&q=80&w=800&h=600"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ WHY GUTECH (Pillars of Excellence) ═══════════════════════════════ */}
            <section className="why-section section-padding bg-brand-navy relative">
                <div className="max-w-[1340px] mx-auto relative z-10">
                    <div className="mb-12 sm:mb-20">
                        <div className="w-12 h-1 bg-white mb-6" />
                        <h2 className="text-white font-bold text-sm tracking-widest uppercase mb-4">Why Enroll</h2>
                        <h3 className="text-white lg:text-6xl max-w-2xl uppercase">
                            Unique Advantages
                        </h3>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-8 gap-y-8 sm:gap-y-12">
                        {[
                            { icon: <TrendingUp size={24} />, title: 'Earn & Learn', desc: 'Start earning by Year 3 through our incubation model.' },
                            { icon: <GraduationCap size={24} />, title: 'Elite Faculty', desc: 'Distinguished scholars from top global schools.' },
                            { icon: <ShieldCheck size={24} />, title: 'Ethics First', desc: 'Unwavering moral standards and character building.' },
                            { icon: <Briefcase size={24} />, title: 'Market-Ready', desc: 'Industry domain knowledge + technical mastery.' },
                        ].map((item, i) => (
                            <div key={i} className="why-item border-l border-white/20 pl-4 sm:pl-6 group">
                                <div className="text-brand-gold mb-4 group-hover:-translate-y-2 transition-transform duration-300">
                                    {item.icon}
                                </div>
                                <h4 className="text-lg sm:text-2xl font-outfit font-bold text-white mb-2 sm:mb-4">{item.title}</h4>
                                <p className="text-gray-400 leading-relaxed text-[10px] sm:text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ SHOWCASE ═══════════════════════════════ */}
            <ProjectShowcase />

            {/* ═══════════════════════════════ LATEST NEWS (Editorial Layout) ═══════════════════════════════ */}
            <section className="news-section section-gray relative overflow-hidden">
                {/* Decorative background element to break the "merging" feel */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white/50 pointer-events-none" />
                
                <div className="max-w-[1340px] mx-auto relative z-10">
                    <div className="flex items-end justify-between mb-16 news-anim">
                        <div>
                            <div className="academic-divider" />
                            <h2 className="text-4xl md:text-5xl academic-heading">Campus News</h2>
                        </div>
                        <Link to="/news" className="group flex items-center gap-2 text-brand-navy font-bold hover:text-brand-gold transition-colors hidden md:flex">
                            View All News 
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    {newsLoading ? (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-pulse">
                            <div className="lg:col-span-2 bg-gray-200 h-[500px] rounded-xl"></div>
                            <div className="lg:col-span-1 space-y-8">
                                <div className="bg-gray-200 h-44 rounded-xl"></div>
                                <div className="bg-gray-200 h-44 rounded-xl"></div>
                            </div>
                        </div>
                    ) : news.length === 0 ? (
                        <div className="text-center py-20 text-gray-500 font-medium news-anim bg-white rounded-2xl border border-gray-100 italic">
                            No news articles published yet. Stay tuned for updates.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
                            {/* Featured Story (First Item) */}
                            {news[0] && (
                                <CardWrapper item={news[0]} className="lg:col-span-2 group news-anim">
                                    <article className="h-full flex flex-col">
                                        <div className="relative h-[400px] md:h-[520px] overflow-hidden rounded-2xl mb-8 editorial-shadow editorial-card group-hover:border-brand-gold transition-all duration-500">
                                            <img src={news[0].image} alt={news[0].title} referrerPolicy="no-referrer" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" />
                                            
                                            {/* Category & Platform Badges */}
                                            <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
                                                <span className="flex items-center gap-2 bg-brand-navy/80 blur-backdrop backdrop-blur-md text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] border border-white/10 shadow-xl">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                                                    {news[0].category}
                                                </span>
                                                {news[0].platform && (
                                                    <span className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] border border-white/10 shadow-xl backdrop-blur-md text-white ${
                                                        news[0].platform === 'Facebook' ? 'bg-[#1877f2]/90' : 
                                                        news[0].platform === 'Instagram' ? 'bg-[#e4405f]/90' : 
                                                        'bg-[#0077b5]/90'
                                                    }`}>
                                                        {news[0].platform === 'Facebook' && <FacebookIcon size={12} />}
                                                        {news[0].platform === 'Instagram' && <InstagramIcon size={12} />}
                                                        {news[0].platform === 'LinkedIn' && <LinkedinIcon size={12} />}
                                                        {news[0].platform}
                                                    </span>
                                                )}
                                            </div>
                                            
                                            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        </div>
                                        
                                        <div className="pl-2">
                                            <div className="flex items-center gap-3 mb-4 text-xs font-bold text-gray-400">
                                                <span className="text-brand-gold uppercase tracking-widest">{news[0].date}</span>
                                                <span className="w-1 h-1 rounded-full bg-gray-300" />
                                                <span>{news[0].author || 'GU TECH EDITORIAL'}</span>
                                            </div>
                                            <h3 className="text-3xl md:text-4xl font-outfit font-black text-brand-navy group-hover:text-brand-gold transition-colors mb-4 leading-[1.15]">
                                                {news[0].title}
                                            </h3>
                                            <p className="text-gray-600 text-lg leading-relaxed line-clamp-2 md:line-clamp-3 max-w-2xl mb-8">
                                                {news[0].description || news[0].excerpt || "Read more about the latest developments and stories happening right now at GUTECH campus."}
                                            </p>
                                            <div className="flex items-center justify-between mt-auto">
                                                <div className="inline-flex items-center gap-2 bg-brand-navy text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-gold transition-all duration-300 group/btn shadow-lg shadow-brand-navy/20">
                                                    Explore Article
                                                    <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                                </div>
                                                {news[0].sourceUrl && (
                                                    <a 
                                                        href={news[0].sourceUrl} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer" 
                                                        className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-brand-navy transition-colors bg-white/50 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-100"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <ExternalLink size={16} />
                                                        View on {news[0].platform}
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                </CardWrapper>
                            )}

                            {/* Secondary Stories */}
                            <div className="lg:col-span-1 flex flex-col gap-10 news-anim">
                                {news.slice(1).map((item, i) => (
                                    <CardWrapper key={i} item={item} className="group relative flex flex-col sm:flex-row lg:flex-col gap-6 items-start pb-10 border-b border-gray-200 last:border-0 last:pb-0">
                                        <div className="w-full sm:w-2/5 lg:w-full h-44 overflow-hidden rounded-xl shrink-0 editorial-shadow border border-transparent group-hover:border-brand-gold transition-all duration-500">
                                            <img src={item.image} alt={item.title} referrerPolicy="no-referrer" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-brand-gold">{item.category}</span>
                                                {item.platform && (
                                                    <>
                                                        <span className="w-2 h-[1px] bg-gray-200" />
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-brand-navy flex items-center gap-1">
                                                            {item.platform === 'Facebook' && <FacebookIcon size={10} />}
                                                            {item.platform === 'Instagram' && <InstagramIcon size={10} />}
                                                            {item.platform === 'LinkedIn' && <LinkedinIcon size={10} />}
                                                            {item.platform}
                                                        </span>
                                                    </>
                                                )}
                                                <span className="w-4 h-[1px] bg-gray-200" />
                                                <span className="text-[10px] text-gray-400 font-bold">{item.date}</span>
                                            </div>
                                            <h4 className="text-xl font-outfit font-bold text-brand-navy group-hover:text-brand-gold transition-colors mb-3 leading-snug">
                                                {item.title}
                                            </h4>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 group/btn">
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-navy group-hover/btn:text-brand-gold transition-colors">Read Insight</span>
                                                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                                </div>
                                                {item.sourceUrl && (
                                                    <a 
                                                        href={item.sourceUrl} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer" 
                                                        className="flex items-center gap-1 text-[10px] font-bold text-gray-400 hover:text-brand-navy transition-colors shrink-0"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <ExternalLink size={10} />
                                                        View Original
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </CardWrapper>
                                ))}
                                
                                <div className="mt-4 pt-10 border-t border-gray-100 lg:hidden">
                                    <Link to="/news" className="flex items-center justify-center gap-2 bg-brand-navy text-white py-4 rounded-xl font-bold hover:bg-brand-gold transition-colors">
                                        View All Campus News <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* ═══════════════════════════════ CTA BANNER (Prestigious Banner) ═══════════════════════════════ */}
            <section className="section-padding bg-brand-gold relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226829-a41de174f8f4?auto=format&fit=crop&q=80&w=800&h=600')] bg-cover bg-center blend-multiply opacity-20" />
                <div className="relative z-10 max-w-[1340px] mx-auto text-center">
                    <h3 className="text-white mb-6 uppercase tracking-tighter">Take the Next Step</h3>
                    <p className="text-white/90 text-xl font-medium max-w-2xl mx-auto mb-10">
                        Admissions are now open. Discover how GUTECH can help shape your academic and professional future.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                            <Button className="bg-brand-navy text-white hover:bg-white hover:text-brand-navy shadow-2xl font-bold px-10 py-4 text-lg w-full sm:w-auto">
                                Apply Now
                            </Button>
                        </a>
                        <Link to="/contact">
                            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-10 py-4 text-lg w-full sm:w-auto">
                                Contact Admissions
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}
