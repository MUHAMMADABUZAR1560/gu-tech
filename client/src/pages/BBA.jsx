import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Briefcase, TrendingUp, Users, Star } from 'lucide-react';

export function BBA() {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.highlight-card',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.highlights-section', start: 'top 80%' } }
            );
            gsap.fromTo('.feature-item',
                { x: -20, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: '.features-section', start: 'top 80%' } }
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={heroRef} className="w-full bg-brand-light">

            {/* Hero */}
            <section className="relative bg-brand-navy overflow-hidden section-padding">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#991D20 1px, transparent 1px), linear-gradient(90deg, #991D20 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-3/5 text-white">
                        <div className="inline-flex items-center gap-2 bg-brand-navy border border-brand-gold/50 text-brand-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                            <Briefcase size={16} /> Undergraduate Program
                        </div>
                        <h1 className="text-white leading-tight mb-6 uppercase">
                            Bachelor of <br />
                            <span className="text-brand-gold">Business Admin</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                            GU TECH is the first institution in Pakistan to unify Python for Business and Management in its core. Our BBA aligns with global trends and Stanford d.school inspired methodologies.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <Button size="lg" as="a" href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank">Enroll Now</Button>
                            <Button variant="ghost" className="text-white hover:text-brand-gold">C-suite Mentorship</Button>
                        </div>
                    </div>

                    <div className="lg:w-2/5 w-full glass p-5 sm:p-8 rounded-xl border-white/20">
                        <h3 className="text-lg sm:text-2xl font-outfit font-bold text-white mb-4 sm:mb-6">Program Snapshot</h3>
                        <ul className="space-y-3 sm:space-y-4">
                            {[
                                ['Degree', 'BBA (Hons)'],
                                ['Duration', '4 Years'],
                                ['Eligibility', 'Inter / A-Levels (50% min)'],
                                ['Format', 'On-Campus, Karachi'],
                            ].map(([label, val]) => (
                                <li key={label} className="flex justify-between border-b border-white/10 pb-2 sm:pb-3">
                                    <span className="text-gray-300 text-xs sm:text-sm">{label}</span>
                                    <span className="text-white font-medium pl-4 text-right text-xs sm:text-sm">{val}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Program Overview */}
            <section className="section-white">
                <div className="max-w-[1280px] mx-auto text-center">
                    <div className="max-w-3xl mx-auto mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">About the Program</h2>
                        <h3 className="text-4xl font-outfit font-bold text-brand-navy mb-6">BBA Program Overview</h3>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Welcome to the Bachelor of Business Administration (BBA) program at GU TECH Business School, where our innovative approach to education sets us apart. Our curriculum is entirely market-driven, aligning with the latest industry trends to prepare graduates for success in the global marketplace.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed mt-4">
                            With a high-tech orientation, we prioritize technologies like Python and analytics. A core feature is the <strong>"C-suite Mentorship"</strong> and d.school methodologies, where international practitioners share practical experience.
                        </p>
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section className="highlights-section section-gray">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Key Features</h2>
                        <h3 className="text-4xl font-outfit font-bold text-brand-navy">What Sets GU TECH BBA Apart</h3>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-8">
                        {[
                            { icon: <TrendingUp size={24} />, title: 'Earn & Learn', desc: 'Internships and work experience from Year 2.' },
                            { icon: <Briefcase size={24} />, title: 'C-Suite Mentors', desc: 'Executives from across industries share experience.' },
                            { icon: <Star size={24} />, title: 'Startup Focus', desc: 'On-campus incubation to launch student startups.' },
                            { icon: <Users size={24} />, title: 'Ethical Lead', desc: 'Ethical development for responsible leadership.' },
                        ].map((f, i) => (
                            <div key={i} className="highlight-card p-4 sm:p-8 rounded-xl bg-white border border-gray-100 group">
                                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center mb-3 sm:mb-6">{f.icon}</div>
                                <h3 className="text-sm sm:text-xl font-outfit font-bold text-brand-navy mb-1 sm:mb-3">{f.title}</h3>
                                <p className="text-gray-500 text-[10px] sm:text-sm leading-tight line-clamp-2">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Apply CTA */}
            <section className="section-padding bg-brand-navy text-white text-center relative overflow-hidden">
                <img
                    src="https://static.wixstatic.com/media/893df4_59ce1a4649734e5a953158c89423cbaa~mv2.jpg"
                    alt="BBA CTA Background"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-10"
                />
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-white mb-6 uppercase tracking-tighter">Join a Future of Endless Possibilities!</h2>
                    <p className="text-xl text-gray-300 mb-10">
                        Enroll in GU TECH's BBA for a transformative journey combining academic excellence, technological proficiency, ethical awareness, and real-world application.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button size="lg" as="a" href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank">Start Application</Button>
                        <Link to="/contact">
                            <Button variant="ghost" className="text-white hover:text-brand-gold bg-white/5 border border-white/10 px-8">Contact Admissions</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
