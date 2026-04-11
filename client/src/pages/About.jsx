import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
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
            <section className="section-navy relative overflow-hidden bg-pattern-circles-white">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/90 to-transparent z-10"></div>
                <img
                    src="https://static.wixstatic.com/media/23be4b_3ec27f8c555343c5b7828f9c6e83eb13~mv2.jpg"
                    alt="GU TECH Library"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                />

                <div className="relative z-20 max-w-4xl mx-auto text-center">
                    <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-6" />
                    <h1 className="text-white mb-6 uppercase">About GU TECH</h1>
                    <p className="text-xl md:text-2xl text-brand-gold font-medium tracking-wide max-w-2xl mx-auto uppercase">
                        Innovation | Integrity | Revelation
                    </p>
                </div>
            </section>

            {/* Intro */}
            <section className="section-white about-content bg-pattern-circles-left">
                <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div className="reveal-item">
                        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Our Identity</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy mb-6">Cutting-edge & Dynamic</h3>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            Welcome to GU TECH, a cutting-edge and dynamic institution founded in 2023 in Pakistan. Committed to delivering exceptional education infused with strong moral values, we strive to cultivate inquisitive and brilliant minds. 
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Our goal is to empower students to address real-world challenges with a blend of academic excellence and ethical principles. We are dedicated to nurturing students as skillful professionals and ethical leaders for a better society.
                        </p>
                    </div>
                    <div className="reveal-item relative">
                        <div className="rounded-3xl overflow-hidden shadow-2xl skew-y-1">
                            <img src="https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg" alt="GU TECH Campus" referrerPolicy="no-referrer" loading="lazy" className="w-full h-[450px] object-cover" />
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-brand-gold p-8 rounded-2xl text-white shadow-xl hidden md:block">
                            <div className="text-4xl font-black font-outfit">Est. 2023</div>
                            <div className="text-sm font-bold uppercase tracking-widest opacity-80">Karachi, Pakistan</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="section-navy !bg-brand-navy !text-white overflow-hidden bg-pattern-circles-white">
                <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-12">
                    <div className="bg-white/5 border border-white/10 p-12 rounded-3xl relative group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Eye size={120} />
                        </div>
                        <Target className="text-brand-gold mb-6" size={48} />
                        <h2 className="text-white mb-6 uppercase tracking-tighter">Our Vision</h2>
                        <p className="text-xl text-gray-300 leading-relaxed italic">
                            "A world led by highly capable professionals with a strong sense of truth, justice and consideration for humanity driven by revelation."
                        </p>
                    </div>
                    <div className="bg-brand-gold p-12 rounded-3xl relative text-brand-navy group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Award size={120} />
                        </div>
                        <HeartHandshake className="text-brand-navy mb-6" size={48} />
                        <h2 className="text-brand-navy mb-6 uppercase tracking-tighter">Our Mission</h2>
                        <p className="text-xl font-medium leading-relaxed italic">
                            "To nurture exceptional leaders in business, IT, and sciences instilled with strong ethical values and a passion to serve humanity inspired by divine revelation."
                        </p>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="section-white values-grid bg-pattern-circles">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-gold text-sm font-bold uppercase tracking-widest mb-2">Why GU TECH</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy">Excellence in Every Pillar</h3>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
                        {[
                            { icon: <Users size={24} />, title: "Elite Faculty", desc: "Expertise from world-leading schools." },
                            { icon: <BookOpen size={24} />, title: "Market Ready", desc: "Curriculums designed for the job market." },
                            { icon: <HeartHandshake size={24} />, title: "Values First", desc: "Ethical lead for responsible leadership." },
                        ].map((v, i) => (
                            <div key={i} className="value-card bg-brand-light p-4 sm:p-10 rounded-xl border border-gray-100 group">
                                <div className="text-brand-gold mb-3 sm:mb-6 group-hover:scale-110 transition-transform">{v.icon}</div>
                                <h4 className="text-sm sm:text-2xl font-outfit font-bold text-brand-navy mb-1 sm:mb-4">{v.title}</h4>
                                <p className="text-gray-500 text-[10px] sm:text-base leading-tight">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="section-padding bg-brand-light border-t border-gray-100 text-center">
                <h3 className="text-brand-navy mb-6 uppercase tracking-tighter">Ready to Experience GU TECH?</h3>
                <div className="flex flex-wrap justify-center gap-4">
                    <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                        <Button size="lg">Apply Now</Button>
                    </a>
                    <Link to="/faculty">
                        <Button variant="outline" size="lg">Meet Our Faculty</Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
