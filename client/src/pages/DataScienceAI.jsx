import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { BookOpen, CheckCircle, BrainCircuit, Database, Globe, Network } from 'lucide-react';

export function DataScienceAI() {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered curriculum items
            gsap.fromTo('.curriculum-card', 
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.curriculum-grid', start: 'top 80%' } }
            );

            // Feature list reveal
            gsap.fromTo('.feature-item', 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.features-section', start: 'top 85%' } }
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={heroRef} className="w-full bg-brand-light">
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-6 bg-brand-navy overflow-hidden">
                {/* Techy background pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#C5A059 1px, transparent 1px), linear-gradient(90deg, #C5A059 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-3/5 text-white">
                        <div className="inline-flex items-center gap-2 bg-brand-navy border border-brand-gold/50 text-brand-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                            <BrainCircuit size={16} /> Postgraduate Program
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-bold leading-tight mb-6">
                            Master of Science in <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Data Science & AI</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                            A rigorous, Stanford-inspired curriculum designed to cultivate the next generation of AI researchers and data engineers. Transform massive datasets into actionable, ethical intelligence.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <Button size="lg">Apply for Fall 2026</Button>
                            <Button variant="ghost" className="text-white hover:text-brand-gold">Download Brochure</Button>
                        </div>
                    </div>

                    <div className="lg:w-2/5 w-full glass p-8 rounded-2xl border-white/20">
                        <h3 className="text-2xl font-outfit font-bold text-white mb-6">Program Overview</h3>
                        <ul className="space-y-4">
                            <li className="flex justify-between border-b border-white/10 pb-3">
                                <span className="text-gray-300">Duration</span>
                                <span className="text-white font-medium pl-8 text-right">2 Years (Full-time)</span>
                            </li>
                            <li className="flex justify-between border-b border-white/10 pb-3">
                                <span className="text-gray-300">Format</span>
                                <span className="text-white font-medium pl-8 text-right">On-Campus / Hybrid</span>
                            </li>
                            <li className="flex justify-between border-b border-white/10 pb-3">
                                <span className="text-gray-300">Credits</span>
                                <span className="text-white font-medium pl-8 text-right">30 Credit Hours</span>
                            </li>
                            <li className="flex justify-between pt-1">
                                <span className="text-gray-300">Prerequisites</span>
                                <span className="text-white font-medium pl-8 text-right">BS in CS, Stats, or Math</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Why this program */}
            <section className="py-24 features-section bg-white">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-outfit font-bold text-brand-navy mb-6">Why Choose GUTECH for AI?</h2>
                        <p className="text-gray-600 text-lg">
                            Our program goes beyond basic machine learning. We integrate core computer science infrastructure with advanced probabilistic modeling and AI ethics.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: <Database size={32} />, title: "Big Data Architecture", desc: "Learn to build scalable data pipelines using Hadoop, Spark, and modern cloud infrastructure." },
                            { icon: <BrainCircuit size={32} />, title: "Deep Learning Labs", desc: "Access high-performance GPU clusters to train complex neural networks and LLMs." },
                            { icon: <Globe size={32} />, title: "AI For Social Good", desc: "Mandatory capstone projects focusing on deploying AI to solve crucial local and global challenges." }
                        ].map((feat, i) => (
                            <div key={i} className="feature-item p-8 rounded-2xl bg-brand-light border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-[box-shadow,transform] duration-300">
                                <div className="w-14 h-14 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center mb-6">
                                    {feat.icon}
                                </div>
                                <h3 className="text-2xl font-outfit font-bold text-brand-navy mb-3">{feat.title}</h3>
                                <p className="text-gray-600">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum */}
            <section className="py-24 bg-brand-light curriculum-section">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                        <div className="max-w-2xl">
                            <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Academics</h2>
                            <h3 className="text-4xl md:text-5xl font-outfit font-bold text-brand-navy">Core Curriculum</h3>
                        </div>
                        <Button variant="secondary" className="mt-6 md:mt-0">View Full Syllabus</Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            "Machine Learning & Pattern Recognition",
                            "Natural Language Processing (NLP)",
                            "Deep Learning & Generative Models",
                            "Advanced Probabilistic Methods",
                            "Data Engineering and Cloud Architectures",
                            "Ethics and Policy in Applied AI"
                        ].map((course, i) => (
                            <div key={i} className="curriculum-card bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4 group interactive cursor-pointer">
                                <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold font-outfit shrink-0 group-hover:bg-brand-gold transition-colors">
                                    0{i + 1}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-brand-navy group-hover:text-brand-gold transition-colors">{course}</h4>
                                    <p className="text-sm text-gray-500 mt-1">3 Credits • Core Requirement</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Admissions CTA */}
            <section className="py-24 bg-brand-navy text-white text-center px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-gold/5"></div>
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-6">Ready to Lead in AI?</h2>
                    <p className="text-xl text-gray-300 mb-10">
                        Join the cohort of elite minds actively shaping the future of technology and society.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button size="lg">Start Your Application</Button>
                        <Button variant="ghost" className="text-white hover:text-brand-gold bg-white/5 border border-white/10">Contact Admissions</Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
