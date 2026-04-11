import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { BrainCircuit, Database, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function DataScienceAI() {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.curriculum-card',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.curriculum-grid', start: 'top 80%' } }
            );
            gsap.fromTo('.feature-item',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.features-section', start: 'top 85%' } }
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={heroRef} className="w-full bg-brand-light">

            {/* ── Hero ── */}
            <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 px-4 md:px-6 bg-brand-navy overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#C5A059 1px, transparent 1px), linear-gradient(90deg, #C5A059 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
                <div className="absolute top-0 right-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-8 md:gap-12">
                    {/* Left: Text */}
                    <div className="w-full lg:w-3/5 text-white text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 bg-brand-navy border border-brand-gold/50 text-brand-gold px-4 py-1.5 rounded-full text-xs md:text-sm font-medium mb-5 md:mb-6">
                            <BrainCircuit size={14} /> Postgraduate Program
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-outfit font-bold leading-tight mb-4 md:mb-6">
                            Master of Science in{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Data Science & AI</span>
                        </h1>
                        <p className="text-base md:text-xl text-gray-300 mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            A rigorous, Stanford-inspired curriculum designed to cultivate the next generation of AI researchers and data engineers. Transform massive datasets into actionable, ethical intelligence.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                            <Button size="lg" className="w-full sm:w-auto">Apply for Fall 2026</Button>
                            <Button variant="ghost" className="text-white hover:text-brand-gold w-full sm:w-auto">Download Brochure</Button>
                        </div>
                    </div>

                    {/* Right: Overview Card */}
                    <div className="w-full lg:w-2/5 bg-white/10 backdrop-blur-sm border border-white/20 p-6 md:p-8 rounded-2xl">
                        <h3 className="text-xl md:text-2xl font-outfit font-bold text-white mb-5">Program Overview</h3>
                        <ul className="space-y-3 md:space-y-4">
                            {[
                                ['Duration', '2 Years (Full-time)'],
                                ['Format', 'On-Campus / Hybrid'],
                                ['Credits', '30 Credit Hours'],
                                ['Prerequisites', 'BS in CS, Stats, or Math'],
                            ].map(([label, value]) => (
                                <li key={label} className="flex justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
                                    <span className="text-gray-300 text-sm md:text-base">{label}</span>
                                    <span className="text-white font-medium text-sm md:text-base text-right pl-6">{value}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── Why GUTECH ── */}
            <section className="py-16 md:py-24 features-section bg-white px-4 md:px-6">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-outfit font-bold text-brand-navy mb-4 md:mb-6">Why Choose GUTECH for AI?</h2>
                        <p className="text-gray-600 text-base md:text-lg">
                            Our program goes beyond basic machine learning. We integrate core computer science infrastructure with advanced probabilistic modeling and AI ethics.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                            { icon: <Database size={28} />, title: "Big Data Architecture", desc: "Learn to build scalable data pipelines using Hadoop, Spark, and modern cloud infrastructure." },
                            { icon: <BrainCircuit size={28} />, title: "Deep Learning Labs", desc: "Access high-performance GPU clusters to train complex neural networks and LLMs." },
                            { icon: <Globe size={28} />, title: "AI For Social Good", desc: "Mandatory capstone projects focusing on deploying AI to solve crucial local and global challenges." }
                        ].map((feat, i) => (
                            <div key={i} className="feature-item p-6 md:p-8 rounded-2xl bg-brand-light border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-[box-shadow,transform] duration-300">
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center mb-4 md:mb-6">
                                    {feat.icon}
                                </div>
                                <h3 className="text-lg md:text-2xl font-outfit font-bold text-brand-navy mb-2 md:mb-3">{feat.title}</h3>
                                <p className="text-gray-600 text-sm md:text-base">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Curriculum ── */}
            <section className="py-16 md:py-24 bg-brand-light px-4 md:px-6 curriculum-section">
                <div className="max-w-[1280px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-4">
                        <div>
                            <h2 className="text-brand-gold font-bold tracking-widest uppercase text-xs md:text-sm mb-2 md:mb-3">Academics</h2>
                            <h3 className="text-3xl md:text-4xl lg:text-5xl font-outfit font-bold text-brand-navy">Core Curriculum</h3>
                        </div>
                        <Button variant="secondary">View Full Syllabus</Button>
                    </div>
                    <div className="curriculum-grid grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {[
                            "Machine Learning & Pattern Recognition",
                            "Natural Language Processing (NLP)",
                            "Deep Learning & Generative Models",
                            "Advanced Probabilistic Methods",
                            "Data Engineering and Cloud Architectures",
                            "Ethics and Policy in Applied AI"
                        ].map((course, i) => (
                            <div key={i} className="curriculum-card bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-3 md:gap-4 group interactive cursor-pointer">
                                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold font-outfit shrink-0 text-sm group-hover:bg-brand-gold transition-colors">
                                    0{i + 1}
                                </div>
                                <div>
                                    <h4 className="text-sm md:text-lg font-bold text-brand-navy group-hover:text-brand-gold transition-colors">{course}</h4>
                                    <p className="text-xs md:text-sm text-gray-500 mt-1">3 Credits • Core Requirement</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-16 md:py-24 bg-brand-navy text-white text-center px-4 md:px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-gold/5" />
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-outfit font-bold mb-4 md:mb-6">Ready to Lead in AI?</h2>
                    <p className="text-base md:text-xl text-gray-300 mb-8 md:mb-10">
                        Join the cohort of elite minds actively shaping the future of technology and society.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
                        <Button size="lg" className="w-full sm:w-auto">Start Your Application</Button>
                        <Button variant="ghost" className="text-white hover:text-brand-gold bg-white/5 border border-white/10 w-full sm:w-auto">Contact Admissions</Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
