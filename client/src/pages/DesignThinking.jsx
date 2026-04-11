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
            gsap.fromTo('.hero-badge', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.2 });
            gsap.fromTo('.hero-title', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.4 });
            gsap.fromTo('.hero-desc',  { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.6 });

            gsap.fromTo('.process-step', 
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, scrollTrigger: { trigger: '.process-section', start: 'top 75%' } }
            );
            gsap.fromTo('.resource-card', 
                { scale: 0.95, opacity: 0 },
                { scale: 1, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.2)', scrollTrigger: { trigger: '.resources-grid', start: 'top 80%' } }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const resources = [
        { title: "Empathy Mapping Guide", type: "PDF Template",    icon: <LayoutTemplate size={22} />, desc: "Understand user needs through guided empathy exercises." },
        { title: "Prototyping Kit",       type: "Figma File",      icon: <PenTool size={22} />,        desc: "Component library for rapid interface prototyping." },
        { title: "Brainstorming Canvas",  type: "Mural Template",  icon: <Lightbulb size={22} />,      desc: "Collaborative board for remote ideation sessions." },
        { title: "User Journey Map",      type: "PDF Worksheet",   icon: <FolderSync size={22} />,     desc: "Document end-to-end user experiences to find pain points." },
    ];

    const processes = [
        { title: 'Empathize', desc: 'Deeply understand the people you are designing for.',           color: 'border-blue-200 bg-blue-50/50',    icon: <Users    className="text-blue-600 mb-3 md:mb-4"    size={28} /> },
        { title: 'Define',    desc: 'Frame the right problem to solve based on insights.',           color: 'border-brand-gold/30 bg-brand-gold/5', icon: <Target   className="text-brand-gold mb-3 md:mb-4"  size={28} /> },
        { title: 'Ideate',    desc: 'Generate a wide range of creative and radical solutions.',      color: 'border-amber-200 bg-amber-50/50',   icon: <Lightbulb className="text-amber-500 mb-3 md:mb-4"  size={28} /> },
        { title: 'Prototype', desc: 'Build low-fidelity models to quickly test your ideas.',         color: 'border-purple-200 bg-purple-50/50', icon: <PenTool  className="text-purple-600 mb-3 md:mb-4"  size={28} /> },
        { title: 'Test',      desc: 'Gather feedback, refine, and iterate your prototypes.',         color: 'border-emerald-200 bg-emerald-50/50', icon: <Search className="text-emerald-600 mb-3 md:mb-4" size={28} /> },
    ];

    return (
        <div ref={containerRef} className="w-full bg-brand-light min-h-screen">

            {/* ── Hero ── */}
            <section className="section-navy relative pt-28 md:pt-36 overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#C5A059 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
                <div className="absolute top-1/4 right-0 w-[350px] h-[350px] md:w-[500px] md:h-[500px] bg-brand-gold/20 rounded-full blur-[100px] translate-x-1/2" />

                <div className="max-w-[1280px] mx-auto relative z-10 text-center">
                    <div className="hero-badge inline-flex items-center gap-2 bg-brand-navy border border-brand-gold/50 text-brand-gold px-4 py-1.5 rounded-full text-xs md:text-sm font-medium mb-5 md:mb-8">
                        <Lightbulb size={14} /> Innovation Center
                    </div>
                    <h1 className="hero-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-outfit font-black text-white mb-4 md:mb-6 leading-tight">
                        Design Thinking{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Hub</span>
                    </h1>
                    <p className="hero-desc text-gray-300 max-w-3xl mx-auto text-base md:text-lg lg:text-xl leading-relaxed mb-8 md:mb-10">
                        Stanford d.school inspired methodologies and tools for innovation and creative problem-solving. We train our engineers and business majors to prioritize human-centric design.
                    </p>
                    <div className="hero-desc flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
                        <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-brand-gold/20">Enroll in Bootcamp</Button>
                        <Button variant="ghost" className="text-white border border-white/20 hover:bg-white hover:text-brand-navy w-full sm:w-auto flex items-center justify-center gap-2">
                            <PlayCircle size={18} /> Watch Masterclass
                        </Button>
                    </div>
                </div>
            </section>

            {/* ── Process ── */}
            <section className="section-white process-section">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-xs md:text-sm mb-2 md:mb-3">Our Methodology</h2>
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-outfit font-bold text-brand-navy mb-4 md:mb-6">The 5 Stages of Innovation</h3>
                        <p className="text-gray-600 text-base md:text-lg">
                            Innovation isn't an accident. It's the result of rigorous, structured processes that prioritize human needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                        {processes.map((stage, i) => (
                            <div key={i} className={`process-step p-5 md:p-8 rounded-2xl border ${stage.color} relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300`}>
                                <div className="absolute -right-3 -top-3 text-6xl md:text-7xl font-black text-black/[0.03] pointer-events-none">0{i + 1}</div>
                                {stage.icon}
                                <h4 className="text-base md:text-xl font-outfit font-bold text-brand-navy mb-2">{stage.title}</h4>
                                <p className="text-gray-600 leading-relaxed text-xs md:text-sm hidden sm:block">{stage.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Toolkits ── */}
            <section className="section-padding bg-brand-light border-t border-gray-100">
                <div className="max-w-[1280px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-4">
                        <div>
                            <h2 className="text-brand-gold font-bold tracking-widest uppercase text-xs md:text-sm mb-2 md:mb-3">Open Source</h2>
                            <h3 className="text-3xl md:text-4xl lg:text-5xl font-outfit font-bold text-brand-navy">Downloadable Toolkits</h3>
                        </div>
                        <p className="max-w-xs md:max-w-sm text-gray-500 font-medium text-sm md:text-base">
                            Free resources to guide your projects from ambiguity to market-ready solutions.
                        </p>
                    </div>

                    <div className="resources-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {resources.map((res, i) => (
                            <div key={i} className="resource-card bg-white p-5 md:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group interactive flex flex-col h-full">
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                                    {res.icon}
                                </div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 md:mb-2">{res.type}</div>
                                <h4 className="text-base md:text-xl font-outfit font-bold text-brand-navy mb-2 md:mb-3 group-hover:text-brand-gold transition-colors">{res.title}</h4>
                                <p className="text-xs md:text-sm text-gray-500 mb-6 flex-grow leading-relaxed">{res.desc}</p>
                                <button className="flex items-center gap-2 font-bold text-brand-navy hover:text-brand-gold transition-colors w-fit pb-1 border-b-2 border-transparent hover:border-brand-gold text-sm">
                                    <Download size={16} /> Download Asset
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
