import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GUTECHCURSOR from '../../assets/GUTECHCURSOR.png';

export function CursorFollower() {
    const cursorRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const img = imgRef.current;

        if (!cursor || !img) return;

        // Strict Mobile Check: Check window width and touch capabilities
        const isMobileWidth = window.innerWidth < 768;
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

        let idleTimer;
        let isRestricted = false;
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

            // Only show if not hovering over restricted elements
            if (!isRestricted) {
                gsap.to([img, cursor], { opacity: 1, duration: 0.2, overwrite: "auto" });
            }

            // Fast follow
            xToImg(xMouse);
            yToImg(yMouse);
            xToCursor(xMouse);
            yToCursor(yMouse);

            // Idle Vanishing Logic
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => {
                gsap.to([img, cursor], { opacity: 0, duration: 0.6 });
            }, 2000); // 2 seconds idle
        };

        const addHoverEffect = () => {
            isRestricted = true;
            gsap.to([img, cursor], { opacity: 0, duration: 0.2, overwrite: "auto" });
        };

        const removeHoverEffect = () => {
            isRestricted = false;
            gsap.to([img, cursor], { opacity: 1, duration: 0.2, overwrite: "auto" });
        };

        const onMouseLeaveWindow = () => {
             gsap.to([img, cursor], { opacity: 0, duration: 0.2 });
        };

        window.addEventListener('mousemove', onMouseMove);
        document.documentElement.addEventListener('mouseleave', onMouseLeaveWindow);

        // Targeted restriction for all navigation and interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .interactive, [role="button"], header, .navbar-link');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', addHoverEffect);
            el.addEventListener('mouseleave', removeHoverEffect);
        });

        return () => {
            ctx.revert();
            clearTimeout(idleTimer);
            window.removeEventListener('mousemove', onMouseMove);
            document.documentElement.removeEventListener('mouseleave', onMouseLeaveWindow);
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', addHoverEffect);
                el.removeEventListener('mouseleave', removeHoverEffect);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-16 h-16 border border-brand-gold/30 rounded-full pointer-events-none z-[9999] opacity-0 hidden md:block"
            />
            <div
                ref={imgRef}
                className="fixed top-0 left-0 w-24 h-24 pointer-events-none z-[9999] opacity-0 hidden md:block"
            >
                <img src={GUTECHCURSOR} alt="GU TECH Cursor" className="w-full h-full object-contain" />
            </div>
        </>
    );
}
