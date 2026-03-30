import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const programs = [
    {
        name: 'BBA / BS Accounting & Finance / BS Business Analytics',
        creditHour: '14,000',
        highlight: false,
    },
    {
        name: 'BS Computer Science',
        creditHour: '16,000',
        highlight: true,
    },
    {
        name: 'MS Islamic Banking & Finance',
        creditHour: '14,000',
        highlight: false,
    },
];

const oneTimeFees = [
    { label: 'Application Processing Fee & GSAT Fee*', amount: '1,000' },
    { label: 'Admission Fee* (one-time, non-refundable)', amount: '10,000' },
    { label: 'Security Deposit** (Refundable)', amount: '10,000' },
];

export function FeeStructure() {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.fee-row', 
                { x: -30, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: '.fee-table', start: 'top 80%' } }
            );
            gsap.fromTo('.prog-card', 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.55, ease: 'power2.out', scrollTrigger: { trigger: '.prog-grid', start: 'top 80%' } }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={ref} className="w-full pt-20 bg-brand-light">

            {/* Hero */}
            <section className="py-24 bg-brand-navy text-center px-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#991D20 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                <div className="relative z-10">
                    <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-4" />
                    <h1 className="text-5xl md:text-6xl font-outfit font-black text-white mb-4">Fee Structure</h1>
                    <p className="text-gray-300 text-lg max-w-xl mx-auto">Transparent, merit-scholarships and financial assistance options available for eligible students.</p>
                </div>
            </section>

            {/* One-Time Fees */}
            <section className="py-24 bg-white">
                <div className="max-w-[900px] mx-auto px-6 md:px-10">
                    <div className="text-center mb-14">
                        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Initial Fees</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy">One-Time Payments</h3>
                    </div>
                    <div className="fee-table bg-brand-light rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                        {oneTimeFees.map((f, i) => (
                            <div key={i} className={`fee-row flex items-center justify-between px-8 py-5 ${i < oneTimeFees.length - 1 ? 'border-b border-gray-100' : ''}`}>
                                <div className="flex items-center gap-3">
                                    <CheckCircle size={16} className="text-brand-gold shrink-0" />
                                    <span className="text-gray-700 font-medium">{f.label}</span>
                                </div>
                                <span className="font-outfit font-black text-brand-navy text-lg">PKR {f.amount}/-</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-4 px-2">*One-time payments, non-refundable and non-transferable. **Security deposit is charged once and is refundable.</p>
                </div>
            </section>

            {/* Per Credit Hour */}
            <section className="py-24 bg-brand-light">
                <div className="max-w-[1100px] mx-auto px-6 md:px-10">
                    <div className="text-center mb-14">
                        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Semester Fees</h2>
                        <h3 className="text-4xl font-outfit font-black text-brand-navy">Per Credit Hour Rates</h3>
                    </div>
                    <div className="prog-grid grid md:grid-cols-3 gap-6">
                        {programs.map((p, i) => (
                            <div key={i} className={`prog-card rounded-2xl p-8 text-center transition-colors duration-300 ${p.highlight ? 'bg-brand-navy text-white shadow-2xl shadow-brand-navy/20 scale-[1.02]' : 'bg-white text-brand-navy border border-gray-100'}`}>
                                {p.highlight && <div className="inline-block bg-brand-gold text-white text-xs font-black px-3 py-1 rounded-full uppercase mb-4 tracking-wide">Most Popular</div>}
                                <h4 className={`text-base font-semibold mb-6 leading-snug ${p.highlight ? 'text-gray-300' : 'text-gray-600'}`}>{p.name}</h4>
                                <div className={`text-5xl font-outfit font-black mb-1 ${p.highlight ? 'text-brand-gold' : 'text-brand-navy'}`}>
                                    {p.creditHour}
                                </div>
                                <div className={`text-sm mb-6 ${p.highlight ? 'text-gray-400' : 'text-gray-500'}`}>PKR / Credit Hour</div>
                                <Link to="/admissions">
                                    <Button
                                        className={p.highlight ? 'w-full' : 'w-full bg-brand-light text-brand-navy border border-gray-200 hover:bg-brand-navy hover:text-white'}
                                        variant={p.highlight ? 'primary' : 'ghost'}
                                    >
                                        Apply Now
                                    </Button>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Notes & Bank Details */}
            <section className="py-24 bg-white">
                <div className="max-w-[900px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10">
                    <div>
                        <h3 className="text-2xl font-outfit font-bold text-brand-navy mb-5">Important Notes</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            {[
                                'Fee amounts are excluding tax.',
                                'Total semester fee based on standard courses for that semester.',
                                'Semester Exam fees of PKR 10,000 charged separately.',
                                'Fee structure is subject to change with or without prior notice.',
                                'Merit scholarships and financial assistance options are available.',
                            ].map((note, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0" />
                                    {note}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-brand-light rounded-2xl p-8 border border-gray-100">
                        <h3 className="text-2xl font-outfit font-bold text-brand-navy mb-5">Bank Account Details</h3>
                        <div className="space-y-3 text-sm">
                            {[
                                ['Account Title', 'ONE NATION FOUNDATION'],
                                ['Account No.', '1063004169854142'],
                                ['Bank', 'National Bank of Pakistan'],
                                ['IBAN', 'PK42 NBPA 1063 0041 6985 4142'],
                            ].map(([k, v]) => (
                                <div key={k} className="flex flex-col gap-0.5">
                                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-wide">{k}</span>
                                    <span className="text-brand-navy font-semibold font-mono text-sm">{v}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-gray-400 mt-5 leading-relaxed">Deposit the fee and email the scanned slip to <a href="mailto:admissions@gutech.edu.pk" className="text-brand-gold hover:underline">admissions@gutech.edu.pk</a> with your name, CNIC, and program name.</p>
                    </div>
                </div>
            </section>

            {/* Scholarship CTA */}
            <section className="py-20 bg-brand-navy text-white text-center px-6">
                <h2 className="text-3xl font-outfit font-black mb-3">Need Financial Assistance?</h2>
                <p className="text-gray-300 mb-8">50% Tuition Fee scholarships available for eligible students. Merit-based & need-based options.</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <a href="https://alghazaliuniversity.arpl.pk/registration_form.php" target="_blank" rel="noreferrer">
                        <Button>Apply Now</Button>
                    </a>
                    <Link to="/contact">
                        <Button variant="outline">Contact Admissions</Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
