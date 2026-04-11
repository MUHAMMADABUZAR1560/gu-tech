import React, { useState, useEffect } from 'react';
import { ArrowLeft, ExternalLink, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const allProjects = [
    {
        id: 1,
        title: 'Autonomous Drone Fleet for Disaster Response',
        category: 'AI & Robotics',
        student: 'Ali Khan',
        description: 'A multi-agent drone system utilizing computer vision to map disaster areas and deliver emergency payloads autonomously.',
        color: 'from-blue-600 to-indigo-900',
        image: 'https://static.wixstatic.com/media/a93df4_6be3a43554194068872f084a1a862a84~mv2.jpg',
        tech: ['ROS', 'OpenCV', 'PyTorch']
    },
    {
        id: 2,
        title: 'Blockchain-based Academic Credentialing',
        category: 'Cybersecurity',
        student: 'Ayesha Ahmed',
        description: 'Decentralized ledger system for instant, tamper-proof verification of university degrees and certifications.',
        color: 'from-brand-gold to-orange-600',
        image: 'https://static.wixstatic.com/media/db6d86_59ce1a4649734e5a953158c89423cbaa~mv2.jpg',
        tech: ['Ethereum', 'Solidity', 'Web3.js']
    },
    {
        id: 3,
        title: 'Predictive Climate Modeling App',
        category: 'Data Science',
        student: 'Zainab Qureshi',
        description: 'Web application leveraging historical weather data and machine learning to predict localized agricultural climate impacts.',
        color: 'from-emerald-600 to-teal-900',
        image: 'https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg',
        tech: ['Scikit-learn', 'Pandas', 'Flask']
    },
    {
        id: 4,
        title: 'Neuro-Inclusive E-Learning Platform',
        category: 'UX/UI Design',
        student: 'Omar Tariq',
        description: 'Accessible learning management system designed with cognitive accessibility principles and adaptive interfaces.',
        color: 'from-purple-600 to-pink-800',
        image: 'https://static.wixstatic.com/media/23be4b_3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg',
        tech: ['React', 'Figma', 'A11y']
    },
    {
        id: 5,
        title: 'Smart Energy Grid Management',
        category: 'IoT',
        student: 'Hamza Rizvi',
        description: 'AI-driven IoT system for optimizing energy distribution in urban microgrids using real-time demand forecasting.',
        color: 'from-cyan-600 to-blue-900',
        image: 'https://static.wixstatic.com/media/f73d22_eccfdf2a31fa40aa9c4fd747b624fdab~mv2.png',
        tech: ['Raspberry Pi', 'MQTT', 'TensorFlow']
    },
    {
        id: 6,
        title: 'FinTech Islamic Compliance Engine',
        category: 'Software Engineering',
        student: 'Sara Mansoor',
        description: 'Automated screening tool for financial portfolios to ensure Shariah compliance using NLP on corporate reports.',
        color: 'from-brand-gold to-[#7a1518]',
        image: 'https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png',
        tech: ['Python', 'BERT', 'FastAPI']
    }
];

const categories = ['All', 'AI & Robotics', 'Cybersecurity', 'Data Science', 'UX/UI Design', 'IoT', 'Software Engineering'];

export function Projects() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProjects = allProjects.filter(p => {
        const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    useEffect(() => {
        gsap.fromTo('.project-card', 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out', clearProps: 'all' }
        );
    }, [activeCategory, searchQuery]);

    return (
        <div className="min-h-screen bg-brand-light pb-20">
            {/* Header */}
            <header className="bg-brand-navy pt-32 pb-16 px-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="max-w-[1280px] mx-auto relative z-10">
                    <Link to="/" className="inline-flex items-center gap-2 text-brand-gold hover:text-white transition-colors mb-8 group">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-outfit font-black text-white mb-4">Innovation Archive</h1>
                    <p className="text-xl text-gray-300 max-w-2xl">Exploring the frontier of technology and leadership through student-led research and industrial projects.</p>
                </div>
            </header>

            {/* Controls */}
            <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4">
                <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input 
                            type="text"
                            placeholder="Search projects..."
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold outline-none transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap transition-all ${
                                    activeCategory === cat 
                                    ? 'bg-brand-gold text-white' 
                                    : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-gold'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <main className="max-w-[1280px] mx-auto px-6 mt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project) => (
                        <div key={project.id} className="project-card group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
                            <div className="relative h-64 overflow-hidden">
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t from-red-950/60 via-red-900/20 to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-500`}></div>
                                <div className="absolute bottom-4 left-4">
                                    <span className="bg-red-700/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                                        {project.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-xl md:text-2xl font-outfit font-bold text-brand-navy mb-3 line-clamp-2">{project.title}</h3>
                                <p className="text-gray-500 text-sm mb-6 line-clamp-3">
                                    {project.description}
                                </p>
                                
                                <div className="mt-auto">
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tech.map(t => (
                                            <span key={t} className="text-[10px] font-mono bg-gray-100 text-gray-600 px-2 py-1 rounded">#{t}</span>
                                        ))}
                                    </div>
                                    <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                                        <div className="text-xs">
                                            <span className="text-gray-400 block mb-0.5">Researcher</span>
                                            <span className="font-bold text-brand-navy">{project.student}</span>
                                        </div>
                                        <button className="w-10 h-10 rounded-full bg-brand-light text-brand-navy flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all">
                                            <ExternalLink size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-32">
                        <div className="text-brand-gold/20 font-black text-8xl mb-4">No Data</div>
                        <h4 className="text-2xl font-outfit font-bold text-brand-navy mb-2">No projects found</h4>
                        <p className="text-gray-500">Try adjusting your filters or search query.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
