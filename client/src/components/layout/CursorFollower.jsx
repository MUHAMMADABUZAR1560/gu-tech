import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GUTECHCURSOR from '../../assets/GUTECHCURSOR.png';

export function CursorFollower() {
    const cursorRef = useRef(null);
    const imgRef = useRef(null);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const img = imgRef.current;

        if (!cursor || !img) return;

        // Strict Mobile Check: Check window width and touch capabilities
        const isMobileWidth = window.innerWidth <= 1024;
        const isTouchDevice = 
            ('ontouchstart' in window) || 
            (navigator.maxTouchPoints > 0) || 
            (window.matchMedia("(pointer: coarse)").matches) || 
            (window.matchMedia("(hover: none)").matches);

        // completely disable on mobile to prevent sticky hovers and performance hit
        if (isMobileWidth || isTouchDevice) return;

        gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 }); // Hide outer ring too
        gsap.set(img, { xPercent: -50, yPercent: -50, scale: 1, opacity: 0 });

        let xMouse = window.innerWidth / 2;
        let yMouse = window.innerHeight / 2;

        let xToImg, yToImg, xToCursor, yToCursor;

        const ctx = gsap.context(() => {
            xToImg = gsap.quickTo(img, "x", { duration: 0.25, ease: 'power3.out' });
            yToImg = gsap.quickTo(img, "y", { duration: 0.25, ease: 'power3.out' });
            xToCursor = gsap.quickTo(cursor, "x", { duration: 0.6, ease: 'power3.out' });
            yToCursor = gsap.quickTo(cursor, "y", { duration: 0.6, ease: 'power3.out' });
        });

        const onMouseMove = (e) => {
            xMouse = e.clientX;
            yMouse = e.clientY;

            // Sudden Appearance
            gsap.set([img, cursor], { opacity: 1 });

            // Fast follow
            xToImg(xMouse);
            yToImg(yMouse);
            xToCursor(xMouse);
            yToCursor(yMouse);

            // Clear previous timeout and set new one to detect "stop"
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                // Instant/Sudden Disappearance
                gsap.set([img, cursor], { opacity: 0 });
            }, 80); // Sensitive stop detection
        };

        const addHoverEffect = () => {
            gsap.to(img, { scale: 1.4, duration: 0.25, ease: 'back.out(2)' });
            gsap.to(cursor, { scale: 1.6, borderColor: 'rgba(153, 29, 32, 0.4)', duration: 0.25 });
        };

        const removeHoverEffect = () => {
            gsap.to(img, { scale: 1, duration: 0.25, ease: 'power2.out' });
            gsap.to(cursor, { scale: 1, borderColor: 'rgba(197, 160, 89, 0.3)', duration: 0.25 });
        };

        window.addEventListener('mousemove', onMouseMove);

        const links = document.querySelectorAll('a, button, input, textarea, select, .interactive, [role="button"]');
        links.forEach(link => {
            link.addEventListener('mouseenter', addHoverEffect);
            link.addEventListener('mouseleave', removeHoverEffect);
        });

        return () => {
            ctx.revert();
            window.removeEventListener('mousemove', onMouseMove);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            links.forEach(link => {
                link.removeEventListener('mouseenter', addHoverEffect);
                link.removeEventListener('mouseleave', removeHoverEffect);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-16 h-16 border border-brand-gold/30 rounded-full pointer-events-none z-[9999] hidden md:block"
            />
            <div
                ref={imgRef}
                className="fixed top-0 left-0 w-24 h-24 pointer-events-none z-[9999] hidden md:block"
            >
                <img src={GUTECHCURSOR} alt="GU TECH Cursor" className="w-full h-full object-contain" />
            </div>
        </>
    );
}
