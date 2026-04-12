import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, BookOpen, ExternalLink, User, Search, Filter, ChevronDown, FileText, GraduationCap } from 'lucide-react';
import { FACULTY_DATA } from '../data/facultyData';

gsap.registerPlugin(ScrollTrigger);

export function FacultyPublications() {
    const { slug } = useParams();
    const ref = useRef(null);
    const member = FACULTY_DATA[slug];
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOrder, setSortOrder] = useState('default'); // 'default', 'az', 'za'
    const [showSortMenu, setShowSortMenu] = useState(false);

    useEffect(() => {
        if (!member) return;
        const ctx = gsap.context(() => {
            gsap.fromTo('.pub-anim',
                { y: 25, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: 'power3.out' }
            );
        }, ref);
        return () => ctx.revert();
    }, [slug, member]);

    // Close sort menu on outside click
    useEffect(() => {
        const handler = () => setShowSortMenu(false);
        if (showSortMenu) document.addEventListener('click', handler);
        return () => document.removeEventListener('click', handler);
    }, [showSortMenu]);

    if (!member || !member.publications || member.publications.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-brand-light text-center px-6 pt-20">
                <div className="text-9xl font-outfit font-black text-brand-gold/20 mb-4">404</div>
                <h1 className="text-3xl font-outfit font-bold text-brand-navy mb-3">Publications Not Found</h1>
                <p className="text-gray-500 mb-8">No publications available for this faculty member.</p>
                <Link to="/faculty" className="inline-flex items-center gap-2 bg-brand-gold text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#7a1518] transition-colors">
                    ← Back to Faculty
                </Link>
            </div>
        );
    }

    // Filter publications by search query
    const filteredPubs = member.publications.filter(pub => {
        const text = pub.text || pub;
        return text.toLowerCase().includes(searchQuery.toLowerCase());
    });

    // Sort publications
    const sortedPubs = [...filteredPubs].sort((a, b) => {
        if (sortOrder === 'az') return (a.text || a).localeCompare(b.text || b);
        if (sortOrder === 'za') return (b.text || b).localeCompare(a.text || a);
        return 0; // default order
    });

    const totalCount = member.publications.length;

    return (
        <div ref={ref} className="w-full bg-brand-light min-h-screen">
            {/* Hero Banner */}
            <section className="relative bg-brand-navy overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy/95 to-brand-gold/20 z-10" />
                {/* Dot pattern */}
                <div className="absolute inset-0 z-[5] opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
                {/* Decorative circles */}
                <div className="absolute top-10 right-10 w-72 h-72 bg-brand-gold/[0.06] rounded-full blur-3xl z-[6]" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-gold/[0.04] rounded-full blur-2xl z-[6]" />

                <div className="relative z-20 max-w-[1340px] mx-auto px-6 md:px-10 py-12 md:py-20">
                    {/* Breadcrumbs */}
                    <div className="pub-anim flex items-center gap-2 text-white/40 text-sm mb-8">
                        <Link to="/faculty" className="hover:text-white transition-colors">Faculty</Link>
                        <span>/</span>
                        <Link to={`/faculty/${slug}`} className="hover:text-white transition-colors">{member.name}</Link>
                        <span>/</span>
                        <span className="text-white/80">Publications</span>
                    </div>

                    <div className="flex flex-col md:flex-row items-start gap-6 md:gap-10">
                        {/* Photo */}
                        <div className="pub-anim w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden border-3 border-white/20 shadow-2xl shrink-0 bg-gray-200">
                            {member.image ? (
                                <img src={member.image} alt={member.name} referrerPolicy="no-referrer" className="w-full h-full object-contain bg-gray-50" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-brand-navy/50">
                                    <User size={48} className="text-white/30" />
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                            <div className="pub-anim flex items-center gap-3 mb-3">
                                <span className="inline-block bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded">
                                    {member.department}
                                </span>
                                <span className="text-white/40 text-sm">{member.title}</span>
                            </div>
                            <h1 className="pub-anim text-white text-2xl md:text-4xl font-outfit font-black mb-2">{member.name}</h1>
                            <p className="pub-anim text-white/60 text-base md:text-lg mb-4">Selected Publications & Research</p>

                            {/* Stats */}
                            <div className="pub-anim flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
                                    <FileText size={16} className="text-brand-gold" />
                                    <span className="text-white font-bold text-lg">{totalCount}</span>
                                    <span className="text-white/60 text-sm">Publications</span>
                                </div>
                                {member.publications.some(p => p.impact) && (
                                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
                                        <BookOpen size={16} className="text-brand-gold" />
                                        <span className="text-white/60 text-sm">JCR Indexed Journals</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Toolbar */}
            <section className="sticky top-16 md:top-20 z-30 bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10 py-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    {/* Search */}
                    <div className="relative flex-1 max-w-lg">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search publications..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold/30 focus:border-brand-gold transition-all"
                        />
                    </div>

                    {/* Sort + Count */}
                    <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-sm whitespace-nowrap">
                            {sortedPubs.length} of {totalCount} results
                        </span>
                        <div className="relative">
                            <button
                                onClick={(e) => { e.stopPropagation(); setShowSortMenu(!showSortMenu); }}
                                className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl hover:border-brand-gold/30 transition-colors"
                            >
                                <Filter size={14} />
                                Sort
                                <ChevronDown size={14} className={`transition-transform ${showSortMenu ? 'rotate-180' : ''}`} />
                            </button>
                            {showSortMenu && (
                                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-50 min-w-[150px]">
                                    {[
                                        { value: 'default', label: 'Default Order' },
                                        { value: 'az', label: 'A → Z' },
                                        { value: 'za', label: 'Z → A' },
                                    ].map(opt => (
                                        <button
                                            key={opt.value}
                                            onClick={() => { setSortOrder(opt.value); setShowSortMenu(false); }}
                                            className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${sortOrder === opt.value ? 'bg-brand-gold/10 text-brand-gold font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Publications List */}
            <section className="py-10 md:py-16 px-6">
                <div className="max-w-[1340px] mx-auto">
                    <div className="grid grid-cols-1 gap-4">
                        {sortedPubs.length === 0 ? (
                            <div className="text-center py-16">
                                <Search size={48} className="mx-auto text-gray-300 mb-4" />
                                <h3 className="text-xl font-outfit font-bold text-gray-400">No publications match your search</h3>
                                <p className="text-gray-400 text-sm mt-2">Try adjusting your search terms</p>
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="mt-4 text-brand-gold text-sm font-bold hover:text-[#7a1518] transition-colors"
                                >
                                    Clear search
                                </button>
                            </div>
                        ) : (
                            sortedPubs.map((pub, i) => {
                                const pubText = pub.text || pub;
                                const originalIndex = member.publications.findIndex(p => (p.text || p) === pubText);

                                return (
                                    <div
                                        key={i}
                                        className="pub-anim group relative bg-white rounded-2xl p-5 md:p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-brand-gold/20 transition-all duration-300"
                                    >
                                        {/* Number badge */}
                                        <div className="absolute -left-0 top-5 md:top-6">
                                            <div className="w-1 h-8 bg-brand-gold rounded-r-full group-hover:h-12 transition-all duration-300" />
                                        </div>

                                        <div className="flex items-start gap-4 pl-3">
                                            {/* Index */}
                                            <div className="w-10 h-10 rounded-xl bg-brand-navy/5 text-brand-navy font-outfit font-bold text-sm flex items-center justify-center shrink-0 group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300">
                                                {originalIndex + 1}
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                    {searchQuery ? (
                                                        // Highlight matched text
                                                        pubText.split(new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')).map((part, j) =>
                                                            part.toLowerCase() === searchQuery.toLowerCase()
                                                                ? <mark key={j} className="bg-brand-gold/20 text-brand-navy font-semibold px-0.5 rounded">{part}</mark>
                                                                : part
                                                        )
                                                    ) : pubText}
                                                </p>

                                                {/* Metadata row */}
                                                <div className="flex flex-wrap items-center gap-3 mt-3">
                                                    {pub.impact && (
                                                        <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-lg border border-green-100">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                                            Impact Factor: {pub.impact}
                                                        </span>
                                                    )}
                                                    {pub.link && (
                                                        <a
                                                            href={pub.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 text-brand-gold text-xs font-semibold hover:text-[#7a1518] transition-colors"
                                                        >
                                                            <ExternalLink size={12} />
                                                            View on Google Scholar
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Bottom navigation */}
                    <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-gray-200">
                        <Link
                            to={`/faculty/${slug}`}
                            className="inline-flex items-center gap-2 text-gray-600 hover:text-brand-navy text-sm font-medium transition-colors group"
                        >
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            Back to {member.name.split(' ')[0]}'s Profile
                        </Link>
                        <Link
                            to="/faculty"
                            className="inline-flex items-center gap-2 bg-brand-navy text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-brand-gold transition-colors"
                        >
                            <GraduationCap size={16} />
                            View All Faculty
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
