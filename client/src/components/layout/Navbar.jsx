import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import gsap from 'gsap';

const navLinks = [
    { name: 'Home', path: '/' },
    {
        name: 'About',
        path: '/about',
        children: [
            { name: 'About GU TECH', path: '/about' },
            { name: 'Our Faculty', path: '/faculty' },
            { name: 'Careers at GUTECH', path: '/careers' },
        ]
    },
    {
        name: 'Programs',
        path: '/programs',
        children: [
            { name: 'All Programs', path: '/programs' },
            { name: 'BS Computer Science', path: '/programs/cs' },
            { name: 'BBA (Hons)', path: '/programs/bba' },
            { name: 'MS Islamic Banking & Finance', path: '/programs/islamic-finance' },
            { name: 'MS Data Science & AI', path: '/programs/data-science-ai' },
        ]
    },
    {
        name: 'Admissions',
        path: '/admissions',
        children: [
            { name: 'Admission Process', path: '/admissions' },
            { name: 'Fee Structure', path: '/fee-structure' },
        ]
    },
    {
        name: 'Research',
        path: '/research',
        children: [
            { name: 'Innovation Center', path: '/research' },
            { name: 'Design Thinking Hub', path: '/design-thinking' },
        ]
    },
    { name: 'News', path: '/news' },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [settings, setSettings] = useState(null);
    const location = useLocation();
    const navRef = useRef(null);

    const fetchSettings = async () => {
        try {
            const res = await fetch('/api/inquiries/settings');
            if (!res.ok) return;
            const data = await res.json();
            if (data.success) setSettings(data.data);
        } catch (err) {
            console.error('Error fetching settings:', err);
        }
    };

    useEffect(() => {
        fetchSettings();
        // Check for settings updates every minute
        const interval = setInterval(fetchSettings, 60000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
        setOpenDropdown(null);
    }, [location.pathname]);

    // Animate mobile menu open/close
    useEffect(() => {
        if (mobileMenuOpen) {
            gsap.fromTo('.mobile-menu-panel',
                { x: '100%', opacity: 0 },
                { x: '0%', opacity: 1, duration: 0.4, ease: 'power3.out' }
            );
            gsap.fromTo('.mobile-nav-item',
                { x: 40, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.06, delay: 0.15, duration: 0.35, ease: 'power2.out' }
            );
        }
    }, [mobileMenuOpen]);

    const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

    return (
        <>
            {/* Alert Banner */}
            {settings?.alertBanner?.active && (
                <div 
                    className={cn(
                        "w-full py-2.5 px-6 flex items-center justify-center text-center text-white text-[11px] font-black uppercase tracking-[0.2em] relative z-[60] overflow-hidden",
                        settings.alertBanner.color || "bg-red-600"
                    )}
                >
                    <div className="flex items-center gap-4 animate-scroll-text whitespace-nowrap">
                        <span>{settings.alertBanner.text}</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span>{settings.alertBanner.text}</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span>{settings.alertBanner.text}</span>
                    </div>
                </div>
            )}
            
            <header
                ref={navRef}
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-[8px] will-change-transform',
                    settings?.alertBanner?.active ? 'mt-0' : '', // Placeholder for shift if needed
                    isScrolled
                        ? 'bg-white/70 shadow-lg border-b border-white/20 py-3'
                        : 'bg-brand-navy/80 py-5 border-b border-white/5'
                )}
            >
                <div className="max-w-[1340px] mx-auto px-6 md:px-10 flex justify-between items-center">

                    <Link to="/" className="flex items-center gap-3 transition-transform hover:scale-[1.02]">
                        <img 
                            src="https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png/v1/fill/w_374,h_132,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/GU%20TECH%20logo%20(Full)-06.png" 
                            alt="GU TECH Logo" 
                            className={cn(
                                "h-12 w-auto transition-all duration-300",
                                isScrolled ? "" : "brightness-0 invert"
                            )}
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative"
                                onMouseEnter={() => link.children && setOpenDropdown(link.name)}
                                onMouseLeave={() => setOpenDropdown(null)}
                            >
                                {link.children ? (
                                    <button
                                        className={cn(
                                            'navbar-link flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all duration-200',
                                            isActive(link.path)
                                                ? 'text-brand-gold'
                                                : isScrolled ? 'text-brand-navy hover:text-brand-gold hover:bg-gray-50' : 'text-white/90 hover:text-white hover:bg-white/10',
                                            openDropdown === link.name && (isScrolled ? 'bg-gray-50' : 'bg-white/10')
                                        )}
                                    >
                                        {link.name}
                                        <ChevronDown size={14} className={cn('transition-transform duration-200', openDropdown === link.name ? 'rotate-180' : '')} />
                                    </button>
                                ) : (
                                    <Link
                                        to={link.path}
                                        className={cn(
                                            'navbar-link px-4 py-2 rounded-lg transition-all duration-200 block',
                                            isActive(link.path)
                                                ? 'text-brand-gold'
                                                : isScrolled ? 'text-brand-navy hover:text-brand-gold hover:bg-gray-50' : 'text-white/90 hover:text-white hover:bg-white/10'
                                        )}
                                    >
                                        {link.name}
                                    </Link>
                                )}

                                {/* Dropdown */}
                                {link.children && (
                                <div className={cn(
                                    'absolute top-full left-1/2 -translate-x-1/2 w-64 pt-2 overflow-hidden transition-all duration-200 origin-top',
                                        openDropdown === link.name
                                            ? 'opacity-100 scale-100 pointer-events-auto translate-y-0'
                                            : 'opacity-0 scale-95 pointer-events-none -translate-y-2'
                                    )}>
                                        <div className="glass-panel rounded-2xl shadow-2xl shadow-black/20 p-2">
                                            {link.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    to={child.path}
                                                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-brand-navy font-bold hover:bg-gray-50 transition-all duration-150 group/item"
                                                >
                                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold/40 group-hover/item:bg-brand-gold transition-colors shrink-0"></div>
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        <div className="ml-4 pl-4 border-l border-white/20">
                            <Link to="/contact">
                                <Button variant="primary" size="sm" className="pulse-ring">Get in Touch</Button>
                            </Link>
                        </div>
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        className={cn(
                            'lg:hidden p-2.5 rounded-xl transition-all interactive',
                            isScrolled ? 'text-brand-navy hover:bg-gray-100' : 'text-white hover:bg-white/10'
                        )}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)}>
                    <div className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" />
                </div>
            )}

            {/* Mobile Panel */}
            <div className={cn(
                'mobile-menu-panel fixed top-0 right-0 bottom-0 w-80 max-w-full z-50 lg:hidden bg-white shadow-2xl flex flex-col',
                !mobileMenuOpen && 'hidden'
            )}>
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <Link to="/" className="flex items-center">
                        <img 
                            src="https://static.wixstatic.com/media/a93df4_ad7f50b2341943628eb8bfedc7a36aaa~mv2.png/v1/fill/w_374,h_132,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/GU%20TECH%20logo%20(Full)-06.png"
                            alt="GU TECH"
                            className="h-10 w-auto"
                        />
                    </Link>
                    <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 interactive">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-1">
                    {navLinks.map((link) => (
                        <div key={link.name} className="mobile-nav-item">
                            <Link
                                to={link.path}
                                className={cn(
                                    'flex items-center gap-3 px-4 py-3.5 rounded-xl font-outfit font-semibold text-base transition-all',
                                    isActive(link.path)
                                        ? 'bg-brand-gold/10 text-brand-gold'
                                        : 'text-brand-navy hover:bg-gray-50 hover:text-brand-gold'
                                )}
                            >
                                {link.name}
                            </Link>
                            {link.children && (
                                <div className="ml-3 mt-1 space-y-0.5">
                                    {link.children.slice(1).map((child) => (
                                        <Link
                                            key={child.name}
                                            to={child.path}
                                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-500 hover:text-brand-gold rounded-lg transition-colors"
                                        >
                                            <span className="w-1 h-1 rounded-full bg-brand-gold/50 shrink-0" />
                                            {child.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="p-6 border-t border-gray-100">
                    <Link to="/contact">
                        <Button variant="primary" className="w-full">Get in Touch</Button>
                    </Link>
                    <p className="text-xs text-gray-400 text-center mt-4">admissions@gutech.edu.pk</p>
                </div>
            </div>
        </>
    );
}
