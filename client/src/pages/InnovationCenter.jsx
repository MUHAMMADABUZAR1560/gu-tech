import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Cpu, ShieldCheck, Landmark, HeartPulse, Zap, Rocket, Globe, Microscope } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const focusAreas = [
    { icon: <Cpu />, title: 'AI & Generative AI', desc: 'Focus on LLMs, Knowledge Graphs, and industrial AI applications for digital transformation.' },
    { icon: <HeartPulse />, title: 'Precision Medicine', desc: 'Accelerating drug discovery and clinical innovation through AI, Bioinformatics, and Genomics.' },
    { icon: <ShieldCheck />, title: 'Cybersecurity', desc: 'Focusing on threat intelligence and robust defense systems in collaboration with Threat Cure.' },
    { icon: <Landmark />, title: 'Socio-economic Tech', desc: 'Using technology for socio-economic classification to assist in policy-making and impact.' },
];

export function InnovationCenter() {
    const ref = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.focus-card', 
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.focus-grid', start: 'top 80%' } }
            );
            gsap.fromTo('.partner-logo', 
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, stagger: 0.05, duration: 0.5, scrollTrigger: { trigger: '.partners-grid', start: 'top 85%' } }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={ref} className="w-full bg-brand-light">
            {/* Hero */}
            <section className="relative section-navy overflow-hidden">
                <img
                    src="https://static.wixstatic.com/media/a93df4_6be3a43554194068872f084a1a862a84~mv2.jpg"
                    alt="Innovation Center"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-transparent z-10"></div>

                <div className="relative z-20 max-w-[1340px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-brand-gold/20 text-brand-gold border border-brand-gold/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                            Innovation & Incubation Centre (IIC)
                        </div>
                        <h1 className="text-white mb-6 uppercase">
                            Transforming the <br />
                            <span className="text-brand-gold">Future Economy</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
                            A hub for cutting-edge research, industry collaboration, and incubation of innovative startups, empowering the next generation of technology leaders.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button size="lg" onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}>Explore Research</Button>
                            <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10" onClick={() => navigate('/contact')}>Inquire Incubation</Button>
                        </div>
                    </div>
                    <div className="relative hidden lg:block">
                        <div className="absolute inset-0 bg-brand-gold/20 blur-[100px] rounded-full"></div>
                        <div className="glass-dark border-white/10 p-10 rounded-3xl relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <Rocket size={40} className="text-brand-gold" />
                                <div>
                                    <h4 className="text-white font-bold text-xl font-outfit">Leap Innovation Challenge</h4>
                                    <p className="text-gray-400 text-sm">Our 2024 Flagship Cohort program</p>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-400">Status</span>
                                    <span className="text-green-400 font-bold bg-green-400/10 px-2 py-0.5 rounded">Active</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-400">Total Startups</span>
                                    <span className="text-white font-bold">12 Selected</span>
                                </div>
                                <div className="pt-4 border-t border-white/10">
                                    <p className="text-xs text-brand-gold font-bold uppercase mb-2">Technologies Used</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['Knowledge Graphs', 'LLMs', 'Generative AI', 'IoT'].map(t => (
                                            <span key={t} className="bg-white/5 border border-white/10 px-2 py-1 rounded text-[10px] text-gray-300 font-mono">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Mission */}
            <section className="section-white">
                <div className="max-w-[800px] mx-auto text-center">
                    <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-4" />
                    <h2 className="text-4xl font-outfit font-black text-brand-navy mb-6">Our Mission</h2>
                    <p className="text-xl text-gray-600 leading-relaxed italic">
                        "To transform the future through cutting-edge research, industry collaboration, and incubation of innovative startups, while empowering the next generation of technology leaders."
                    </p>
                </div>
            </section>

            {/* Focus Grid */}
            <section className="section-gray focus-grid">
                <div className="max-w-[1340px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-gold text-sm font-bold uppercase tracking-widest mb-2">Expertise</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy">Core Focus Areas</h3>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                        {focusAreas.map((area, i) => (
                            <div key={i} className="focus-card bg-white p-4 sm:p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-[box-shadow,transform] duration-300 group">
                                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-brand-navy text-white rounded-xl flex items-center justify-center mb-3 sm:mb-6 group-hover:bg-brand-gold transition-colors duration-300">
                                    {React.cloneElement(area.icon, { size: 20 })}
                                </div>
                                <h4 className="text-sm sm:text-xl font-outfit font-bold text-brand-navy mb-1 sm:mb-3">{area.title}</h4>
                                <p className="text-gray-500 text-[10px] sm:text-sm leading-tight line-clamp-2">{area.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners & Global Reach */}
            <section className="section-white">
                <div className="max-w-[1340px] mx-auto">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h3 className="text-3xl font-outfit font-black text-brand-navy mb-8">Global Collaboration</h3>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                Our IIC take research and innovation seriously. We foster industrial collaborations and product commercialization with partners in:
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {['France', 'China', 'USA', 'UK', 'Turkey', 'Qatar', 'Saudi Arabia'].map(country => (
                                    <span key={country} className="px-4 py-2 bg-brand-light rounded-full text-brand-navy font-bold text-sm">
                                        {country}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="partners-grid grid grid-cols-2 gap-4">
                            {['KPMG', 'Faysal Bank', 'AKS iQ', 'Techwards', 'GYB Commerce', 'HEC Sindh'].map(p => (
                                <div key={p} className="partner-logo p-6 bg-brand-light rounded-2xl flex items-center justify-center text-brand-navy/60 font-black font-outfit border border-gray-200 text-xs text-center uppercase tracking-widest">
                                    {p}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="section-padding bg-brand-navy text-center text-white">
                <h2 className="text-4xl font-outfit font-black mb-6 uppercase">Drive Innovation with IIC</h2>
                <p className="text-gray-400 mb-10 max-w-xl mx-auto">Join Pakistan's fastest-growing academic research network. Collaborations, startups, and R&D opportunities await.</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Button onClick={() => navigate('/contact')}>Contact IIC</Button>
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" onClick={() => navigate('/contact')}>Partner with Us</Button>
                </div>
            </section>
        </div>
    );
}
