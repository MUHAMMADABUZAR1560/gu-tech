import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, MapPin, Clock, ChevronRight, Search, Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const TYPE_COLORS = {
    'Full-time': 'bg-green-100 text-green-700',
    'Part-time': 'bg-blue-100 text-blue-700',
    'Contract': 'bg-orange-100 text-orange-700',
    'Visiting': 'bg-purple-100 text-purple-700',
};

export function Careers() {
    const ref = useRef(null);
    const [vacancies, setVacancies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        const fetchVacancies = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/vacancies');
                const data = await res.json();
                if (data.success) setVacancies(data.data);
            } catch (err) {
                console.error('Error fetching vacancies:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchVacancies();
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.career-hero-text > *',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out' }
            );
            gsap.fromTo('.job-card',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.jobs-grid', start: 'top 80%' } }
            );
        }, ref);
        return () => ctx.revert();
    }, [loading]);

    const departments = ['All', ...new Set(vacancies.map(v => v.department))];
    const filtered = vacancies.filter(v => {
        const matchFilter = filter === 'All' || v.department === filter;
        const matchSearch = !search || v.title.toLowerCase().includes(search.toLowerCase()) || v.department.toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });

    return (
        <div ref={ref} className="w-full bg-brand-light">
            {/* Hero */}
            <section className="bg-brand-navy py-28 text-center px-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#C9A84C 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-navy to-transparent" />
                <div className="relative z-10 career-hero-text">
                    <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-5" />
                    <h1 className="text-5xl md:text-6xl font-outfit font-black text-white mb-5">Join Our Team</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
                        Build a rewarding career at GUTECH — shaping the next generation of leaders and innovators.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6 text-white/60 text-sm">
                        <span className="flex items-center gap-1.5"><Users size={16} /> Collaborative Culture</span>
                        <span className="flex items-center gap-1.5"><BookOpen size={16} /> Academic Freedom</span>
                        <span className="flex items-center gap-1.5"><MapPin size={16} /> Karachi, Pakistan</span>
                    </div>
                </div>
            </section>

            {/* Filters + Search */}
            <section className="py-10 bg-white border-b border-gray-100 sticky top-20 z-30 shadow-sm">
                <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0">
                        {departments.map(dep => (
                            <button
                                key={dep}
                                onClick={() => setFilter(dep)}
                                className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap transition-all ${
                                    filter === dep 
                                    ? 'bg-brand-gold text-white' 
                                    : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-gold'
                                }`}
                            >
                                {dep}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search positions..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-brand-gold transition-colors"
                        />
                    </div>
                </div>
            </section>

            {/* Jobs Grid */}
            <section className="py-20 px-6 jobs-grid">
                <div className="max-w-[1280px] mx-auto">
                    {loading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1,2,3].map(i => (
                                <div key={i} className="animate-pulse bg-white rounded-2xl h-48 border border-gray-100" />
                            ))}
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="text-center py-24">
                            <Briefcase size={48} className="text-gray-200 mx-auto mb-4" />
                            <h3 className="text-xl font-outfit font-bold text-gray-400 mb-2">No Positions Found</h3>
                            <p className="text-gray-400 text-sm">Check back soon or send your CV to <a href="mailto:careers@gutech.edu.pk" className="text-brand-gold font-bold hover:underline">careers@gutech.edu.pk</a></p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.map((v) => (
                                <div
                                    key={v._id}
                                    onClick={() => setSelected(v)}
                                    className="job-card bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-12 h-12 bg-brand-gold/10 rounded-xl flex items-center justify-center">
                                            <Briefcase size={22} className="text-brand-gold" />
                                        </div>
                                        <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full tracking-wide ${TYPE_COLORS[v.type] || 'bg-gray-100 text-gray-600'}`}>
                                            {v.type}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-outfit font-bold text-brand-navy group-hover:text-brand-gold transition-colors mb-1">{v.title}</h3>
                                    <p className="text-sm text-brand-gold font-semibold mb-3">{v.department}</p>
                                    <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-4">
                                        <span className="flex items-center gap-1"><MapPin size={12} /> {v.location}</span>
                                        {v.deadline && <span className="flex items-center gap-1"><Clock size={12} /> Deadline: {v.deadline}</span>}
                                    </div>
                                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">{v.description}</p>
                                    <span className="inline-flex items-center gap-1 text-brand-navy font-bold text-sm group-hover:text-brand-gold transition-colors">
                                        View Details <ChevronRight size={16} />
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Job Detail Modal */}
            {selected && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6" onClick={() => setSelected(null)}>
                    <div className="bg-white rounded-3xl max-w-2xl w-full p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setSelected(null)} className="absolute top-6 right-6 text-gray-300 hover:text-gray-600 text-2xl font-bold">×</button>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-brand-gold/10 rounded-2xl flex items-center justify-center">
                                <Briefcase size={28} className="text-brand-gold" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-outfit font-black text-brand-navy">{selected.title}</h2>
                                <p className="text-brand-gold font-semibold">{selected.department}</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3 mb-6">
                            <span className={`text-[10px] font-black uppercase px-3 py-1.5 rounded-full ${TYPE_COLORS[selected.type] || 'bg-gray-100 text-gray-600'}`}>{selected.type}</span>
                            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full flex items-center gap-1"><MapPin size={12}/>{selected.location}</span>
                            {selected.deadline && <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full flex items-center gap-1"><Clock size={12}/>Deadline: {selected.deadline}</span>}
                        </div>
                        <div className="mb-6">
                            <h4 className="font-bold text-brand-navy mb-2">Description</h4>
                            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{selected.description}</p>
                        </div>
                        {selected.requirements && (
                            <div className="mb-8">
                                <h4 className="font-bold text-brand-navy mb-2">Requirements</h4>
                                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{selected.requirements}</p>
                            </div>
                        )}
                        <a
                            href={`mailto:careers@gutech.edu.pk?subject=Application for ${selected.title}`}
                            className="w-full bg-brand-navy text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-brand-gold transition-colors text-center block"
                        >
                            Apply via Email
                        </a>
                        <p className="text-xs text-gray-400 text-center mt-3">Send your CV & cover letter to careers@gutech.edu.pk</p>
                    </div>
                </div>
            )}

            {/* CTA */}
            <section className="py-20 bg-brand-navy text-white text-center px-6">
                <h2 className="text-3xl font-outfit font-black mb-3">Don't See Your Role?</h2>
                <p className="text-gray-300 mb-8 max-w-lg mx-auto">Send your CV to our HR team and we'll keep it on file for future opportunities.</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <a href="mailto:careers@gutech.edu.pk" className="bg-brand-gold text-brand-navy px-8 py-3 rounded-xl font-black hover:bg-white transition-colors">
                        Send Your CV
                    </a>
                    <Link to="/contact" className="border border-white/30 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors">
                        Contact HR
                    </Link>
                </div>
            </section>
        </div>
    );
}
