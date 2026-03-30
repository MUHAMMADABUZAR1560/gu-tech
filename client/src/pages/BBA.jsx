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
            <section className="relative pt-32 pb-24 px-6 bg-brand-navy overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#991D20 1px, transparent 1px), linear-gradient(90deg, #991D20 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-3/5 text-white">
                        <div className="inline-flex items-center gap-2 bg-brand-navy border border-brand-gold/50 text-brand-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                            <Briefcase size={16} /> Undergraduate Program
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-bold leading-tight mb-6">
                            Bachelor of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-red-400">Business Administration</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                            An intensive, market-driven BBA program designed to bridge the gap between theory and practice—powered by C-suite mentorship, real-world application, and high-tech orientation.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <Button size="lg" as="a" href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank">Apply Now</Button>
                            <Button variant="ghost" className="text-white hover:text-brand-gold">Download Brochure</Button>
                        </div>
                    </div>

                    <div className="lg:w-2/5 w-full glass p-8 rounded-2xl border-white/20">
                        <h3 className="text-2xl font-outfit font-bold text-white mb-6">Program Snapshot</h3>
                        <ul className="space-y-4">
                            {[
                                ['Degree', 'Bachelor of Business Administration (BBA)'],
                                ['Duration', '4 Years (Semester System)'],
                                ['Eligibility', 'Intermediate / A-Levels with min 50%'],
                                ['Format', 'On-Campus, Karachi'],
                            ].map(([label, val]) => (
                                <li key={label} className="flex justify-between border-b border-white/10 pb-3">
                                    <span className="text-gray-300">{label}</span>
                                    <span className="text-white font-medium pl-8 text-right">{val}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Program Overview */}
            <section className="py-24 bg-white">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">About the Program</h2>
                        <h3 className="text-4xl font-outfit font-bold text-brand-navy mb-6">BBA Program Overview</h3>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Welcome to the Bachelor of Business Administration (BBA) program at GU TECH Business School. Our innovative, market-driven approach aligns the curriculum with the latest industry trends to prepare graduates for success in the global marketplace.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed mt-4">
                            With a high-tech orientation, we prioritize cutting-edge technologies such as Python, web development, and analytics. Real-world skills are best learned from industry practitioners—a salient feature is the <strong>C-suite Mentorship</strong>, where industry leaders share their practical experience.
                        </p>
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section className="py-24 bg-brand-light highlights-section">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Key Features</h2>
                        <h3 className="text-4xl font-outfit font-bold text-brand-navy">What Sets GU TECH BBA Apart</h3>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <TrendingUp size={32} />, title: 'Earn as You Learn', desc: 'Internships and work experience from as early as Year 2, opening up job market prospects.' },
                            { icon: <Briefcase size={32} />, title: 'C-Suite Mentorship', desc: 'C-level executives from across industries share practical experience directly with students.' },
                            { icon: <Star size={32} />, title: 'Entrepreneurship Focus', desc: 'On-campus incubation center to launch student startups—create, fail, and recreate fearlessly.' },
                            { icon: <Users size={32} />, title: 'Ethical Leadership', desc: 'Beyond technical expertise: ethical and moral development for responsible leadership.' },
                        ].map((f, i) => (
                            <div key={i} className="highlight-card p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-[box-shadow,transform] duration-300">
                                <div className="w-14 h-14 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center mb-6">{f.icon}</div>
                                <h3 className="text-xl font-outfit font-bold text-brand-navy mb-3">{f.title}</h3>
                                <p className="text-gray-600 text-sm">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Apply CTA */}
            <section className="py-24 bg-brand-navy text-white text-center px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-gold/5"></div>
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-6">Join a Future of Endless Possibilities!</h2>
                    <p className="text-xl text-gray-300 mb-10">
                        Enroll in GU TECH's BBA for a transformative journey combining academic excellence, technological proficiency, ethical awareness, and real-world application.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button size="lg" as="a" href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank">Start Application</Button>
                        <Link to="/contact">
                            <Button variant="ghost" className="text-white hover:text-brand-gold bg-white/5 border border-white/10">Contact Admissions</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
