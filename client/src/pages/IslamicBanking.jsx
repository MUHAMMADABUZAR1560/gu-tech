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
            <section className="relative pt-32 pb-24 px-6 bg-brand-navy overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#991D20 1px, transparent 1px), linear-gradient(90deg, #991D20 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="max-w-[1280px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-3/5 text-white">
                        <div className="inline-flex items-center gap-2 bg-brand-navy border border-brand-gold/50 text-brand-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                            <BookOpen size={16} /> Postgraduate Program
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-bold leading-tight mb-6">
                            Master of Science in <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-red-400">Islamic Banking & Finance</span>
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

                    <div className="lg:w-2/5 w-full glass p-8 rounded-2xl border-white/20">
                        <h3 className="text-2xl font-outfit font-bold text-white mb-6">Program Overview</h3>
                        <ul className="space-y-4">
                            <li className="flex justify-between border-b border-white/10 pb-3">
                                <span className="text-gray-300">Duration</span>
                                <span className="text-white font-medium pl-8 text-right">2 Years / 4 Semesters</span>
                            </li>
                            <li className="flex justify-between border-b border-white/10 pb-3">
                                <span className="text-gray-300">Format</span>
                                <span className="text-white font-medium pl-8 text-right">On-Campus</span>
                            </li>
                            <li className="flex justify-between pt-1">
                                <span className="text-gray-300">Prerequisites</span>
                                <span className="text-white font-medium pl-8 text-right">Business or Non-Business Background</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="py-24 features-section bg-white">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-outfit font-bold text-brand-navy mb-6">Why Choose GU TECH?</h2>
                        <p className="text-gray-600 text-lg">
                            GU TECH's MS IB&F program stands out by being backed by leading Shariah scholars and finance experts.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                icon: <Database size={28} />,
                                title: "Shariah Expertise",
                                desc: "Gain unparalleled access to leading Shariah scholars and experts who bridge divine principles with modern finance."
                            },
                            {
                                icon: <Network size={28} />,
                                title: "Market Integration",
                                desc: "Our curriculum is designed in collaboration with Top Islamic Banks to ensure your skills are immediately in demand."
                            },
                            {
                                icon: <Globe size={28} />,
                                title: "Global Framework",
                                desc: "Master international regulatory standards including AAOIFI and IFSB that govern global Islamic financial markets."
                            },
                            {
                                icon: <BrainCircuit size={28} />,
                                title: "Practical Application",
                                desc: "Deep dive into real-world case studies of Mudarabah, Musharakah, and Ijarah in contemporary wholesale and retail banking."
                            }
                        ].map((feat, i) => (
                            <div key={i} className="feature-item p-6 rounded-2xl bg-brand-light border border-gray-100/50 hover:shadow-xl hover:-translate-y-1 transition-[box-shadow,transform] duration-300 group">
                                <div className="w-12 h-12 bg-white text-brand-gold rounded-xl flex items-center justify-center mb-5 shadow-sm group-hover:bg-brand-navy group-hover:text-white transition-colors">
                                    {feat.icon}
                                </div>
                                <h3 className="text-xl font-outfit font-bold text-brand-navy mb-2">{feat.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-brand-light curriculum-section">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                        <div className="max-w-2xl">
                            <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Courses</h2>
                            <h3 className="text-4xl md:text-5xl font-outfit font-bold text-brand-navy">Foundation Curriculum</h3>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            "Fundamentals of Islamic Fiqh/Jurisprudence",
                            "Principles of Accounting",
                            "Principles of Economics & Finance",
                            "Business Communication and Report Writing",
                            "Fundamentals of Mathematics and Statistics",
                            "MS Thesis (or 2 Additional Courses)"
                        ].map((course, i) => (
                            <div key={i} className="curriculum-card bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4 group interactive cursor-pointer">
                                <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold font-outfit shrink-0 group-hover:bg-brand-gold transition-colors">
                                    0{i + 1}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-brand-navy group-hover:text-brand-gold transition-colors">{course}</h4>
                                    <p className="text-sm text-gray-500 mt-1">Core Requirement</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
