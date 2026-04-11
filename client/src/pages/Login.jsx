import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { Button } from '../components/ui/Button';
import { ShieldCheck, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';

export function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState(null);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const formRef = useRef(null);
    const bgRef = useRef(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/inquiries/settings');
                const data = await res.json();
                if (data.success) setSettings(data.data);
            } catch (err) {
                console.error('Error fetching settings:', err);
            }
        };
        fetchSettings();
    }, []);

    useEffect(() => {
        // Entrance animation
        const ctx = gsap.context(() => {
            gsap.fromTo('.login-card', 
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power3.out'
                }
            );
            
            gsap.fromTo('.login-elements > *', 
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.8,
                    delay: 0.3,
                    ease: 'power2.out'
                }
            );

            // Animated background elements
            gsap.to('.bg-blob', {
                x: 'random(-100, 100)',
                y: 'random(-100, 100)',
                duration: 'random(10, 20)',
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        }, formRef);

        return () => ctx.revert();
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        // Simulated network delay
        setTimeout(() => {
            setLoading(false);
            if (password === settings?.staffEntryKey) {
                navigate('/admin');
            } else {
                setError('Invalid Staff Entry Key. Please contact administrator.');
                gsap.fromTo('.login-card', 
                    { x: -10 }, 
                    { x: 10, duration: 0.1, repeat: 5, yoyo: true, ease: 'linear' }
                );
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-brand-navy relative overflow-hidden font-inter" ref={formRef}>
            
            {/* Ambient Background */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" ref={bgRef}>
                <div className="bg-blob absolute top-[10%] left-[15%] w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px]" />
                <div className="bg-blob absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[120px]" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            </div>

            <div className="login-card w-full max-w-md relative z-10 px-6">
                <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 shadow-2xl">
                    
                    {/* Header */}
                    <div className="text-center mb-10 login-elements">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-brand-gold text-brand-navy mb-6 shadow-2xl shadow-brand-gold/20">
                            <ShieldCheck size={40} strokeWidth={1.5} />
                        </div>
                        <h1 className="text-3xl font-outfit font-black text-white mb-2 tracking-tight">Staff Portal</h1>
                        <p className="text-gray-400 text-sm font-medium uppercase tracking-widest italic">Authorized Personal Only</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-6 login-elements">
                        <div>
                            <label className="block text-xs font-bold text-brand-gold uppercase tracking-[0.2em] mb-2 px-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors" size={18} />
                                <input 
                                    type="email" 
                                    required
                                    placeholder="admin@gutech.edu.pk"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold/50 focus:bg-white/[0.08] transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-brand-gold uppercase tracking-[0.2em] mb-2 px-1">Secret Key</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors" size={18} />
                                <input 
                                    type="password" 
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold/50 focus:bg-white/[0.08] transition-all"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-widest p-4 rounded-xl animate-pulse">
                                {error}
                            </div>
                        )}

                        <div className="pt-4">
                            <Button 
                                type="submit" 
                                disabled={loading}
                                className="w-full h-14 bg-brand-gold hover:bg-[#7a1518] text-brand-navy hover:text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-brand-gold/10 transition-all border-none"
                            >
                                {loading ? (
                                    <span className="flex items-center gap-2">
                                        <Loader2 size={20} className="animate-spin" /> Verifying Credentials...
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2">
                                        Enter Dashboard <ArrowRight size={20} />
                                    </span>
                                )}
                            </Button>
                        </div>
                    </form>

                    {/* Footer */}
                    <div className="mt-10 pt-8 border-t border-white/5 text-center login-elements">
                        <p className="text-gray-500 text-xs">
                            Problems accessing account? Contact <br />
                            <span className="text-brand-gold font-bold">IT Administration</span> at Karachi Campus.
                        </p>
                    </div>
                </div>

                <div className="mt-8 text-center login-elements">
                    <button 
                        onClick={() => navigate('/')}
                        className="text-gray-500 hover:text-white transition-colors text-sm font-medium inline-flex items-center gap-2"
                    >
                         ← Back to Main Website
                    </button>
                </div>
            </div>

            {/* Accented side decor */}
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-brand-gold/30 to-transparent" />
        </div>
    );
}
