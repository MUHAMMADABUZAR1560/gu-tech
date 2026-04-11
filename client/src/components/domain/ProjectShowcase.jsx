import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const projects = [
    {
        id: 1,
        title: 'Autonomous Drone Fleet for Disaster Response',
        category: 'AI & Robotics',
        student: 'Ali Khan',
        description: 'A multi-agent drone system utilizing computer vision to map disaster areas and deliver emergency payloads autonomously.',
        color: 'from-blue-600 to-indigo-900',
        image: 'https://static.wixstatic.com/media/a93df4_6be3a43554194068872f084a1a862a84~mv2.jpg'
    },
    {
        id: 2,
        title: 'Blockchain-based Academic Credentialing',
        category: 'Cybersecurity',
        student: 'Ayesha Ahmed',
        description: 'Decentralized ledger system for instant, tamper-proof verification of university degrees and certifications.',
        color: 'from-brand-gold to-orange-600',
        image: 'https://static.wixstatic.com/media/db6d86_59ce1a4649734e5a953158c89423cbaa~mv2.jpg'
    },
    {
        id: 3,
        title: 'Predictive Climate Modeling App',
        category: 'Data Science',
        student: 'Zainab Qureshi',
        description: 'Web application leveraging historical weather data and machine learning to predict localized agricultural climate impacts.',
        color: 'from-emerald-600 to-teal-900',
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg'
    },
    {
        id: 4,
        title: 'Neuro-Inclusive E-Learning Platform',
        category: 'UX/UI Design',
        student: 'Omar Tariq',
        description: 'Accessible learning management system designed with cognitive accessibility principles and adaptive interfaces.',
        color: 'from-purple-600 to-pink-800',
        image: 'https://static.wixstatic.com/media/23be4b_3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg'
    }
];

const categories = ['All', 'AI & Robotics', 'Cybersecurity', 'Data Science', 'UX/UI Design'];

export function ProjectShowcase() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState('All');
    const [hoveredProject, setHoveredProject] = useState(null);
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    useEffect(() => {
        // Reveal animation on scroll
        const ctx = gsap.context(() => {
            gsap.fromTo(cardsRef.current, 
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 80%',
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, [activeCategory]); // Re-trigger when category changes

    return (
        <section ref={containerRef} className="section-navy relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="max-w-[1280px] mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-sm font-inter text-brand-gold font-bold tracking-widest uppercase mb-3">Innovation Hub</h2>
                        <h3 className="text-4xl md:text-5xl font-outfit font-bold">Student Research & Projects</h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all interactive ${activeCategory === cat
                                        ? 'bg-brand-gold text-white'
                                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            ref={el => cardsRef.current[index] = el}
                            className={`relative h-[250px] sm:h-[400px] rounded-2xl p-6 sm:p-8 flex flex-col justify-end overflow-hidden group interactive will-change-transform transform-gpu`}
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                        >
                            {/* Background Image / Gradient */}
                            <div 
                                className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110`}
                                style={{ backgroundImage: `url(${project.image})` }}
                            />
                            {/* Red Tint Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 to-transparent group-hover:opacity-70 transition-opacity duration-500"></div>

                            {/* Base Darkening (Lowered for visibility) */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>

                            {/* Content */}
                            <div className="relative z-10 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                <div className="bg-red-600/20 backdrop-blur-sm w-fit px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4 border border-white/20">
                                    {project.category}
                                </div>

                                <h4 className="text-xl sm:text-3xl font-outfit font-bold mb-1 sm:mb-2 line-clamp-1">
                                    {project.title}
                                </h4>

                                <p className="text-gray-200 text-xs sm:text-sm mb-4 sm:mb-6 max-w-md line-clamp-1 sm:line-clamp-2">
                                    {project.description}
                                </p>

                                <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    <div className="text-sm font-medium border-l-2 border-brand-gold pl-3">
                                        By {project.student}
                                    </div>
                                    <button className="w-10 h-10 rounded-full bg-white text-brand-navy flex items-center justify-center hover:bg-brand-gold hover:text-white transition-colors">
                                        <ExternalLink size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <button 
                        onClick={() => navigate('/projects')}
                        className="inline-flex items-center gap-2 text-brand-gold hover:text-white font-medium transition-colors group interactive"
                    >
                        View All Projects
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </section>
    );
}
