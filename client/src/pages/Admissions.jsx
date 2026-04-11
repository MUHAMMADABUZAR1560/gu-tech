import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from '../components/ui/Button';

const steps = [
    { num: '01', title: 'Explore Programs & Eligibility', desc: 'Review program offerings and eligibility criteria. Minimum 12 years education with 50% for BBA/BS CS; 16 years for MS IB&F.' },
    { num: '02', title: 'Review Selection Process', desc: 'Selection is based on past academic performance, an admission test (GSAT/SAT/HEC-NAT), and an interview if required.' },
    { num: '03', title: 'Fill Application Form', desc: 'Fill in the online admission application form for the program of your choice via the GU TECH portal.' },
    { num: '04', title: 'Submit Documents', desc: 'Send required documents along with your application form to admissions@gutech.edu.pk.' },
    { num: '05', title: 'Stay in Touch', desc: 'Stay active with the admissions team on your provided email and contact number for further guidance and updates.' },
];

const tests = [
    { name: 'GSAT', full: 'GU Tech Standard Admission Test', note: 'Primary test conducted by GU TECH' },
    { name: 'SAT', full: 'Scholastic Aptitude Test', note: 'International standard' },
    { name: 'HEC-NAT/HAT', full: 'Higher Education Commission Test', note: 'National test accepted' },
    { name: 'USAT', full: 'USAT GS/COM/E', note: 'Valid alternative score' },
];

export function Admissions() {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.step-card', 
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.12, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: '.steps-section', start: 'top 75%' } }
            );
            gsap.fromTo('.test-card', 
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(1.2)', scrollTrigger: { trigger: '.tests-section', start: 'top 80%' } }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={ref} className="w-full bg-brand-light">
            <section className="bg-brand-navy section-padding text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg')] bg-cover bg-center opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/90 to-transparent z-10"></div>
                <div className="relative z-20 max-w-3xl mx-auto">
                    <h1 className="text-white mb-4 uppercase">Admissions</h1>
                    <p className="text-xl text-brand-gold mb-8">GU TECH is now taking admissions. Join our growing community of innovators and ethical leaders.</p>
                    <Button size="lg" as="a" href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank">Apply Now →</Button>
                </div>
            </section>

            {/* Eligibility */}
            <section className="section-gray">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Requirements</h2>
                        <h3 className="text-4xl font-outfit font-bold text-brand-navy">Eligibility Criteria</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
                        <div className="bg-white rounded-xl p-5 sm:p-8 border-t-4 border-brand-gold shadow-sm">
                            <h4 className="text-lg sm:text-xl font-outfit font-bold text-brand-navy mb-2 sm:mb-3">BBA & BS CS</h4>
                            <p className="text-gray-600 text-xs sm:text-base leading-relaxed"><strong>12 years education</strong> with min <strong>50%</strong> required.</p>
                        </div>
                        <div className="bg-brand-navy rounded-xl p-5 sm:p-8 border-t-4 border-brand-gold relative overflow-hidden">
                            <h4 className="text-lg sm:text-xl font-outfit font-bold text-brand-gold mb-2 sm:mb-3">MS IB&F</h4>
                            <p className="text-white/80 text-xs sm:text-base leading-relaxed"><strong>16 years education</strong> with min <strong>50% (Annual)</strong> or <strong>2.0 CGPA</strong>.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Steps */}
            <section className="section-gray steps-section !bg-brand-light">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">How to Apply</h2>
                        <h3 className="text-4xl font-outfit font-bold text-brand-navy">Step-by-Step Guide to Apply</h3>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                        {steps.map((s) => (
                            <div key={s.num} className="step-card bg-white p-4 sm:p-8 rounded-xl shadow-sm border border-gray-100 group">
                                <div className="text-2xl sm:text-4xl font-outfit font-bold text-brand-gold/30 mb-2 sm:mb-4 group-hover:text-brand-gold transition-colors">{s.num}</div>
                                <h4 className="text-sm sm:text-lg font-outfit font-bold text-brand-navy mb-1 sm:mb-2">{s.title}</h4>
                                <p className="text-gray-500 text-[10px] sm:text-sm leading-tight">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Acceptable Tests */}
            <section className="section-white tests-section">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Test Requirements</h2>
                        <h3 className="text-4xl font-outfit font-bold text-brand-navy">Acceptable Admission Tests</h3>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 max-w-5xl mx-auto">
                        {tests.map((t, i) => (
                            <div key={i} className="test-card bg-brand-light rounded-xl p-4 sm:p-6 border border-gray-100 text-center group">
                                <div className="text-xl sm:text-3xl font-outfit font-bold text-brand-gold mb-1 sm:mb-2">{t.name}</div>
                                <p className="text-brand-navy font-bold text-[10px] sm:text-sm mb-0.5">{t.full}</p>
                                <p className="text-gray-500 text-[8px] sm:text-xs">{t.note}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-sm text-gray-500 mt-6">Note: GU Tech reserves the right to accept/reject test scores (other than GSAT) on a case-by-case basis.</p>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-brand-navy text-white text-center px-6">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-4xl font-outfit font-bold mb-4">Ready to Begin?</h2>
                    <p className="text-gray-300 mb-8 text-lg">Submit documents to <a href="mailto:admissions@gutech.edu.pk" className="text-brand-gold hover:underline">admissions@gutech.edu.pk</a> or call <a href="tel:+923114488324" className="text-brand-gold hover:underline">+92 3114 488324</a></p>
                    <Button size="lg" as="a" href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank">Start Your Application</Button>
                </div>
            </section>
        </div>
    );
}
