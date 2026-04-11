import React from 'react';

export function BackgroundPatterns() {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
            {/* 45% Scaled Pattern - Optimized Visibility for Light/Dark Sections */}
            <svg 
                className="absolute -right-[5%] top-[15%] w-[45%] h-auto opacity-[0.18] text-gray-400" 
                viewBox="0 0 1000 1000" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Tighter Concentric rings - scaled for high visibility */}
                <circle cx="1000" cy="500" r="100" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="1000" cy="500" r="180" stroke="currentColor" strokeWidth="20" strokeDasharray="1 35" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="260" stroke="currentColor" strokeWidth="3" />
                <circle cx="1000" cy="500" r="360" stroke="currentColor" strokeWidth="24" strokeDasharray="1 50" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="460" stroke="currentColor" strokeWidth="4" />
                <circle cx="1000" cy="500" r="580" stroke="currentColor" strokeWidth="28" strokeDasharray="1 65" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="700" stroke="currentColor" strokeWidth="6" />
                <circle cx="1000" cy="500" r="840" stroke="currentColor" strokeWidth="32" strokeDasharray="1 80" strokeLinecap="round" />
            </svg>

            {/* Scaled-down left pattern - increased contrast */}
            <svg 
                className="absolute -left-[5%] bottom-[15%] w-[35%] h-auto opacity-[0.12] text-gray-400" 
                viewBox="0 0 1000 1000" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle cx="0" cy="1000" r="300" stroke="currentColor" strokeWidth="25" strokeDasharray="1 45" strokeLinecap="round" />
                <circle cx="0" cy="1000" r="550" stroke="currentColor" strokeWidth="35" strokeDasharray="1 75" strokeLinecap="round" />
            </svg>
        </div>
    );
}
