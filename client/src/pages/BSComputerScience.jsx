import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Cpu, Lightbulb, FlaskConical, Users, ArrowRight, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: <Cpu size={30} />,
        title: 'Earn as You Learn',
        desc: 'IIC provides opportunities for students to become freelance IT consultants and commercialize developed products. Internships with local IT companies and software houses from initial years.'
    },
    {
        icon: <Lightbulb size={30} />,
        title: 'Entrepreneurship & Innovation',
        desc: 'Develops entrepreneurial mindset through coursework, project-based learning, and exposure to practicing entrepreneurs. Includes leadership, design thinking, marketing, and finance courses.'
    },
    {
        icon: <FlaskConical size={30} />,
        title: 'Research & Innovation',
        desc: 'Active research addressing business and national issues. Key areas include combating fake news, precision medicine, and socio-economic classification for policy-making.'
    },
    {
        icon: <Globe size={30} />,
        title: 'Innovation & Incubation Center (IIC)',
        desc: 'Fosters research, industrial collaborations, and product commercialization. Collaborates with partners in France, China, USA, UK, Turkey, Qatar, and Saudi Arabia.'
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
            <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-brand-navy pt-20">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2069&auto=format&fit=crop')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/60" />

                <div className="relative z-10 max-w-[1340px] mx-auto px-6 md:px-10 w-full py-20 grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-brand-gold/15 border border-brand-gold/30 text-brand-gold px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                            <Cpu size={14} /> Undergraduate Program
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-black text-white leading-tight mb-5">
                            BS Computer <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-red-400">Science</span>
                        </h1>
                        <p className="text-gray-300 text-xl leading-relaxed mb-8 max-w-xl">
                            GU TECH aims to be an innovation hub for nurturing global technology leaders, focusing on IT product innovation and research.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                                <Button size="lg">Apply Now <ArrowRight size={16} className="ml-1" /></Button>
                            </a>
                            <Link to="/admissions">
                                <Button variant="outline" size="lg">View Admissions</Button>
                            </Link>
                        </div>
                    </div>

                    <div className="snapshot-section glass-dark rounded-2xl p-8">
                        <h3 className="text-xl font-outfit font-bold text-white mb-6">Program Snapshot</h3>
                        {[
                            ['Degree', 'BS Computer Science'],
                            ['Duration', '4 Years (8 Semesters)'],
                            ['Per Credit Hour', 'PKR 16,000/-'],
                            ['Eligibility', 'Intermediate / A-Levels (50% min)'],
                            ['Format', 'On-Campus, Karachi'],
                            ['Admissions Test', 'GSAT / SAT / HEC-NAT'],
                        ].map(([k, v]) => (
                            <div key={k} className="snapshot-row flex justify-between py-3 border-b border-white/10 last:border-0">
                                <span className="text-gray-400 text-sm">{k}</span>
                                <span className="text-white font-semibold text-sm text-right pl-4">{v}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Overview */}
            <section className="py-24 bg-white">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-4" />
                        <h2 className="text-4xl font-outfit font-black text-brand-navy mb-6">Program Overview</h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-4">
                            The Computer Science program at GU TECH prepares students for industry from the outset, instilling entrepreneurship and innovation. Faculty engage with industry and conduct research on business and national issues.
                        </p>
                        <p className="text-gray-500 leading-relaxed">
                            The BSCS program combines strong theoretical skills with practical experience through the Innovation and Incubation Center (IIC), which provides students with access to startup support, shared workspace, and international partnerships.
                        </p>
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section className="py-24 bg-brand-light features-section">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Key Features</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy">What Makes This Program Unique</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-7">
                        {features.map((f, i) => (
                            <div key={i} className="feature-card program-card-premium p-8 bg-white rounded-2xl group">
                                <div className="w-14 h-14 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center mb-5 group-hover:bg-brand-gold group-hover:text-white transition-all duration-300">
                                    {f.icon}
                                </div>
                                <h4 className="text-xl font-outfit font-bold text-brand-navy mb-3">{f.title}</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industry Partners */}
            <section className="py-24 bg-brand-navy partners-section">
                <div className="max-w-[1340px] mx-auto px-6 md:px-10">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Industry Partners</h2>
                        <h3 className="text-4xl font-outfit font-black text-white">Companies We Collaborate With</h3>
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
            <section className="py-20 bg-brand-gold text-white text-center px-6">
                <h2 className="text-3xl md:text-4xl font-outfit font-black mb-3">Become a Global Tech Leader</h2>
                <p className="text-white/80 mb-8 text-lg">Apply now and begin your journey at GU TECH's BS Computer Science program.</p>
                <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                    <Button className="bg-white text-brand-navy hover:bg-gray-100 font-bold px-10">Apply Now →</Button>
                </a>
            </section>
        </div>
    );
}
