import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, GraduationCap, Briefcase, BookOpen, ExternalLink, User, FileText, ChevronRight } from 'lucide-react';
import { FACULTY_DATA } from '../data/facultyData';

gsap.registerPlugin(ScrollTrigger);

export function FacultyProfile() {
    const { slug } = useParams();
    const ref = useRef(null);
    const member = FACULTY_DATA[slug];

    useEffect(() => {
        if (!member) return;
        const ctx = gsap.context(() => {
            gsap.fromTo('.profile-anim',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power3.out' }
            );
        }, ref);
        return () => ctx.revert();
    }, [slug, member]);

    if (!member) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-brand-light text-center px-6 pt-20">
                <div className="text-9xl font-outfit font-black text-brand-gold/20 mb-4">404</div>
                <h1 className="text-3xl font-outfit font-bold text-brand-navy mb-3">Faculty Member Not Found</h1>
                <p className="text-gray-500 mb-8">The profile you're looking for doesn't exist.</p>
                <Link to="/faculty" className="inline-flex items-center gap-2 bg-brand-gold text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#7a1518] transition-colors">
                    ← Back to Faculty
                </Link>
            </div>
        );
    }

    const hasPublications = member.publications && member.publications.length > 0;
    // Show up to 5 publications as preview
    const previewPubs = hasPublications ? member.publications.slice(0, 5) : [];

    return (
        <div ref={ref} className="w-full bg-brand-light">
            {/* Hero Banner */}
            <section className="relative bg-brand-navy overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy/95 to-brand-gold/20 z-10" />
                {/* Decorative pattern */}
                <div className="absolute inset-0 z-[5] opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

                <div className="relative z-20 max-w-[1340px] mx-auto px-6 md:px-10 py-16 md:py-24">
                    <Link to="/faculty" className="profile-anim inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium mb-8 transition-colors group">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Faculty
                    </Link>

                    <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
                        {/* Photo */}
                        <div className="profile-anim w-40 h-40 md:w-52 md:h-52 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl shrink-0 bg-gray-200 relative group">
                            {member.image ? (
                                <img src={member.image} alt={member.name} referrerPolicy="no-referrer" className="w-full h-full object-contain bg-gray-50 transition-transform duration-700 group-hover:scale-105" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-brand-navy/50">
                                    <User size={64} className="text-white/30" />
                                </div>
                            )}
                            {/* Subtle glow */}
                            <div className="absolute -inset-1 bg-brand-gold/20 rounded-2xl blur-xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                            <div className="profile-anim">
                                <span className="inline-block bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded mb-4">
                                    {member.department}
                                </span>
                            </div>
                            <h1 className="profile-anim text-white text-3xl md:text-5xl font-outfit font-black mb-2">{member.name}</h1>
                            <p className="profile-anim text-brand-gold text-lg md:text-xl font-bold mb-6">{member.title}</p>

                            <div className="profile-anim flex flex-wrap gap-3">
                                {member.qualifications.map((q, i) => (
                                    <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                                        <GraduationCap size={14} className="text-brand-gold shrink-0" />
                                        <span className="text-white/80 text-xs md:text-sm font-medium">{q}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Quick Stats Row */}
                            <div className="profile-anim flex flex-wrap gap-4 mt-6">
                                {hasPublications && (
                                    <Link
                                        to={`/faculty/${slug}/publications`}
                                        className="flex items-center gap-2 bg-brand-gold/20 border border-brand-gold/30 text-brand-gold px-4 py-2 rounded-xl text-sm font-bold hover:bg-brand-gold hover:text-white transition-all duration-300"
                                    >
                                        <FileText size={16} />
                                        {member.publications.length} Publications
                                        <ChevronRight size={14} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 md:py-20 px-6">
                <div className="max-w-[1340px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
                        {/* Main Bio */}
                        <div className="lg:col-span-2">
                            <div className="profile-anim">
                                <div className="w-12 h-1 bg-brand-gold rounded-full mb-4" />
                                <h2 className="text-2xl md:text-3xl font-outfit font-black text-brand-navy mb-6">Biography</h2>
                            </div>
                            <div className="space-y-4">
                                {member.bio.map((para, i) => (
                                    <p key={i} className="profile-anim text-gray-600 text-base md:text-lg leading-relaxed">{para}</p>
                                ))}
                            </div>

                            {/* Publications Preview Section */}
                            {hasPublications && (
                                <div className="mt-12 md:mt-16">
                                    <div className="profile-anim">
                                        <div className="w-12 h-1 bg-brand-gold rounded-full mb-4" />
                                        <div className="flex items-center justify-between mb-6">
                                            <h2 className="text-2xl md:text-3xl font-outfit font-black text-brand-navy flex items-center gap-3">
                                                <BookOpen size={24} className="text-brand-gold" /> Selected Publications
                                            </h2>
                                            <Link
                                                to={`/faculty/${slug}/publications`}
                                                className="hidden md:inline-flex items-center gap-2 text-brand-gold text-sm font-bold hover:text-[#7a1518] transition-colors"
                                            >
                                                View All ({member.publications.length}) <ChevronRight size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {previewPubs.map((pub, i) => (
                                            <div key={i} className="profile-anim flex items-start gap-4 bg-white p-4 md:p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-gold/20 transition-all duration-300">
                                                <div className="w-8 h-8 rounded-full bg-brand-navy/5 text-brand-navy font-outfit font-bold text-sm flex items-center justify-center shrink-0">
                                                    {i + 1}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">{pub.text || pub}</p>
                                                    {pub.impact && (
                                                        <span className="inline-block mt-2 bg-green-50 text-green-700 text-xs font-semibold px-2 py-0.5 rounded">
                                                            Impact Factor: {pub.impact}
                                                        </span>
                                                    )}
                                                </div>
                                                {pub.link && (
                                                    <a href={pub.link} target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:text-[#7a1518] transition-colors shrink-0 mt-1">
                                                        <ExternalLink size={16} />
                                                    </a>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    {member.publications.length > 5 && (
                                        <Link
                                            to={`/faculty/${slug}/publications`}
                                            className="profile-anim mt-6 inline-flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-brand-gold transition-colors w-full md:w-auto justify-center"
                                        >
                                            <FileText size={16} />
                                            View All {member.publications.length} Publications
                                            <ChevronRight size={14} />
                                        </Link>
                                    )}
                                    {/* Mobile view-all link */}
                                    <Link
                                        to={`/faculty/${slug}/publications`}
                                        className="profile-anim md:hidden mt-4 flex items-center justify-center gap-2 text-brand-gold text-sm font-bold"
                                    >
                                        View All Publications ({member.publications.length}) <ChevronRight size={16} />
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1 space-y-6">
                            {/* Expertise */}
                            <div className="profile-anim bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                                <h3 className="text-lg font-outfit font-bold text-brand-navy mb-4 flex items-center gap-2">
                                    <Briefcase size={18} className="text-brand-gold" /> Areas of Expertise
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {member.expertise.map((area, i) => (
                                        <span key={i} className="bg-brand-navy/5 text-brand-navy text-xs md:text-sm font-semibold px-3 py-1.5 rounded-lg hover:bg-brand-gold/10 hover:text-brand-gold transition-colors cursor-default">
                                            {area}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Facts */}
                            <div className="profile-anim bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                                <h3 className="text-lg font-outfit font-bold text-brand-navy mb-4 flex items-center gap-2">
                                    <GraduationCap size={18} className="text-brand-gold" /> Qualifications
                                </h3>
                                <ul className="space-y-3">
                                    {member.qualifications.map((q, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0" />
                                            <span className="text-gray-600 text-sm">{q}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Publication Stats Card */}
                            {hasPublications && (
                                <div className="profile-anim bg-gradient-to-br from-brand-navy to-brand-navy/90 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                                    <div className="relative z-10">
                                        <h3 className="text-lg font-outfit font-bold mb-2 flex items-center gap-2">
                                            <BookOpen size={18} className="text-brand-gold" /> Research Impact
                                        </h3>
                                        <div className="text-5xl font-outfit font-black text-brand-gold mb-1">{member.publications.length}</div>
                                        <p className="text-white/60 text-sm mb-5">Published Research Papers</p>
                                        <Link
                                            to={`/faculty/${slug}/publications`}
                                            className="inline-flex items-center gap-2 bg-brand-gold text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-white hover:text-brand-navy transition-colors w-full justify-center"
                                        >
                                            View Publications <ExternalLink size={14} />
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {/* Contact CTA */}
                            <div className="profile-anim bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                                <h3 className="text-lg font-outfit font-bold text-brand-navy mb-3">Get in Touch</h3>
                                <p className="text-gray-500 text-sm mb-5">Interested in collaborating or learning more about our programs?</p>
                                <Link to="/contact" className="inline-flex items-center gap-2 bg-brand-gold text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#7a1518] transition-colors w-full justify-center">
                                    Contact Faculty <ExternalLink size={14} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
