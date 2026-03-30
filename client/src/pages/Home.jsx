import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ProgramCard } from '../components/domain/ProgramCard';
import { ProjectShowcase } from '../components/domain/ProjectShowcase';
import { ArrowRight, ChevronDown, Users, BookOpen, FlaskConical, Globe, TrendingUp, GraduationCap, Briefcase, ShieldCheck } from 'lucide-react';

const heroSlides = [
    {
        image: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop',
        label: 'Innovation & Research',
        heading: 'Nurturing Skillful Professionals',
        sub: 'Ethical Leadership.',
    },
    {
        image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop',
        label: 'Campus Life & Community',
        heading: 'Where Knowledge Meets',
        sub: 'Character.',
    },
    {
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2071&auto=format&fit=crop',
        label: 'Admissions 2024',
        heading: 'Earn As You Learn —',
        sub: 'Build Your Future.',
    },
    {
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop',
        label: 'Technology & Industry',
        heading: 'Market-Driven Programs',
        sub: 'For Tomorrow\'s Leaders.',
    },
];

const stats = [
    { icon: <BookOpen size={22} />, label: 'Academic Programs', value: '3+' },
    { icon: <Users size={22} />, label: 'Expert Faculty', value: '40+' },
    { icon: <FlaskConical size={22} />, label: 'Innovation Centre', value: 'IIC' },
    { icon: <Globe size={22} />, label: 'Global Partnerships', value: '10+' },
];

