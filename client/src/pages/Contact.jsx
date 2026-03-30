import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        inquiryType: 'Admissions',
        message: ''
    });
    const [status, setStatus] = useState({ loading: false, success: false, error: '' });

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ loading: true, success: false, error: '' });

        try {
            const res = await fetch('http://localhost:5000/api/inquiries/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            
            if (data.success) {
                setStatus({ loading: false, success: true, error: '' });
                setFormData({ firstName: '', lastName: '', email: '', inquiryType: 'Admissions', message: '' });
            } else {
                setStatus({ loading: false, success: false, error: data.message });
            }
        } catch (err) {
            setStatus({ loading: false, success: false, error: 'Server error. Please try again.' });
        }
    };
    return (
        <div className="w-full bg-brand-light">
            <section className="bg-brand-navy py-24 text-center px-6 relative overflow-hidden">
                <h1 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">Contact Admissions & Admin</h1>
                <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                    We're here to answer your questions and guide you through the GUTECH experience.
                </p>
            </section>

            <section className="py-16">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <h2 className="text-3xl font-outfit font-bold text-brand-navy">Get in Touch</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                Whether you're a prospective student, a researcher looking to collaborate, or alumni staying connected, our doors and inboxes are always open.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-6 mt-8">
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mb-4"><MapPin size={24} /></div>
                                    <h4 className="font-bold text-brand-navy mb-2">Main Campus</h4>
                                    <p className="text-sm text-gray-500">Plot #16, Sector 47, Korangi Creek Rd,<br />Korangi Creek, Karachi 75190</p>
                                </div>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mb-4"><Phone size={24} /></div>
                                    <h4 className="font-bold text-brand-navy mb-2">Phone Inquiries</h4>
                                    <p className="text-sm text-gray-500">+92 3114 488324<br />Mon-Sat 9AM-5PM</p>
                                </div>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mb-4"><Mail size={24} /></div>
                                    <h4 className="font-bold text-brand-navy mb-2">Email Directory</h4>
                                    <p className="text-sm text-gray-500">Admissions: admissions@gutech.edu.pk<br />General: info@gutech.edu.pk</p>
                                </div>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mb-4"><Clock size={24} /></div>
                                    <h4 className="font-bold text-brand-navy mb-2">Visiting Hours</h4>
                                    <p className="text-sm text-gray-500">Monday - Saturday<br />09:00 AM - 05:00 PM</p>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="glass-panel text-white rounded-2xl shadow-2xl p-8 md:p-10 border-white/10">
                            {status.success ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    </div>
                                    <h3 className="text-3xl font-outfit font-bold text-brand-navy mb-4">Message Sent!</h3>
                                    <p className="text-gray-500 mb-8 text-lg">Thank you for reaching out. Our team will get back to you shortly.</p>
                                    <Button onClick={() => setStatus({ ...status, success: false })}>Send Another Message</Button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-outfit font-bold text-brand-navy mb-6">Send a Message</h3>
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                                <input 
                                                    type="text" 
                                                    name="firstName"
                                                    value={formData.firstName}
                                                    onChange={handleChange}
                                                    required
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-md px-4 py-2.5 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all" 
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                                <input 
                                                    type="text" 
                                                    name="lastName"
                                                    value={formData.lastName}
                                                    onChange={handleChange}
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-md px-4 py-2.5 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all" 
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                            <input 
                                                type="email" 
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full bg-gray-50 border border-gray-200 rounded-md px-4 py-2.5 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all" 
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Inquiry Type</label>
                                            <select 
                                                name="inquiryType"
                                                value={formData.inquiryType}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border border-gray-200 rounded-md px-4 py-2.5 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all"
                                            >
                                                <option>Admissions</option>
                                                <option>Academic Programs</option>
                                                <option>Research Collaborations</option>
                                                <option>General Inquiry</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                            <textarea 
                                                name="message"
                                                rows="4" 
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                className="w-full bg-gray-50 border border-gray-200 rounded-md px-4 py-2.5 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all resize-none"
                                            ></textarea>
                                        </div>
                                        {status.error && <p className="text-red-500 text-sm font-bold">{status.error}</p>}
                                        <Button type="submit" className="w-full" disabled={status.loading}>
                                            {status.loading ? 'Sending...' : 'Submit Inquiry'} <span className="ml-2">&rarr;</span>
                                        </Button>
                                    </form>
                                </>
                            )}
                        </div>

                    </div>
                </div>
            </section>

            <section className="h-96 w-full">
                <iframe
                    title="GU TECH Location"
                    src="https://www.google.com/maps?q=Plot+16,+Sector+47,+Korangi+Creek+Rd,+Karachi+75190&output=embed"
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                />
            </section>
        </div>
    );
}
