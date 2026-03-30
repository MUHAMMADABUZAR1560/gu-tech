import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Download, LayoutTemplate, Lightbulb, PenTool, FolderSync } from 'lucide-react';

export function DesignThinking() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from('.resource-card', {
                y: 30,
                opacity: 0,
                stagger: 0.1,
                duration: 0.5,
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

    return (
        <div ref={containerRef} className="w-full pt-20 bg-brand-light min-h-[90vh]">
            <section className="bg-brand-navy py-16 text-center px-6">
                <h1 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">Design Thinking Hub</h1>
                <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                    Stanford d.school inspired methodologies and tools for innovation and creative problem-solving.
                </p>
            </section>

            <section className="py-16">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-3xl font-outfit font-bold text-brand-navy mb-4">The Innovation Process</h2>
                            <p className="text-gray-600 mb-6">
                                Innovation isn't accidental. It's the result of rigorous, structured processes that prioritize human needs. Explore our toolkits to guide your projects from ambiguity to impactful solutions.
                            </p>
                            <div className="flex gap-4">
                                <Button>Start Bootcamp</Button>
                                <Button variant="secondary">View Case Studies</Button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {['Empathize', 'Define', 'Ideate', 'Prototype', 'Test'].map((stage, i) => (
                                <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-center font-bold text-brand-navy font-outfit">
                                    {i + 1}. {stage}
                                </div>
                            ))}
                        </div>
                    </div>

                    <h3 className="text-2xl font-outfit font-bold text-brand-navy mb-8 border-b pb-4">Downloadable Toolkits</h3>

                    <div className="resources-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {resources.map((res, i) => (
                            <div key={i} className="resource-card bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group interactive">
                                <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mb-4">
                                    {res.icon}
                                </div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{res.type}</div>
                                <h4 className="text-lg font-outfit font-bold text-brand-navy mb-2 group-hover:text-brand-gold">{res.title}</h4>
                                <p className="text-sm text-gray-500 mb-6">{res.desc}</p>
                                <button className="flex items-center gap-2 text-brand-navy font-medium text-sm hover:text-brand-gold transition-colors">
                                    <Download size={16} /> Download
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
