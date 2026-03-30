import React from 'react';
import { cn } from '../../utils/cn';

export function Card({ className, children, hoverEffect = true, ...props }) {
    return (
        <div
            className={cn(
                'bg-white rounded-xl border border-gray-100 overflow-hidden',
                hoverEffect && 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ className, children }) {
    return <div className={cn('p-6 pb-2', className)}>{children}</div>;
}

export function CardContent({ className, children }) {
    return <div className={cn('p-6 pt-2', className)}>{children}</div>;
}

export function CardFooter({ className, children }) {
    return <div className={cn('p-6 pt-0', className)}>{children}</div>;
}
