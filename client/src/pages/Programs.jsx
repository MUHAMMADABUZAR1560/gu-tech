import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ProgramCard } from '../components/domain/ProgramCard';

const programs = [
    {
        id: 1,
        title: 'BS Computer Science',
        department: 'Computer Science',
        description: 'Prepare for industry from the outset, instilling entrepreneurship and innovation. The BSCS program combines strong theoretical skills with practical experience through the IIC.',
        category: 'Undergraduate',
        link: '/programs/cs',
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 2,
        title: 'BBA (Hons)',
        department: 'Management Sciences',
        description: 'Market-driven program with C-suite mentorship, tech & Python skills, and on-campus incubation. Develop leadership and financial acumen for the modern business world.',
        category: 'Undergraduate',
        link: '/programs/bba',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 3,
        title: 'MS Islamic Banking & Finance',
        department: 'Management Sciences',
        description: 'Backed by leading Shariah scholars and finance experts. Equip students with comprehensive knowledge of banking and finance integrated with Islamic teachings.',
        category: 'Postgraduate',
        isNew: true,
        link: '/programs/islamic-finance',
        image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop',
    },
];

const tabs = ['All', 'Undergraduate', 'Postgraduate'];

export function Programs() {
    const [activeTab, setActiveTab] = useState('All');

    const filteredPrograms = activeTab === 'All'
        ? programs
        : programs.filter(p => p.category === activeTab);

    useEffect(() => {
        // Animate cards on filter change
        gsap.fromTo('.program-grid-card',
            { opacity: 0, y: 30, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', clearProps: 'all' }
        );
    }, [activeTab]);

    return (
        <div className="w-full pt-20 bg-brand-light min-h-screen">
            {/* Header */}
            <section className="bg-brand-navy py-16 text-center px-6">
                <h1 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">Academic Programs</h1>
                <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                    Discover a diverse array of market-driven programs designed to equip you with the skills to lead in your chosen field.
                </p>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-[1280px] mx-auto px-6">

                    {/* Tabs */}
                    <div className="mb-12 border-b border-gray-200">
                        <ul className="flex flex-wrap -mb-px">
                            {tabs.map((tab) => (
                                <li key={tab} className="mr-8">
                                    <button
                                        onClick={() => setActiveTab(tab)}
                                        className={`inline-block pb-4 text-lg font-medium transition-colors interactive ${activeTab === tab
                                            ? 'text-brand-gold border-b-2 border-brand-gold'
                                            : 'text-gray-500 hover:text-brand-navy'
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPrograms.map((program) => (
                            <div key={program.id} className="program-grid-card">
                                <ProgramCard {...program} />
                            </div>
                        ))}
                    </div>

                    {filteredPrograms.length === 0 && (
                        <div className="text-center py-20 text-gray-500">
                            No programs found for this category.
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
