import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, GraduationCap, Mail, ExternalLink, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const STATIC_FACULTY = [
    { name: 'Mufti Ehsan Waquar', title: 'Vice Chancellor', department: 'Leadership', specialization: 'MBA Banking & Finance, IoBM; MA Economics, University of Karachi', link: 'https://www.gutech.edu.pk/mufti-ehsan-waquar' },
    { name: 'Dr. Zeeshan Ahmed', title: 'Pro Chancellor', department: 'Leadership', specialization: 'PhD, Mississippi State University, USA; MBA, IBA, Pakistan; CPA', link: 'https://www.gutech.edu.pk/dr-zeeshan-ahmed' },
    { name: 'Dr. Sajid Bashir', title: 'Dean, Management & Informatics', department: 'Management', specialization: 'PhD, MAJU; MS, MAJU; MBA, IIUI, Pakistan', link: '' },
    { name: 'Dr. Jawaid Abdul Ghani', title: 'Professor', department: 'Computer Science', specialization: 'PhD, University of Pennsylvania, USA; BS, MIT, USA', link: '' },
    { name: 'Dr. Rauf Ahmed S. Malick', title: 'Professor / Chairman Computer Science', department: 'Computer Science', specialization: 'PhD, KU; M. Phil, KU; BS, SSUET, Pakistan', link: '' },
    { name: 'Dr. Arif Iqbal Rana', title: 'Professor', department: 'Business', specialization: 'PhD, Rensselaer Polytechnic Institute, USA; MSc, Purdue, USA', link: '' },
    { name: 'Dr. Samra Javed', title: 'Associate Professor & Director ORIC', department: 'Research', specialization: 'PhD, IoBM; MPhil, SZABIST, Pakistan', link: '' },
    { name: 'Dr. Basharat Javed', title: 'Director GELC & Associate Professor', department: 'Management', specialization: 'PhD, CUST; MS, MAJU, Pakistan', link: '' },
    { name: 'Dr. Khubaib Ahmed', title: 'Associate Professor', department: 'Computer Science', specialization: 'PhD, DHA Suffa University; M.Phil, SZABIST', link: '' },
];

export function OurFaculty() {
    const ref = useRef(null);
    const [faculty, setFaculty] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFaculty = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/faculty');
                const data = await res.json();
                if (data.success && data.data.length > 0) {
                    setFaculty(data.data);
                } else {
                    // Fall back to static data if DB is empty
                    setFaculty(STATIC_FACULTY);
                }
            } catch (err) {
                setFaculty(STATIC_FACULTY);
            } finally {
                setLoading(false);
            }
        };
        fetchFaculty();
    }, []);

    useEffect(() => {
        if (loading) return;
        const ctx = gsap.context(() => {
            gsap.fromTo('.faculty-card',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.faculty-grid', start: 'top 80%' } }
            );
        }, ref);
        return () => ctx.revert();
    }, [loading]);

    const displayFaculty = faculty;

    return (
        <div ref={ref} className="w-full bg-brand-light">
            {/* Header */}
            <section className="bg-brand-navy py-24 text-center px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/90 to-transparent z-10" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20" />
                <div className="relative z-20 max-w-4xl mx-auto">
                    <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-4" />
                    <h1 className="text-5xl md:text-6xl font-outfit font-black text-white mb-6">Our Faculty</h1>
                    <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
                        A distinguished faculty drawn from the world's leading academic institutions, bringing unparalleled expertise to guide students towards excellence.
                    </p>
                </div>
            </section>

            {/* Faculty Grid */}
            <section className="py-24 faculty-grid px-6">
                <div className="max-w-[1340px] mx-auto">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1,2,3,4,5,6].map(i => (
                                <div key={i} className="animate-pulse bg-white rounded-2xl h-64 border border-gray-100" />
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {displayFaculty.map((member, i) => (
                                <div key={member._id || i} className="faculty-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-[box-shadow,transform] duration-300 border border-gray-100 group relative">
                                    <div className="h-48 bg-brand-navy relative flex items-center justify-center overflow-hidden">
                                        {member.image ? (
                                            <img src={member.image} alt={member.name} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <User size={80} className="text-white/20 group-hover:scale-110 transition-transform duration-500" />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent z-10" />
                                        <div className="absolute bottom-4 left-4 z-20">
                                            <div className="bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded inline-block">
                                                {member.department || 'Faculty'}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-7">
                                        <h3 className="text-xl font-outfit font-bold text-brand-navy mb-1 group-hover:text-brand-gold transition-colors">{member.name}</h3>
                                        <p className="text-brand-gold font-semibold text-sm mb-4">{member.title}</p>
                                        <div className="space-y-3 pt-4 border-t border-gray-100">
                                            <div className="flex items-start gap-3">
                                                <GraduationCap size={16} className="text-gray-400 shrink-0 mt-0.5" />
                                                <p className="text-gray-600 text-sm leading-relaxed">{member.specialization}</p>
                                            </div>
                                            {member.email && (
                                                <div className="flex items-center gap-3">
                                                    <Mail size={14} className="text-gray-400 shrink-0" />
                                                    <a href={`mailto:${member.email}`} className="text-gray-500 text-xs hover:text-brand-gold transition-colors">{member.email}</a>
                                                </div>
                                            )}
                                            {(member.link || member.bio) && (
                                                <div className="flex items-center gap-3 pt-1">
                                                    {member.link && (
                                                        <a href={member.link} target="_blank" rel="noreferrer" className="text-brand-navy text-sm font-bold flex items-center gap-1 hover:text-brand-gold transition-colors">
                                                            View Profile <ExternalLink size={13} />
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 left-0 h-0.5 bg-brand-gold w-0 group-hover:w-full transition-all duration-500" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Join Us CTA */}
            <section className="py-20 bg-white border-t border-gray-100 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-outfit font-black text-brand-navy mb-4">Want to Join Our Distinguished Team?</h2>
                    <p className="text-gray-600 mb-8 max-w-xl mx-auto">We are always looking for exceptional scholars and industry practitioners.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="mailto:careers@gutech.edu.pk" className="bg-brand-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition-colors">
                            Apply for Faculty
                        </a>
                        <Link to="/careers" className="border border-brand-navy text-brand-navy px-8 py-3 rounded-xl font-bold hover:bg-brand-navy hover:text-white transition-colors">
                            View All Vacancies
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
