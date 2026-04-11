import React from 'react';

export function BackgroundPatterns() {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
            {/* Ultra-Pronounced "Blob-Dot" Pattern - Perfect Screenshot Match */}
            <svg 
                className="absolute -right-[20%] top-[10%] w-[110%] h-auto opacity-[0.14] text-slate-300" 
                viewBox="0 0 1000 1000" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Concentric rings with very large, blobby dots */}
                <circle cx="1000" cy="500" r="150" stroke="currentColor" strokeWidth="6" />
                <circle cx="1000" cy="500" r="280" stroke="currentColor" strokeWidth="55" strokeDasharray="1 60" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="410" stroke="currentColor" strokeWidth="10" />
                <circle cx="1000" cy="500" r="540" stroke="currentColor" strokeWidth="65" strokeDasharray="1 85" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="670" stroke="currentColor" strokeWidth="15" strokeDasharray="0" />
                <circle cx="1000" cy="500" r="800" stroke="currentColor" strokeWidth="75" strokeDasharray="1 110" strokeLinecap="round" />
                <circle cx="1000" cy="500" r="930" stroke="currentColor" strokeWidth="20" />
                <circle cx="1000" cy="500" r="1060" stroke="currentColor" strokeWidth="85" strokeDasharray="1 140" strokeLinecap="round" />
            </svg>

            {/* Mirror Left Pattern - Large Blobs */}
            <svg 
                className="absolute -left-[15%] bottom-[5%] w-[70%] h-auto opacity-[0.1] text-slate-300" 
                viewBox="0 0 1000 1000" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle cx="0" cy="1000" r="450" stroke="currentColor" strokeWidth="70" strokeDasharray="1 90" strokeLinecap="round" />
                <circle cx="0" cy="1000" r="850" stroke="currentColor" strokeWidth="85" strokeDasharray="1 130" strokeLinecap="round" />
            </svg>
        </div>
    );
}
