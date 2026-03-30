import React from 'react';
import { cn } from '../../utils/cn';

export function Button({ variant = 'primary', size = 'md', className, children, as: Tag = 'button', ...props }) {
    const base = [
        'inline-flex items-center justify-center font-outfit font-semibold rounded-xl',
        'transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:pointer-events-none',
        'relative overflow-hidden group select-none',
    ].join(' ');

    const variants = {
        primary: [
            'bg-brand-gold text-white',
            'hover:bg-[#7a1518] hover:shadow-xl hover:shadow-brand-gold/25',
            'active:scale-[0.97]',
        ].join(' '),
        secondary: [
            'bg-transparent border-2 border-brand-navy text-brand-navy',
            'hover:bg-brand-navy hover:text-white hover:shadow-lg',
            'active:scale-[0.97]',
        ].join(' '),
        ghost: [
            'bg-transparent text-current',
            'hover:text-brand-gold',
        ].join(' '),
        dark: [
            'bg-brand-navy text-white',
            'hover:bg-[#2d2d2b] hover:shadow-xl',
            'active:scale-[0.97]',
        ].join(' '),
        outline: [
            'bg-transparent border border-white/30 text-white',
            'hover:bg-white/10 hover:border-white',
        ].join(' '),
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm gap-1.5',
        md: 'px-6 py-3 text-sm gap-2',
        lg: 'px-9 py-4 text-base gap-2',
    };

    return (
        <Tag className={cn(base, variants[variant], sizes[size], className)} {...props}>
            {/* Shimmer effect on hover for primary */}
            {variant === 'primary' && (
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 pointer-events-none" />
            )}
            <span className="relative z-10 flex items-center gap-inherit">{children}</span>
        </Tag>
    );
}
