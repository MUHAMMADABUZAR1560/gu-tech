import React from 'react';

export function BackgroundPatterns() {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
            {/* Top Right Concentric Pattern */}
            <svg 
                className="absolute -right-[10%] -top-[5%] w-[80%] h-auto opacity-[0.04] text-brand-navy" 
                viewBox="0 0 1000 1000" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle cx="1000" cy="0" r="150" stroke="currentColor" strokeWidth="2" />
                <circle cx="1000" cy="0" r="300" stroke="currentColor" strokeWidth="16" strokeDasharray="1 50" strokeLinecap="round" />
                <circle cx="1000" cy="0" r="450" stroke="currentColor" strokeWidth="2" />
                <circle cx="1000" cy="0" r="600" stroke="currentColor" strokeWidth="20" strokeDasharray="1 70" strokeLinecap="round" />
                <circle cx="1000" cy="0" r="750" stroke="currentColor" strokeWidth="2" />
                <circle cx="1000" cy="0" r="900" stroke="currentColor" strokeWidth="24" strokeDasharray="1 90" strokeLinecap="round" />
                <circle cx="1000" cy="0" r="1050" stroke="currentColor" strokeWidth="2" />
                <circle cx="1000" cy="0" r="1200" stroke="currentColor" strokeWidth="28" strokeDasharray="1 110" strokeLinecap="round" />
                <circle cx="1000" cy="0" r="1350" stroke="currentColor" strokeWidth="2" />
                <circle cx="1600" cy="0" r="1500" stroke="currentColor" strokeWidth="32" strokeDasharray="1 130" strokeLinecap="round" />
            </svg>

            {/* Bottom Left Concentric Pattern */}
            <svg 
                className="absolute -left-[15%] bottom-[5%] w-[70%] h-auto opacity-[0.03] text-brand-navy" 
                viewBox="0 0 1000 1000" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle cx="0" cy="1000" r="200" stroke="currentColor" strokeWidth="2" />
                <circle cx="0" cy="1000" r="400" stroke="currentColor" strokeWidth="20" strokeDasharray="1 60" strokeLinecap="round" />
                <circle cx="0" cy="1000" r="600" stroke="currentColor" strokeWidth="2" />
                <circle cx="0" cy="1000" r="800" stroke="currentColor" strokeWidth="25" strokeDasharray="1 80" strokeLinecap="round" />
                <circle cx="0" cy="1000" r="1000" stroke="currentColor" strokeWidth="2" />
                <circle cx="0" cy="1000" r="1200" stroke="currentColor" strokeWidth="30" strokeDasharray="1 100" strokeLinecap="round" />
            </svg>
        </div>
    );
}
