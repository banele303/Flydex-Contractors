import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs) => twMerge(clsx(inputs));

export const SplitTextReveal = ({ text, className, lineClass, tag: Tag = 'div' }) => {
    const words = text.split(' ');
    return (
        <Tag className={cn("flex flex-wrap", className)}>
            {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden pb-1 mr-[0.3em]">
                    <span className={cn("reveal-word inline-block translate-y-full opacity-0", lineClass)}>{word}</span>
                </span>
            ))}
        </Tag>
    );
};

export const MagneticButton = ({ children, className, variant = 'primary', onClick, type = 'button', href, to }) => {
    const buttonRef = useRef(null);

    const baseStyle = "group relative inline-flex items-center justify-center overflow-hidden rounded-[2rem] px-8 py-4 font-sans font-medium transition-all duration-300 transform shadow-sm hover:shadow-lg";

    const variants = {
        primary: "bg-moss text-cream border border-moss hover:border-moss",
        accent: "bg-clay text-cream border border-clay hover:bg-clay/90",
        outline: "bg-transparent text-charcoal border border-charcoal/20 hover:border-charcoal",
        outlineLight: "bg-transparent text-cream border border-cream/20 hover:border-cream",
        dark: "bg-charcoal text-cream hover:bg-charcoal/90",
    };

    useEffect(() => {
        const el = buttonRef.current;
        if (!el) return;

        const onMouseEnter = () => gsap.to(el, { scale: 1.05, duration: 0.4, ease: 'power3.out' });
        const onMouseLeave = () => gsap.to(el, { scale: 1, duration: 0.4, ease: 'power3.out' });

        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);

        return () => {
            el.removeEventListener('mouseenter', onMouseEnter);
            el.removeEventListener('mouseleave', onMouseLeave);
        };
    }, []);

    const Component = to ? Link : (href ? 'a' : 'button');
    const props = to ? { to } : (href ? { href } : { type, onClick });

    return (
        <Component {...props} ref={buttonRef} className={cn(baseStyle, variants[variant], className)}>
            <span className="relative z-10 flex items-center justify-center gap-2 w-full">{children}</span>
            <div className="absolute inset-0 z-0 h-full w-full translate-y-full bg-black/10 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-y-0" />
        </Component>
    );
};

export const SectionCTA = () => {
    return (
        <section className="py-32 px-6 flex items-center justify-center bg-clay relative rounded-t-[3rem] -mt-10 z-40">
            <div className="absolute inset-0 w-full h-full rounded-t-[3rem] overflow-hidden">
                <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay noise-overlay" />
            </div>

            <div className="max-w-4xl w-full relative z-10 flex flex-col items-center text-center bg-cream rounded-[3rem] p-12 md:p-24 shadow-2xl">
                <h2 className="font-outfit text-5xl md:text-6xl font-bold text-charcoal mb-6 tracking-tight">Initiate a Project.</h2>
                <p className="font-sans text-charcoal/60 text-lg md:text-xl max-w-2xl mb-12">
                    Contact our team for a granular site topography analysis and project consultation. Elevate your exterior.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <MagneticButton variant="dark" className="text-lg px-12 py-5 w-full sm:w-auto" to="/contact">
                        Book Site Visit
                    </MagneticButton>
                    <MagneticButton variant="outline" className="text-lg px-12 py-5 w-full sm:w-auto" href="tel:0799634548">
                        Call 079 963 4548
                    </MagneticButton>
                </div>
            </div>
        </section>
    )
};
