import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Diamond, ShieldCheck, Ruler, Layers } from 'lucide-react';
import { SplitTextReveal, MagneticButton, SectionCTA } from '../components/ui';

import deckingHero from '../assets/decking-hero.jpg';
import decking1 from '../assets/decking1.jpg';
import decking2 from '../assets/decking-2.jpg';
import decking3 from '../assets/decking3.jpg';
import decking4 from '../assets/decking4.webp';
import decking6 from '../assets/decking6.jpg';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const container = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

            tl.to('.hero-overlay', { opacity: 0.6, duration: 2 })
                .to('.hero-text-mask', { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 }, "-=1.5")
                .to('.hero-fade-in', { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, "-=1")
                .to('.parallax-image', { scale: 1, duration: 3, ease: 'power2.out' }, "-=2");

            gsap.to('.hero-parallax-card', {
                yPercent: -20,
                ease: 'none',
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-center bg-charcoal pt-32 pb-24">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                    src={deckingHero}
                    alt="Premium Decking Texture"
                    className="parallax-image scale-110 w-full h-full object-cover object-bottom"
                />
                <div className="hero-overlay absolute inset-0 bg-charcoal opacity-100 transition-opacity mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end h-full">
                <div className="lg:col-span-8 flex flex-col justify-end text-cream pb-12 lg:pb-0">
                    <div className="flex items-center gap-4 mb-8 hero-fade-in translate-y-4 opacity-0">
                        <span className="w-12 h-px bg-clay" />
                        <span className="font-mono text-sm uppercase tracking-widest text-clay font-semibold">Flydex Contractors</span>
                    </div>

                    <h1 className="flex flex-col mb-8 leading-[1.05]">
                        <span className="overflow-hidden pb-2">
                            <span className="hero-text-mask inline-block translate-y-full opacity-0 font-outfit text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight">
                                Architectural
                            </span>
                        </span>
                        <span className="overflow-hidden pb-4">
                            <span className="hero-text-mask inline-block translate-y-full opacity-0 font-outfit text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight">
                                Exterior <span className="font-drama italic font-light text-cream/80">Surfaces.</span>
                            </span>
                        </span>
                    </h1>

                    <p className="font-sans text-cream/70 text-lg md:text-xl max-w-xl leading-relaxed mb-10 hero-fade-in translate-y-4 opacity-0">
                        We engineer premium composite and timber decking solutions. Precision joinery meets sustainable materials for environments designed to outlast.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 hero-fade-in translate-y-4 opacity-0">
                        <MagneticButton variant="accent" className="text-lg px-8 py-4" to="/portfolio">
                            Explore Portfolio <ArrowRight className="w-5 h-5 ml-2" />
                        </MagneticButton>
                        <MagneticButton variant="outlineLight" className="text-lg px-8 py-4" href="tel:0799634548">
                            079 963 4548
                        </MagneticButton>
                    </div>
                </div>

                <div className="hidden lg:block lg:col-span-4 h-full relative">
                    <div className="hero-parallax-card w-full aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative float-right mt-20">
                        <img
                            src={decking1}
                            alt="Modern Decking Detail"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                            <div className="font-mono text-xs text-white/50 mb-2">// LATEST PROJECT</div>
                            <div className="font-outfit font-semibold text-xl text-white">Sandton Estate Composite</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Expertise = () => {
    return (
        <section id="expertise" className="py-32 px-6 bg-cream relative z-20 rounded-t-[3rem] -mt-10 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
                    <div className="max-w-2xl">
                        <div className="font-mono text-moss/50 mb-4 text-sm flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-moss/30" />
                            CAPABILITIES
                        </div>
                        <h2 className="font-outfit text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-charcoal leading-[1.1]">
                            Engineered for the <span className="text-moss">extremes.</span> Built for the aesthetic.
                        </h2>
                    </div>
                    <p className="font-sans text-charcoal/60 text-lg max-w-sm">
                        Flydex moves beyond standard carpentry. Every installation is a rigorously structured system designed to elevate your exterior architecture.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="group relative h-[450px] rounded-[2rem] overflow-hidden bg-white shadow-md border border-charcoal/5">
                        <img src={decking2} alt="Decking" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                        <div className="absolute inset-0 p-8 flex flex-col justify-between">
                            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white">
                                <Ruler className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-outfit font-semibold text-white mb-3">Premium Decking</h3>
                                <p className="text-white/70 font-sans line-clamp-2 transition-all duration-300 group-hover:line-clamp-none">
                                    High-yield composites and sustainably sourced hardwoods. Hidden fastener technology ensures a flawless, uninterrupted surface.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="group relative h-[450px] rounded-[2rem] overflow-hidden bg-white shadow-md border border-charcoal/5">
                        <img src={decking3} alt="Cladding" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                        <div className="absolute inset-0 p-8 flex flex-col justify-between">
                            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-outfit font-semibold text-white mb-3">Exterior Cladding</h3>
                                <p className="text-white/70 font-sans line-clamp-2 transition-all duration-300 group-hover:line-clamp-none">
                                    Architectural wall profiles that provide weather resistance and dramatic visual texture to residential and commercial facades.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="group relative h-[450px] rounded-[2rem] overflow-hidden bg-white shadow-md border border-charcoal/5 md:col-span-2 lg:col-span-1">
                        <img src={decking4} alt="Pergolas" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                        <div className="absolute inset-0 p-8 flex flex-col justify-between">
                            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white">
                                <Diamond className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-outfit font-semibold text-white mb-3">Custom Pergolas</h3>
                                <p className="text-white/70 font-sans line-clamp-2 transition-all duration-300 group-hover:line-clamp-none">
                                    Structural overhead frameworks designed for light filtration, spatial definition, and climbing flora integration.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- NEW SECTION ADDED TO HOME PAGE ---
const ProcessProtocol = () => {
    return (
        <section className="py-32 px-6 bg-moss text-cream relative">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">

                <div className="w-full lg:w-1/2 flex flex-col gap-8">
                    <div className="font-mono text-clay mb-2 text-sm flex items-center gap-3">
                        <span className="w-8 h-[1px] bg-clay/50" />
                        THE PROTOCOL
                    </div>
                    <h2 className="font-outfit text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                        Rigid Engineering.<br />Zero Compromise.
                    </h2>
                    <p className="font-sans text-cream/70 text-lg">
                        Every build begins with granular topography analysis and ends with an unblemished, monolithic visual plane.
                    </p>
                    <div className="mt-8 grid gap-8">
                        {[
                            { num: '01', title: 'Topography Analysis', desc: 'Ground stability and drainage evaluation before a single cut is made.' },
                            { num: '02', title: 'Sub-Frame Construction', desc: 'Over-engineered joists treated to distribute loads without warping.' },
                            { num: '03', title: 'Precision Surfacing', desc: 'Hidden fastener systems deployed for an uninterrupted deck face.' }
                        ].map((step, idx) => (
                            <div key={idx} className="flex gap-6 items-start relative before:absolute before:left-[1.35rem] before:top-14 before:bottom-[-2rem] before:w-[2px] before:bg-cream/10 last:before:hidden">
                                <div className="w-12 h-12 shrink-0 rounded-full border border-cream/20 bg-moss flex items-center justify-center font-mono text-clay font-bold z-10">
                                    {step.num}
                                </div>
                                <div>
                                    <h3 className="text-xl font-outfit font-semibold mb-2">{step.title}</h3>
                                    <p className="text-cream/60 font-sans text-sm">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-full lg:w-1/2 relative h-[600px] rounded-[3rem] overflow-hidden border border-cream/10 bg-black/20 group">
                    {/* Decorative scanning line effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-clay/10 to-transparent w-full h-1/2 animate-[scan_4s_ease-in-out_infinite] z-20" />

                    <img src={decking6}
                        alt="Installation Process"
                        className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity group-hover:opacity-80 group-hover:mix-blend-normal transition-all duration-1000 group-hover:scale-105" />

                    <div className="absolute bottom-8 right-8 z-30 bg-charcoal/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex items-center gap-4">
                        <Layers className="text-clay w-8 h-8" />
                        <div>
                            <div className="font-mono text-xs text-clay mb-1 uppercase">Structural Integrity</div>
                            <div className="font-outfit text-xl font-bold text-white">Verified</div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

const Metrics = () => {
    return (
        <section className="py-24 bg-cream text-charcoal relative">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 border-y border-charcoal/10 py-16">
                {[
                    { label: "Installations", value: "340+" },
                    { label: "Years Experience", value: "12" },
                    { label: "Warranty (Years)", value: "25" },
                    { label: "Client Satisfaction", value: "100%" },
                ].map((metric, i) => (
                    <div key={i} className="flex flex-col items-center text-center">
                        <div className="font-outfit text-5xl lg:text-7xl font-bold text-moss mb-2">{metric.value}</div>
                        <div className="font-mono text-sm uppercase tracking-widest text-charcoal/50 font-semibold">{metric.label}</div>
                    </div>
                ))}
            </div>
        </section>
    )
}

const Philosophy = () => {
    const container = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to('.reveal-word', {
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top 70%',
                },
                y: 0,
                opacity: 1,
                stagger: 0.05,
                duration: 0.8,
                ease: 'power3.out'
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section id="philosophy" ref={container} className="py-32 lg:py-48 px-6 bg-charcoal text-cream flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 w-full h-full">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-moss/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-clay/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-5xl mx-auto relative z-10 text-center">
                <p className="font-mono text-clay text-sm tracking-[0.2em] uppercase mb-8 flex items-center justify-center gap-4">
                    <span className="w-12 h-px bg-clay/50" /> The Core Directive <span className="w-12 h-px bg-clay/50" />
                </p>
                <SplitTextReveal
                    tag="h2"
                    text="Most contractors rush the framework to hide beneath the surface. We engineer the substructure with pathological precision, ensuring the surface remains flawless for decades."
                    className="justify-center font-outfit text-3xl md:text-5xl lg:text-6xl font-medium leading-[1.2]"
                />
            </div>
        </section>
    );
};

const Gallery = () => {
    return (
        <section id="gallery" className="py-32 px-6 bg-cream relative z-20 rounded-t-[3rem] -mt-10">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <h2 className="font-outfit text-5xl font-bold text-charcoal tracking-tight">Recent Archives.</h2>
                    <MagneticButton variant="outline" className="hidden md:flex py-3 px-6 h-auto" to="/portfolio">
                        View full portfolio <ArrowUpRight className="w-4 h-4 ml-2" />
                    </MagneticButton>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
                    <div className="md:col-span-8 row-span-2 rounded-[2rem] overflow-hidden group relative">
                        <img src={deckingHero} alt="Work" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white pointer-events-none">
                                <ArrowUpRight className="w-6 h-6" />
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-4 row-span-1 rounded-[2rem] overflow-hidden group relative">
                        <img src={decking2} alt="Work" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    </div>

                    <div className="md:col-span-4 row-span-1 rounded-[2rem] overflow-hidden group relative">
                        <img src={decking3} alt="Work" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default function Home() {
    return (
        <main>
            <Hero />
            <Expertise />
            <ProcessProtocol />
            <Metrics />
            <Philosophy />
            <Gallery />
            <SectionCTA />
        </main>
    )
}
