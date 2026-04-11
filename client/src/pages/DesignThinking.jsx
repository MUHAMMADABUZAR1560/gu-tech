import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Download, LayoutTemplate, Lightbulb, PenTool, FolderSync, Target, Users, Search, PlayCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function DesignThinking() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Hero Animations
            gsap.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out', delay: 0.2 });
            gsap.from('.hero-title', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.4 });
            gsap.from('.hero-desc', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.6 });
            
            // Process Grid Animations
            gsap.from('.process-step', {
                y: 40,
                opacity: 0,
                stagger: 0.15,
                duration: 0.8,
                scrollTrigger: {
                    trigger: '.process-section',
                    start: 'top 75%',
                }
            });

            // Resource Cards
            gsap.from('.resource-card', {
                scale: 0.95,
                opacity: 0,
                stagger: 0.1,
                duration: 0.6,
                ease: 'back.out(1.2)',
                scrollTrigger: {
                    trigger: '.resources-grid',
                    start: 'top 80%',
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const resources = [
        { title: "Empathy Mapping Guide", type: "PDF Template", icon: <LayoutTemplate size={24} />, desc: "Understand user needs through guided empathy exercises." },
        { title: "Prototyping Kit", type: "Figma File", icon: <PenTool size={24} />, desc: "Component library for rapid interface prototyping." },
        { title: "Brainstorming Canvas", type: "Mural Template", icon: <Lightbulb size={24} />, desc: "Collaborative board setup for remote ideation sessions." },
        { title: "User Journey Map", type: "PDF Worksheet", icon: <FolderSync size={24} />, desc: "Document end-to-end user experiences to identify pain points." },
    ];

    const processes = [
        { title: 'Empathize', desc: 'Deeply understand the people you are designing for.', color: 'border-blue-200 bg-blue-50/50', icon: <Users className="text-blue-600 mb-4" size={32} /> },
        { title: 'Define', desc: 'Frame the right problem to solve based on insights.', color: 'border-brand-gold/30 bg-brand-gold/5', icon: <Target className="text-brand-gold mb-4" size={32} /> },
        { title: 'Ideate', desc: 'Generate a wide range of creative and radical solutions.', color: 'border-amber-200 bg-amber-50/50', icon: <Lightbulb className="text-amber-500 mb-4" size={32} /> },
        { title: 'Prototype', desc: 'Build low-fidelity models to quickly test your ideas.', color: 'border-purple-200 bg-purple-50/50', icon: <PenTool className="text-purple-600 mb-4" size={32} /> },
        { title: 'Test', desc: 'Gather feedback, refine, and iterate your prototypes.', color: 'border-emerald-200 bg-emerald-50/50', icon: <Search className="text-emerald-600 mb-4" size={32} /> },
    ];

    return (
        <div ref={containerRef} className="w-full bg-brand-light min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-6 bg-brand-navy overflow-hidden">
                {/* Background Graphics */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#C5A059 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
                <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-gold/20 rounded-full blur-[100px] transform translate-x-1/2"></div>
                
                <div className="max-w-[1280px] mx-auto relative z-10 text-center">
                    <div className="hero-badge inline-flex items-center gap-2 bg-brand-navy border border-brand-gold/50 text-brand-gold px-4 py-1.5 rounded-full text-sm font-medium mb-8">
                        <Lightbulb size={16} /> Innovation Center
                    </div>
                    <h1 className="hero-title text-5xl md:text-7xl font-outfit font-black text-white mb-6 leading-tight">
                        Design Thinking <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Hub</span>
                    </h1>
                    <p className="hero-desc text-gray-300 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed mb-10">
                        Stanford d.school inspired methodologies and tools for innovation and creative problem-solving. We train our engineers and business majors to prioritize human-centric design.
                    </p>
                    <div className="hero-desc flex flex-wrap justify-center gap-4">
                        <Button size="lg" className="shadow-lg shadow-brand-gold/20">Enroll in Bootcamp</Button>
                        <Button variant="ghost" className="text-white hover:text-brand-navy hover:bg-white border text-lg border-white/20">
                            <PlayCircle className="mr-2" /> Watch Masterclass
                        </Button>
                    </div>
                </div>
            </section>

            {/* The Process Section */}
            <section className="process-section py-24 px-6 bg-white relative">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Our Methodology</h2>
                        <h3 className="text-4xl md:text-5xl font-outfit font-bold text-brand-navy mb-6">The 5 Stages of Innovation</h3>
                        <p className="text-gray-600 text-lg">
                            Innovation isn't an accident. It's the result of rigorous, structured processes that prioritize human needs. Explore the core framework taught at GUTECH.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {processes.map((stage, i) => (
                            <div key={i} className={`process-step p-8 rounded-2xl border ${stage.color} relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300`}>
                                <div className="absolute -right-4 -top-4 text-7xl font-black text-black/[0.03] group-hover:text-black/[0.05] transition-colors pointer-events-none">
                                    0{i + 1}
                                </div>
                                {stage.icon}
                                <h4 className="text-2xl font-outfit font-bold text-brand-navy mb-3">{stage.title}</h4>
                                <p className="text-gray-600 leading-relaxed text-sm md:text-base">{stage.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Toolkits Section */}
            <section className="py-24 px-6 bg-brand-light">
                <div className="max-w-[1280px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Open Source</h2>
                            <h3 className="text-4xl md:text-5xl font-outfit font-bold text-brand-navy">Downloadable Toolkits</h3>
                        </div>
                        <p className="max-w-md text-gray-500 font-medium">
                            Free, high-quality resources to guide your projects from ambiguity to impactful, market-ready solutions.
                        </p>
                    </div>

                    <div className="resources-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {resources.map((res, i) => (
                            <div key={i} className="resource-card bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all group interactive flex flex-col h-full">
                                <div className="w-14 h-14 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    {res.icon}
                                </div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{res.type}</div>
                                <h4 className="text-xl font-outfit font-bold text-brand-navy mb-3 group-hover:text-brand-gold transition-colors">{res.title}</h4>
                                <p className="text-sm text-gray-500 mb-8 flex-grow leading-relaxed">{res.desc}</p>
                                <button className="flex items-center gap-2 font-bold text-brand-navy hover:text-brand-gold transition-colors w-fit pb-1 border-b-2 border-transparent hover:border-brand-gold">
                                    <Download size={18} /> Download Asset
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
