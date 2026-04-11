import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProgramCard({ title, department, description, isNew = false, link = '#', image }) {
    const defaultGradient = 'linear-gradient(135deg, #1D1D1B 0%, #991D20 100%)';

    return (
        <div className="program-card-premium group h-full flex flex-row sm:flex-col glass-card-safe border-none bg-white/[0.03] overflow-hidden">
            {/* Image area */}
            <div className="relative w-32 sm:w-full h-full sm:h-52 overflow-hidden shrink-0 border-r sm:border-r-0 sm:border-b border-white/10">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full" style={{ background: defaultGradient }} />
                )}

                {/* Dark overlay on hover reveal */}
                <div className="absolute inset-0 bg-brand-navy/30 group-hover:bg-brand-navy/15 transition-colors duration-500" />

                {/* Badges - Hidden on mobile to save space, shown on sm+ */}
                <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10 hidden sm:flex">
                    <span className="flex items-center gap-1.5 bg-brand-navy/60 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold px-2 py-1 rounded-full border border-white/20 shadow-md">
                        <BookOpen size={10} />
                        {department}
                    </span>
                    {isNew && (
                        <span className="bg-brand-gold text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wide shadow-md">
                            New
                        </span>
                    )}
                </div>

                {/* Bottom accent bar */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 origin-left" />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow p-4 sm:p-6 overflow-hidden">
                <div className="sm:hidden text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-1">{department}</div>
                <h3 className="text-base sm:text-xl font-outfit font-bold text-brand-navy mb-1 sm:mb-2 group-hover:text-brand-gold transition-colors duration-200 line-clamp-1">
                    {title}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed line-clamp-2 sm:line-clamp-3">
                    {description}
                </p>

                <div className="mt-auto pt-3 flex items-center justify-between border-t border-gray-100/50 mt-3">
                    <Link
                        to={link}
                        className="inline-flex items-center gap-2 text-brand-navy font-bold text-xs sm:text-sm hover:text-brand-gold transition-colors group/link interactive"
                    >
                        Learn More
                        <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 hidden sm:block" title="Applications Open" />
                </div>
            </div>
        </div>
    );
}