export function Home() {
    const heroRef = useRef(null);
    const contentRef = useRef(null);
    const [activeSlide, setActiveSlide] = useState(0);
    const [news, setNews] = useState([]);
    const [newsLoading, setNewsLoading] = useState(true);
    const SLIDE_INTERVAL = 5000;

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
            gsap.fromTo('.hero-label', { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' });
            gsap.fromTo('.hero-heading', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.1, ease: 'power3.out' });
            gsap.fromTo('.hero-sub', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.2, ease: 'power3.out' });
            gsap.fromTo('.hero-cta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.35, ease: 'power2.out' });
        }, contentRef);
        return () => ctx.revert();
    }, [activeSlide]);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/news');
                const data = await res.json();
                if (data.success) {
                    setNews(data.data.slice(0, 3));
                }
                setNewsLoading(false);
            } catch (err) {
                console.error('Error fetching home news:', err);
                setNewsLoading(false);
            }
        };
        fetchNews();
    }, []);

    // Scroll animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Stats counter
            gsap.fromTo('.stat-item', 
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out', force3D: true, scrollTrigger: { trigger: '.stats-section', start: 'top 80%' } }
            );
            // Program cards
            gsap.fromTo('.program-card-anim', 
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out', force3D: true, scrollTrigger: { trigger: '.programs-section', start: 'top 75%' } }
            );
            // About section
            gsap.fromTo('.about-image', 
                { x: -60, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out', force3D: true, scrollTrigger: { trigger: '.about-section', start: 'top 75%' } }
            );
            gsap.fromTo('.about-text > *', 
                { x: 60, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', force3D: true, scrollTrigger: { trigger: '.about-section', start: 'top 75%' } }
            );
            // Why Us
            gsap.fromTo('.why-card',
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', force3D: true, scrollTrigger: { trigger: '.why-section', start: 'top 70%' } }
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    const slide = heroSlides[activeSlide];

    return (
        <div className="w-full" ref={heroRef}>

            {/* ═══════════════════════════════ HERO ═══════════════════════════════ */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

                {/* Liquid Glass Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
                    <div className="liquid-blob w-[500px] h-[500px] bg-brand-gold/10 -top-24 -left-24" style={{ animationDelay: '0s' }}></div>
                    <div className="liquid-blob w-[400px] h-[400px] bg-red-600/10 bottom-0 -right-24" style={{ animationDelay: '-5s' }}></div>
                    <div className="liquid-blob w-[300px] h-[300px] bg-blue-600/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: '-10s' }}></div>
                </div>

                {/* Background slides */}
                {heroSlides.map((s, i) => (
                    <div
                        key={i}
                        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${i === activeSlide ? 'opacity-100' : 'opacity-0'}`}
                        style={{ backgroundImage: `url(${s.image})` }}
                    />
                ))}

                {/* Multi-layer overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/70 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/30 z-10" />

                {/* Floating particles */}
                <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                    {[...Array(6)].map((_, i) => (
                        <div
                            key={i}
                            className="particle-float absolute w-2 h-2 rounded-full bg-brand-gold/25"
                            style={{
                                top: `${15 + i * 14}%`,
                                left: `${60 + (i % 3) * 12}%`,
                                animationDelay: `${i * 1.1}s`,
                                animationDuration: `${5 + i}s`,
                            }}
                        />
                    ))}
                </div>

                {/* Hero Content */}
                <div ref={contentRef} className="relative z-20 max-w-[1340px] mx-auto px-6 md:px-10 w-full pt-24 pb-32">
                    <div className="max-w-3xl">
                        <div className="hero-label inline-flex items-center gap-2 mb-6">
                            <span className="w-8 h-px bg-brand-gold" />
                            <span className="text-brand-gold font-inter text-sm font-semibold uppercase tracking-widest">
                                {slide.label}
                            </span>
                        </div>

                        <h1 className="font-outfit font-black text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] text-white mb-6 drop-shadow-2xl">
                            <span className="hero-heading block">{slide.heading}</span>
                            <span className="hero-sub block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-red-400 to-brand-gold">
                                {slide.sub}
                            </span>
                        </h1>

                        <p className="hero-cta text-gray-300 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
                            Ghazali University School of Technology — shaping ethical leaders and skillful professionals for a better tomorrow.
                        </p>

                        <div className="hero-cta flex flex-wrap items-center gap-5">
                            <Link to="/admissions">
                                <Button size="lg" className="group shadow-2xl shadow-brand-gold/20">
                                    Apply Now
                                    <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Link to="/programs" className="flex items-center gap-2 text-white/80 hover:text-brand-gold transition-colors font-medium group">
                                <span className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-brand-gold group-hover:bg-brand-gold/10 transition-all">
                                    <ArrowRight size={16} />
                                </span>
                                Explore Programs
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Slide indicators */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
                    {heroSlides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveSlide(i)}
                            className={`transition-all duration-500 rounded-full interactive ${i === activeSlide ? 'w-8 h-2.5 bg-brand-gold' : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60'}`}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-10 right-10 z-20 hidden md:flex flex-col items-center gap-2 text-white/40">
                    <span className="text-xs tracking-widest uppercase rotate-90 -mb-2">Scroll</span>
                    <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
                    <ChevronDown size={14} className="animate-bounce" />
                </div>
            </section>

            {/* ═══════════════════════════════ STATS ═══════════════════════════════ */}
            <section className="stats-section relative z-20 -mt-1 bg-white border-b border-gray-100 section-smooth">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10">
                    <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-100">
                        {stats.map((s, i) => (
                            <Link
                                key={i}
                                to={
                                    s.label === 'Innovation Centre' ? '/research' :
                                    s.label === 'Expert Faculty' ? '/faculty' :
                                    s.label === 'Academic Programs' ? '/programs' : '/about'
                                }
                                className="stat-item flex flex-col items-center py-10 px-6 text-center hover:bg-gray-50/70 transition-colors group cursor-pointer"
                            >
                                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    {s.icon}
                                </div>
                                <div className="text-4xl md:text-5xl font-outfit font-black stat-value mb-1">{s.value}</div>
                                <div className="text-gray-500 font-medium text-sm">{s.label}</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ PROGRAMS ═══════════════════════════════ */}
            <section className="programs-section py-28 bg-brand-light section-smooth">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div>
                            <span className="accent-line" />
                            <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Academic Excellence</h2>
                            <h3 className="text-4xl md:text-5xl font-outfit font-black text-brand-navy leading-tight">Discover Our<br />Programs</h3>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-3">
                            <p className="text-gray-500 max-w-xs text-sm leading-relaxed">Market-driven curricula designed to prepare graduates for real-world impact — locally and globally.</p>
                            <Link to="/programs">
                                <Button variant="secondary" className="group">
                                    View All Programs
                                    <ArrowRight size={15} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        <div className="program-card-anim">
                            <ProgramCard
                                title="BS Computer Science"
                                department="Computer Science"
                                description="Prepare for industry from the outset, instilling entrepreneurship and innovation. Earn as you learn through IIC."
                                link="/programs/cs"
                                image="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop"
                            />
                        </div>
                        <div className="program-card-anim">
                            <ProgramCard
                                title="MS Islamic Banking"
                                department="Postgraduate"
                                description="Backed by leading Shariah scholars and finance experts. Equip students with comprehensive knowledge of banking and finance integrated with Islamic teachings."
                                isNew={true}
                                link="/programs/islamic-finance"
                                image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop"
                            />
                        </div>
                        <div className="program-card-anim">
                            <ProgramCard
                                title="BBA (Hons)"
                                department="Management Sciences"
                                description="Market-driven program with C-suite mentorship, Python/tech skills, and on-campus incubation to launch your business career."
                                link="/programs/bba"
                                image="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ WHY GUTECH ═══════════════════════════════ */}
            <section className="why-section py-32 bg-brand-navy relative overflow-hidden section-smooth">
                {/* Removed heavy background blurs for performance */}


                <div className="max-w-[1340px] mx-auto px-6 md:px-10 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="accent-line mx-auto" />
                        <h2 className="text-sm font-bold tracking-[0.2em] text-brand-gold uppercase mb-4">Why Enroll</h2>
                        <h3 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-black text-white leading-tight mb-6">Why GU TECH?</h3>
                        <p className="text-gray-400 text-lg leading-relaxed">Unique advantages that set us apart from every other institution in Pakistan, shaping the future of education.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { num: '01', icon: <TrendingUp size={28} />, title: 'Earn As You Learn', desc: 'Our innovative 2+2 model allows students to start earning by Year 3, seamlessly blending academic progression with real-world income through our state-of-the-art incubation centers.', colSpan: 'md:col-span-2' },
                            { num: '02', icon: <GraduationCap size={28} />, title: 'Elite Faculty', desc: 'Learn directly from distinguished scholars and industry leaders bringing unparalleled global expertise to every classroom.', colSpan: 'md:col-span-1' },
                            { num: '03', icon: <ShieldCheck size={28} />, title: 'Ethical Leadership', desc: 'A strong commitment to character building, instilling unwavering moral standards to produce responsible, visionary leaders.', colSpan: 'md:col-span-1' },
                            { num: '04', icon: <Briefcase size={28} />, title: 'Market-Driven Programs', desc: 'A meticulously crafted curriculum that integrates deep domain knowledge with high-demand functional technology and communication skills.', colSpan: 'md:col-span-2' },
                        ].map((item, i) => (
                            <div key={i} className={`why-card ${item.colSpan}`}>
                                <div
                                    className="why-card-inner group relative h-full flex flex-col p-10 md:p-12 rounded-[2rem] transition-transform duration-500 cursor-default glass-card-safe hover:-translate-y-2 overflow-hidden shadow-2xl will-change-transform"
                                    style={{ transform: 'translateZ(0)' }}
                                >
                                    {/* Background Ambient Glow on Hover - Performance Optimized */}
                                    <div className="glow-safe -top-24 -right-24 w-64 h-64 group-hover:opacity-100" />
                                    
                                    {/* Large Watermark Numeral - Optimized transition */}
                                    <div className="absolute bottom-4 right-8 text-9xl font-outfit font-black text-white/[0.02] group-hover:text-brand-gold/5 transition-colors duration-500 pointer-events-none select-none">
                                        {item.num}
                                    </div>

                                    <div className="relative z-10 flex flex-col h-full justify-between gap-16">
                                        <div className="w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-brand-gold group-hover:scale-110 group-hover:bg-brand-gold group-hover:text-brand-navy transition-[transform,background-color,color] duration-500 shadow-lg shrink-0 will-change-transform">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-3xl font-outfit font-bold text-white mb-4 group-hover:text-brand-gold transition-colors duration-500">{item.title}</h4>
                                            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-[90%] group-hover:text-gray-300 transition-colors duration-500">{item.desc}</p>
                                        </div>
                                    </div>
                                    
                                    {/* Bottom Accent Line - Optimized with transform and opacity only */}
                                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-brand-gold to-red-600 transition-[transform,opacity] duration-500 opacity-0 group-hover:opacity-100 scale-x-0 group-hover:scale-x-100 origin-left will-change-[transform,opacity]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ SHOWCASE ═══════════════════════════════ */}
            <ProjectShowcase />

            {/* ═══════════════════════════════ LATEST NEWS ═══════════════════════════════ */}
            <section className="py-24 bg-brand-light section-smooth">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="accent-line" />
                            <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Stay Updated</h2>
                            <h3 className="text-4xl font-outfit font-black text-brand-navy">Latest News & Events</h3>
                        </div>
                        <Link to="/news" className="text-brand-gold font-bold hover:underline mb-2 hidden md:block">View All News →</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {newsLoading ? (
                            Array(3).fill(0).map((_, i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="bg-gray-200 h-64 rounded-2xl mb-5"></div>
                                    <div className="bg-gray-200 h-4 w-24 mb-2"></div>
                                    <div className="bg-gray-200 h-6 w-full mb-3"></div>
                                </div>
                            ))
                        ) : news.length === 0 ? (
                            <div className="col-span-3 text-center py-10 text-gray-400">No news articles published yet.</div>
                        ) : news.map((item, i) => (
                            <div key={i} className="group cursor-pointer">
                                <Link to={`/news/${item.slug}`}>
                                    <div className="relative h-64 overflow-hidden rounded-2xl mb-5 shadow-lg">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute top-4 left-4 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">{item.category}</div>
                                    </div>
                                </Link>
                                <div className="text-xs text-brand-gold font-bold mb-2 uppercase tracking-wide">{item.date}</div>
                                <Link to={`/news/${item.slug}`}>
                                    <h4 className="text-xl font-outfit font-bold text-brand-navy group-hover:text-brand-gold transition-colors mb-3">{item.title}</h4>
                                </Link>
                                <Link to={`/news/${item.slug}`} className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-brand-navy">Read More <ArrowRight size={14} className="ml-1" /></Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ ABOUT TEASER ═══════════════════════════════ */}
            <section className="about-section py-28 bg-white overflow-hidden section-smooth">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        {/* Image stack */}
                        <div className="about-image relative h-[520px]">
                            <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop"
                                    alt="GU TECH Campus"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-brand-navy/15" />
                            </div>
                            {/* Floating card */}
                            <div className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl w-64 shadow-2xl hidden md:block border border-white/40">
                                <div className="text-3xl font-outfit font-black text-brand-navy mb-1">Est. 2023</div>
                                <div className="text-sm text-gray-500 leading-relaxed">Founded in Karachi, Pakistan. Committed to delivering education rooted in moral values and innovation.</div>
                            </div>
                            {/* Badge */}
                            <div className="absolute top-6 -left-6 bg-brand-gold text-white px-5 py-3 rounded-xl shadow-xl font-outfit font-bold text-sm hidden md:block">
                                🎓 HEC Recognized
                            </div>
                        </div>

                        {/* Text */}
                        <div className="about-text">
                            <span className="accent-line" />
                            <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">About GUTECH</h2>
                            <h3 className="text-4xl md:text-5xl font-outfit font-black text-brand-navy mb-6 leading-tight">
                                Earn As You Learn —<br />
                                <span className="text-brand-gold">Build Your Future.</span>
                            </h3>
                            <p className="text-gray-600 text-lg leading-relaxed mb-5">
                                Empowering students with flexibility, our 2+2 program structure and incubation center allow them to earn, learn, and achieve a bachelor's degree simultaneously.
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-8">
                                Our curriculum strategically blends industry domain knowledge, creating an immediate demand in the job market, while our faculty imparts cutting-edge technology and communication skills.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/about">
                                    <Button className="group">
                                        Discover Our Story
                                        <ArrowRight size={15} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Link to="/admissions">
                                    <Button variant="secondary">Apply Now</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ CTA BANNER ═══════════════════════════════ */}
            <section className="py-20 bg-brand-gold relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
                <div className="relative z-10 max-w-[1340px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div>
                        <h3 className="text-3xl md:text-4xl font-outfit font-black text-white mb-2">Ready to take the next step?</h3>
                        <p className="text-white/80 text-lg">Admissions are open. Submit applications to <span className="font-semibold text-white">admissions@gutech.edu.pk</span></p>
                    </div>
                    <div className="flex gap-4 flex-wrap justify-center">
                        <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                            <Button className="bg-white text-brand-navy hover:bg-gray-100 shadow-xl font-bold px-8">Apply Now →</Button>
                        </a>
                        <Link to="/contact">
                            <Button variant="ghost" className="text-white border border-white/40 hover:bg-white/10">Contact Us</Button>
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}
