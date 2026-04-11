import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Cpu, Lightbulb, FlaskConical, Users, ArrowRight, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const focusAreas = [
    {
        icon: <Cpu size={30} />,
        title: 'Gen AI & Web Integration',
        desc: 'GU TECH is the first institution to unify Generative AI and Web development (AI Driven Web Development) in its core curriculum.'
    },
    {
        icon: <FlaskConical size={30} />,
        title: 'Precision Research',
        desc: 'Addressing national issues through research in Fake News detection, Precision Medicine, and Socio-economic classification.'
    },
    {
        icon: <Users size={30} />,
        title: 'Ethics & Leadership',
        desc: 'A curriculum grounded in Ethics and Values, producing professionals who combine technical mastery with moral integrity.'
    },
    {
        icon: <Globe size={30} />,
        title: 'International Reach',
        desc: 'Active industrial collaborations and commercialization with partners in France, China, USA, UK, Turkey, Qatar, and Saudi Arabia.'
    },
];

const partners = ['KPMG', 'Faysal Bank', 'AKS iQ', 'Techwards', 'GYB Commerce', 'HEC Sindh'];

export function BSComputerScience() {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.feature-card', 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.features-grid', start: 'top 80%' } }
            );
            gsap.fromTo('.partner-badge', 
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, stagger: 0.05, duration: 0.5, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.partners-section', start: 'top 85%' } }
            );
            gsap.fromTo('.snapshot-row', 
                { x: -20, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: '.snapshot-card', start: 'top 80%' } }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={ref} className="w-full bg-brand-light">

            {/* Hero */}
            <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-brand-navy pt-20 section-padding">
                <img
                    src="https://static.wixstatic.com/media/db6d86_59ce1a4649734e5a953158c89423cbaa~mv2.jpg"
                    alt="BSCS Background"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/60" />

                <div className="relative z-10 max-w-[1340px] mx-auto px-6 md:px-10 w-full py-20 grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-brand-gold/15 border border-brand-gold/30 text-brand-gold px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                            <Cpu size={14} /> Undergraduate Program
                        </div>
                        <h1 className="text-white leading-tight mb-5 uppercase">
                            BS Computer <br />
                            <span className="text-brand-gold">Science</span>
                        </h1>
                        <p className="text-gray-300 text-xl leading-relaxed mb-8 max-w-xl">
                            Dreaming of a future in Technology? Step into the world of innovation with BS Computer Science at GU TECH — where knowledge meets purpose.
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-3 mb-8">
                            {['World-class faculty', 'Safe & respectful campus', 'Career-focused pathways'].map(item => (
                                <div key={item} className="flex items-center gap-2 text-white/80 text-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                                    {item}
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                                <Button size="lg">Apply Now <ArrowRight size={16} className="ml-1" /></Button>
                            </a>
                            <Link to="/admissions">
                                <Button variant="outline" size="lg">View Admissions</Button>
                            </Link>
                        </div>
                    </div>

                    <div className="snapshot-section glass-dark rounded-xl p-5 sm:p-8">
                        <h3 className="text-lg sm:text-xl font-outfit font-bold text-white mb-4 sm:mb-6">Program Snapshot</h3>
                        {[
                            ['Degree', 'BS Computer Science'],
                            ['Duration', '4 Years (8 Semesters)'],
                            ['Per Credit Hour', 'PKR 16,000/-'],
                            ['Eligibility', 'Inter / A-Levels (50% min)'],
                            ['Format', 'On-Campus, Karachi'],
                            ['Admissions Test', 'GSAT / SAT / HEC-NAT'],
                        ].map(([k, v]) => (
                            <div key={k} className="snapshot-row flex justify-between py-2 sm:py-3 border-b border-white/10 last:border-0">
                                <span className="text-gray-400 text-xs sm:text-sm">{k}</span>
                                <span className="text-white font-semibold text-xs sm:text-sm text-right pl-3">{v}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Overview */}
            <section className="section-white">
                <div className="max-w-[1340px] mx-auto text-center">
                    <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-4" />
                    <h2 className="text-4xl font-outfit font-black text-brand-navy mb-6">Program Overview</h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-4">
                        Step into the world of innovation with BS Computer Science at GU TECH. Our program empowers students with flexibility through our <strong>2+2 program structure</strong> and on-campus incubation center.
                    </p>
                    <p className="text-gray-500 leading-relaxed">
                        After two years, 65% of academic work is completed, providing ample time for earning through internships and product development in the third and fourth years.
                    </p>
                </div>
            </section>

            {/* Key Features */}
            <section className="section-gray features-section">
                <div className="max-w-[1340px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Key Features</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy">What Makes This Program Unique</h3>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-7">
                        {focusAreas.map((f, i) => (
                            <div key={i} className="feature-card program-card-premium p-4 sm:p-8 bg-white rounded-xl group">
                                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-brand-gold group-hover:text-white transition-all duration-300">
                                    {React.cloneElement(f.icon, { size: 20 })}
                                </div>
                                <h4 className="text-sm sm:text-xl font-outfit font-bold text-brand-navy mb-1 sm:mb-3">{f.title}</h4>
                                <p className="text-gray-500 text-[10px] sm:text-sm leading-tight sm:leading-relaxed line-clamp-2 sm:line-clamp-none">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industry Partners */}
            <section className="section-navy partners-section">
                <div className="max-w-[1340px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Industry Partners</h2>
                        <h3 className="text-white uppercase tracking-tighter">Companies We Collaborate With</h3>
                        <p className="text-gray-400 mt-4">MOUs signed with leading corporations for internships, projects & research.</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {partners.map((p, i) => (
                            <div key={i} className="partner-badge px-6 py-3 rounded-xl border border-white/15 text-white font-semibold text-sm hover:border-brand-gold hover:text-brand-gold transition-colors duration-300 cursor-default" style={{ background: 'rgba(255,255,255,0.06)' }}>
                                {p}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-brand-gold text-white text-center">
                <h3 className="text-white mb-3 uppercase tracking-tighter">Become a Global Tech Leader</h3>
                <p className="text-white/80 mb-8 text-lg">Apply now and begin your journey at GU TECH's BS Computer Science program.</p>
                <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                    <Button className="bg-brand-navy text-white hover:bg-white hover:text-brand-navy font-bold px-10">Apply Now →</Button>
                </a>
            </section>
        </div>
    );
}
