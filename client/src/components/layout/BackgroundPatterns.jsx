import React from 'react';

export function BackgroundPatterns() {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
            {/* Scaled-down Refined "Blob-Dot" Pattern - Precise Sample Proportion */}
            <svg 
                className="absolute -right-[10%] top-[15%] w-[60%] h-auto opacity-[0.08] text-slate-300" 
                viewBox="0 0 1000 1000" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Tighter Concentric rings with accurately scaled dots */}
                <circle cx="1000" cy="500" r="100" stroke="currentColor" strokeWidth="2" />
                <circle cx="1000" cy="500" r="180" stroke="currentColor" strokeWidth="25" strokeDasharray="1 40" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="260" stroke="currentColor" strokeWidth="4" />
                <circle cx="1000" cy="500" r="360" stroke="currentColor" strokeWidth="30" strokeDasharray="1 55" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="460" stroke="currentColor" strokeWidth="6" />
                <circle cx="1000" cy="500" r="580" stroke="currentColor" strokeWidth="35" strokeDasharray="1 70" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="700" stroke="currentColor" strokeWidth="8" />
                <circle cx="1000" cy="500" r="840" stroke="currentColor" strokeWidth="40" strokeDasharray="1 90" strokeLinecap="round" />
            </svg>

            {/* Subtly scaled left pattern */}
            <svg 
                className="absolute -left-[10%] bottom-[10%] w-[45%] h-auto opacity-[0.06] text-slate-300" 
                viewBox="0 0 1000 1000" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle cx="0" cy="1000" r="300" stroke="currentColor" strokeWidth="30" strokeDasharray="1 50" strokeLinecap="round" />
                <circle cx="0" cy="1000" r="550" stroke="currentColor" strokeWidth="40" strokeDasharray="1 80" strokeLinecap="round" />
            </svg>
        </div>
    );
}
