import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-brand-navy text-white pt-20 pb-10">
            <div className="max-w-[1280px] mx-auto px-6 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Newsletter Col */}
                    <div className="space-y-6">
                        <h4 className="font-outfit font-semibold text-lg text-white">Newsletter</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Stay updated with the latest research, campus events, and academic highlights from GUTECH.
                        </p>
                        <form 
                            onSubmit={async (e) => {
                                e.preventDefault();
                                const email = e.target.email.value;
                                if (!email) return;
                                try {
                                    const res = await fetch('http://localhost:5000/api/inquiries/subscribe', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ email })
                                    });
                                    const data = await res.json();
                                    if (data.success) {
                                        alert('Thank you for subscribing!');
                                        e.target.reset();
                                    }
                                } catch (err) {
                                    console.error('Subscription error:', err);
                                }
                            }}
                            className="relative"
                        >
                            <input 
                                type="email" 
                                name="email"
                                placeholder="Your email address" 
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors pr-12"
                                required
                            />
                            <button 
                                type="submit"
                                className="absolute right-2 top-1.5 w-9 h-9 bg-brand-gold text-brand-navy rounded-md flex items-center justify-center hover:bg-white transition-colors"
                            >
                                <Mail size={18} />
                            </button>
                        </form>
                    </div>
                    <div className="space-y-6">
                        <Link to="/" className="inline-block transition-transform hover:scale-[1.02]">
                            <img 
                                src="https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png/v1/fill/w_374,h_132,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/GU%20TECH%20logo%20(Full)-06.png" 
                                alt="GU TECH Logo" 
                                className="h-14 w-auto brightness-0 invert"
                            />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Ghazali University School of Technology. Nurturing skillful professionals and ethical leadership which drives meaningful socio-economic impact.
                        </p>
                        <div className="flex items-center gap-4">
                            {/* LinkedIn */}
                            <a href="https://www.linkedin.com/company/gu-tech-ghazali-university-school-of-technology" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0077b5] hover:border-[#0077b5] transition-all duration-300 group shadow-lg">
                                <svg className="w-4 h-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24"><path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.58c-1.14 0-2.06-.93-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.13-.92 2.06-2.06 2.06zM20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67h-3.56V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28z"/></svg>
                            </a>
                            {/* Facebook */}
                            <a href="https://www.facebook.com/gutech.official/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#1877f2] hover:border-[#1877f2] transition-all duration-300 group shadow-lg">
                                <svg className="w-5 h-5 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                            </a>
                            {/* Instagram */}
                            <a href="https://www.instagram.com/gutech.official/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:border-transparent transition-all duration-300 group shadow-lg">
                                <svg className="w-5 h-5 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849s-.011 3.584-.069 4.849c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.849-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849s.012-3.584.07-4.849c.149-3.249 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.337 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.337-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.338-2.617-6.78-6.98-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.415 0 .832-.191 1.133-.526.3-.335.441-.75.441-1.186 0-.795-.645-1.441-1.441-1.441z"/></svg>
                            </a>
                            {/* WhatsApp */}
                            <a href="https://wa.me/923114488324" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#25d366] hover:border-[#25d366] transition-all duration-300 group shadow-lg">
                                <svg className="w-5 h-5 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-outfit font-semibold text-lg mb-6 text-white">Programs</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link to="/programs/cs" className="hover:text-brand-gold transition-colors interactive">BS Computer Science</Link></li>
                            <li><Link to="/programs/bba" className="hover:text-brand-gold transition-colors interactive">BBA (Hons)</Link></li>
                            <li><Link to="/programs/islamic-finance" className="hover:text-brand-gold transition-colors interactive">MS Islamic Banking & Finance</Link></li>
                            <li><Link to="/fee-structure" className="hover:text-brand-gold transition-colors interactive">Fee Structure</Link></li>
                        </ul>
                    </div>

                    {/* University */}
                    <div>
                        <h4 className="font-outfit font-semibold text-lg mb-6 text-white">University</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link to="/about" className="hover:text-brand-gold transition-colors interactive">About GU TECH</Link></li>
                            <li><Link to="/faculty" className="hover:text-brand-gold transition-colors interactive">Our Faculty</Link></li>
                            <li><Link to="/research" className="hover:text-brand-gold transition-colors interactive">Research (IIC)</Link></li>
                            <li><Link to="/admissions" className="hover:text-brand-gold transition-colors interactive">Admissions</Link></li>
                            <li><Link to="/news" className="hover:text-brand-gold transition-colors interactive">News & Updates</Link></li>
                            <li><Link to="/careers" className="hover:text-brand-gold transition-colors interactive">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-outfit font-semibold text-lg mb-6 text-white">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-brand-gold flex-shrink-0 mt-0.5" />
                                <span>Plot #16, Sector 47, Korangi Creek Rd, Karachi 75190</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-brand-gold flex-shrink-0" />
                                <a href="tel:+923114488324" className="hover:text-brand-gold transition-colors">+92 3114 488324</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-brand-gold flex-shrink-0" />
                                <a href="mailto:info@gutech.edu.pk" className="hover:text-brand-gold transition-colors interactive">info@gutech.edu.pk</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
                    <p>&copy; {new Date().getFullYear()} GUTECH. All rights reserved.</p>
                    <div className="flex gap-6 items-center">
                        <Link to="/login" className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all duration-300 font-bold uppercase tracking-widest text-[10px]">Staff Portal</Link>
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
