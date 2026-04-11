import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, BrainCircuit, Database, Globe, Network } from 'lucide-react';

export function IslamicBanking() {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.curriculum-card', 
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.curriculum-section', start: 'top 75%' } }
            );

            gsap.fromTo('.feature-item', 
                { x: -30, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.1, duration: 0.5, scrollTrigger: { trigger: '.features-section', start: 'top 80%' } }
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={heroRef} className="w-full bg-brand-light">
            <section className="relative bg-brand-navy overflow-hidden section-padding">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#991D20 1px, transparent 1px), linear-gradient(90deg, #991D20 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-3/5 text-white">
                        <div className="inline-flex items-center gap-2 bg-brand-navy border border-brand-gold/50 text-brand-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                            <BookOpen size={16} /> Postgraduate Program
                        </div>
                        <h1 className="text-white leading-tight mb-6 uppercase">
                            Master of Science in <br />
                            <span className="text-brand-gold">Islamic Finance</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                            Equip students with comprehensive knowledge of banking and finance integrated with Islamic teachings. Address the growing demand for professionals in the rapidly expanding field.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <Button size="lg" as="a" href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank">Apply Now</Button>
                            <Link to="/contact">
                                <Button variant="ghost" className="text-white hover:text-brand-gold">Download Brochure</Button>
                            </Link>
                        </div>
                    </div>

                    <div className="lg:w-2/5 w-full glass p-5 sm:p-8 rounded-xl border-white/20">
                        <h3 className="text-lg sm:text-2xl font-outfit font-bold text-white mb-4 sm:mb-6">Program Overview</h3>
                        <ul className="space-y-3 sm:space-y-4">
                            <li className="flex justify-between border-b border-white/10 pb-2 sm:pb-3">
                                <span className="text-gray-300 text-xs sm:text-sm">Duration</span>
                                <span className="text-white font-medium pl-4 text-xs sm:text-sm text-right">2 Years / 4 Sems</span>
                            </li>
                            <li className="flex justify-between border-b border-white/10 pb-2 sm:pb-3">
                                <span className="text-gray-300 text-xs sm:text-sm">Format</span>
                                <span className="text-white font-medium pl-4 text-xs sm:text-sm text-right">On-Campus</span>
                            </li>
                            <li className="flex justify-between pt-1">
                                <span className="text-gray-300 text-xs sm:text-sm">Background</span>
                                <span className="text-white font-medium pl-4 text-xs sm:text-sm text-right">Any Major OK</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="section-white features-section">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-outfit font-bold text-brand-navy mb-6">Why Choose GU TECH?</h2>
                        <p className="text-gray-600 text-lg">
                            GU TECH's MS IB&F program stands out by being backed by leading Shariah scholars and finance experts.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                        {[
                            { icon: <Database size={24} />, title: "Shariah Lead", desc: "Access to leading Shariah scholars and experts." },
                            { icon: <Network size={24} />, title: "Market Fit", desc: "Designed with Top Islamic Banks for demand." },
                            { icon: <Globe size={24} />, title: "Global Scale", desc: "International AAOIFI and IFSB standards." },
                            { icon: <BrainCircuit size={24} />, title: "Hands-on", desc: "Real-world case studies in retail banking." },
                        ].map((feat, i) => (
                            <div key={i} className="feature-item p-4 sm:p-6 rounded-xl bg-brand-light border border-gray-100 group">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white text-brand-gold rounded-xl flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-brand-navy group-hover:text-white transition-colors">
                                    {React.cloneElement(feat.icon, { size: 20 })}
                                </div>
                                <h3 className="text-sm sm:text-xl font-outfit font-bold text-brand-navy mb-1 sm:mb-2">{feat.title}</h3>
                                <p className="text-gray-500 text-[10px] sm:text-sm leading-tight line-clamp-2">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-gray curriculum-section">
                <div className="max-w-[1280px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div className="max-w-2xl">
                            <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Courses</h2>
                            <h3 className="text-4xl md:text-5xl font-outfit font-bold text-brand-navy">Foundation Curriculum</h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-6">
                        {[
                            "Fiqh & Jurisprudence",
                            "Accounting Principles",
                            "Economics & Finance",
                            "Business Comms",
                            "Math & Stats",
                            "MS Thesis / Courses"
                        ].map((course, i) => (
                            <div key={i} className="curriculum-card bg-white p-3 sm:p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3 group interactive">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-navy text-white flex items-center justify-center text-xs sm:text-base font-bold shrink-0 group-hover:bg-brand-gold transition-colors">
                                    0{i + 1}
                                </div>
                                <div>
                                    <h4 className="text-xs sm:text-lg font-bold text-brand-navy group-hover:text-brand-gold transition-colors line-clamp-1">{course}</h4>
                                    <p className="text-[10px] sm:text-sm text-gray-500">Core Requirement</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
