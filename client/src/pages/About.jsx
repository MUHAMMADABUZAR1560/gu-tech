import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Target, Eye, Award, Users, BookOpen, HeartHandshake } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function About() {
    const headerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.reveal-item', 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.about-content', start: 'top 80%' } }
            );
            gsap.fromTo('.value-card', 
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.2)', scrollTrigger: { trigger: '.values-grid', start: 'top 75%' } }
            );
        }, headerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={headerRef} className="w-full bg-brand-light">
            {/* Page Header */}
            <section className="bg-brand-navy py-28 text-center px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/90 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30"></div>

                <div className="relative z-20 max-w-4xl mx-auto">
                    <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-6" />
                    <h1 className="text-5xl md:text-7xl font-outfit font-black text-white mb-6">About GU TECH</h1>
                    <p className="text-xl md:text-2xl text-brand-gold font-medium tracking-wide max-w-2xl mx-auto">
                        Pioneering tomorrow's leaders with innovation, integrity, and divine revelation.
                    </p>
                </div>
            </section>

            {/* Intro */}
            <section className="py-24 bg-white about-content px-6">
                <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div className="reveal-item">
                        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Our Identity</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy mb-6">Cutting-edge & Dynamic</h3>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            Welcome to GU TECH, a cutting-edge and dynamic institution founded in 2023 in Pakistan. Committed to delivering exceptional education infused with strong moral values, we strive to cultivate inquisitive and brilliant minds.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Our goal is to empower students to address real-world challenges with a blend of academic excellence and ethical principles. We believe that true success comes from combining technical mastery with human values.
                        </p>
                    </div>
                    <div className="reveal-item relative">
                        <div className="rounded-3xl overflow-hidden shadow-2xl skew-y-1">
                            <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop" alt="GU TECH Campus" className="w-full h-[450px] object-cover" />
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-brand-gold p-8 rounded-2xl text-white shadow-xl hidden md:block">
                            <div className="text-4xl font-black font-outfit">Est. 2023</div>
                            <div className="text-sm font-bold uppercase tracking-widest opacity-80">Karachi, Pakistan</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-24 bg-brand-navy text-white px-6 overflow-hidden">
                <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-12">
                    <div className="bg-white/5 border border-white/10 p-12 rounded-3xl relative group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Eye size={120} />
                        </div>
                        <Target className="text-brand-gold mb-6" size={48} />
                        <h2 className="text-4xl font-outfit font-black mb-6">Our Vision</h2>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            "A world led by highly capable professionals with a strong sense of truth, justice and consideration for humanity driven by revelation."
                        </p>
                    </div>
                    <div className="bg-brand-gold p-12 rounded-3xl relative text-brand-navy group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Award size={120} />
                        </div>
                        <HeartHandshake className="text-brand-navy mb-6" size={48} />
                        <h2 className="text-4xl font-outfit font-black mb-6">Our Mission</h2>
                        <p className="text-xl font-medium leading-relaxed">
                            "To nurture exceptional leaders in business, IT, and sciences instilled with strong ethical values and a passion to serve humanity inspired by divine revelation."
                        </p>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-white px-6 values-grid">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-gold text-sm font-bold uppercase tracking-widest mb-2">Why GU TECH</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy">Excellence in Every Pillar</h3>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: <Users size={32} />, title: "Distinguished Faculty", desc: "Our faculty is drawn from the world's leading business schools, bringing global expertise to our classrooms." },
                            { icon: <BookOpen size={32} />, title: "Market-Driven Programs", desc: "Curriculums designed with industry input to ensure students are job-ready from day one." },
                            { icon: <HeartHandshake size={32} />, title: "Ethical Leadership", desc: "We don't just teach skills; we build character and moral standing for responsible leadership." },
                        ].map((v, i) => (
                            <div key={i} className="value-card bg-brand-light p-10 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
                                <div className="text-brand-gold mb-6 group-hover:scale-110 transition-transform">{v.icon}</div>
                                <h4 className="text-2xl font-outfit font-bold text-brand-navy mb-4">{v.title}</h4>
                                <p className="text-gray-600 leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 bg-brand-light border-t border-gray-100 px-6 text-center">
                <h2 className="text-3xl font-outfit font-black text-brand-navy mb-6">Ready to Experience GU TECH?</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                        <Button size="lg">Apply Now</Button>
                    </a>
                    <a href="/faculty">
                        <Button variant="outline" size="lg">Meet Our Faculty</Button>
                    </a>
                </div>
            </section>
        </div>
    );
}
