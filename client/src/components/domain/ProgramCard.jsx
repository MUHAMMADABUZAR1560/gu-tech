import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProgramCard({ title, department, description, isNew = false, link = '#', image }) {
    const defaultGradient = 'linear-gradient(135deg, #1D1D1B 0%, #991D20 100%)';

    return (
        <div className="program-card-premium group h-full flex flex-col glass-card-safe border-none bg-white/[0.03]">
            {/* Image area */}
            <div className="relative h-52 overflow-hidden rounded-t-[1.25rem] border-b border-white/10">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full" style={{ background: defaultGradient }} />
                )}

                {/* Dark overlay on hover reveal */}
                <div className="absolute inset-0 bg-brand-navy/30 group-hover:bg-brand-navy/15 transition-colors duration-500" />

                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="flex items-center gap-1.5 bg-brand-navy/60 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 shadow-md">
                        <BookOpen size={12} />
                        {department}
                    </span>
                    {isNew && (
                        <span className="bg-brand-gold text-white text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wide shadow-md pulse-ring">
                            New
                        </span>
                    )}
                </div>

                {/* Bottom accent bar */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 origin-left" />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow p-6">
                <h3 className="text-xl font-outfit font-bold text-brand-navy mb-2 group-hover:text-brand-gold transition-colors duration-200">
                    {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                    {description}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100/50 mt-4">
                    <Link
                        to={link}
                        className="inline-flex items-center gap-2 text-brand-navy font-bold text-sm hover:text-brand-gold transition-colors group/link interactive"
                    >
                        Learn More
                        <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                    <div className="w-2 h-2 rounded-full bg-green-500" title="Applications Open" />
                </div>
            </div>
        </div>
    );
}
