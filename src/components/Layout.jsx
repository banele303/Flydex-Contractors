import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, Phone } from 'lucide-react';
import { cn, MagneticButton } from './ui';

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 80);
        };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isHome = location.pathname === '/';

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6 w-full pointer-events-none">
            <nav className={cn(
                "flex w-full max-w-7xl items-center justify-between rounded-[3rem] px-6 py-4 transition-all duration-700 pointer-events-auto",
                scrolled ? "bg-cream/80 backdrop-blur-2xl border border-charcoal/10 shadow-[0_8px_32px_rgba(0,0,0,0.05)] text-moss py-3" : (isHome ? "bg-transparent text-cream border-transparent" : "bg-charcoal/80 text-cream backdrop-blur-md shadow-lg")
            )}>
                <div className="flex items-center gap-6">
                    <Link to="/" className="flex items-center">
                        <img src="/fyldev-logo.png" alt="Flydex Logo" className="h-12 md:h-16 w-auto object-contain rounded-[1.5rem]" />
                    </Link>
                    <a href="tel:0799634548" className="hidden sm:flex items-center gap-2 font-mono text-sm font-bold border-l border-charcoal/10 pl-6 h-10 select-all">
                        <Phone className="w-4 h-4 text-clay" />
                        079 963 4548
                    </a>
                </div>
                <div className="hidden lg:flex items-center gap-10 font-sans text-[15px] font-semibold">
                    <Link to="/" className="hover:-translate-y-0.5 transition-transform">Home</Link>
                    <Link to="/about" className="hover:-translate-y-0.5 transition-transform">About</Link>
                    <Link to="/portfolio" className="hover:-translate-y-0.5 transition-transform">Portfolio</Link>
                    <Link to="/contact" className="hover:-translate-y-0.5 transition-transform">Contact</Link>
                </div>
                <MagneticButton variant={scrolled ? "dark" : "primary"} to="/contact" className="px-7 py-3 text-sm h-auto hidden md:flex rounded-full">
                    Book Consultation
                </MagneticButton>
                <button className="md:hidden p-2">
                    <Menu className="w-6 h-6" />
                </button>
            </nav>
        </div>
    );
};

export const Footer = () => {
    return (
        <footer className="bg-charcoal text-cream pt-32 pb-8 px-6 md:px-12 lg:px-24 rounded-t-[4rem] -mt-10 relative z-50">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
                <div className="col-span-1 md:col-span-5">
                    <h3 className="mb-6 flex items-center">
                        <img src="/fyldev-logo.png" alt="Flydex Logo" className="h-12 md:h-16 w-auto object-contain rounded-[1rem]" />
                    </h3>
                    <p className="font-sans text-cream/60 max-w-sm mb-8 text-lg">
                        Precision-engineered composite and timber decking solutions. Johannesburg's standard for architectural exteriors.
                    </p>
                    <div className="flex items-center gap-3 px-5 py-2.5 bg-white/5 rounded-full w-fit border border-white/10 shadow-inner">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse" />
                        <span className="font-mono text-xs text-cream/90 uppercase tracking-widest font-semibold flex items-center pt-0.5">Accepting New Projects</span>
                    </div>
                </div>

                <div className="col-span-1 md:col-span-3">
                    <h4 className="font-mono text-sm text-clay mb-6 uppercase tracking-widest font-semibold">Directory</h4>
                    <ul className="space-y-4 font-sans text-base text-cream/80">
                        <li><Link to="/" className="hover:text-clay transition-colors hover:translate-x-1 inline-block transform duration-200">Home</Link></li>
                        <li><Link to="/about" className="hover:text-clay transition-colors hover:translate-x-1 inline-block transform duration-200">About Us</Link></li>
                        <li><Link to="/portfolio" className="hover:text-clay transition-colors hover:translate-x-1 inline-block transform duration-200">Portfolio</Link></li>
                        <li><Link to="/contact" className="hover:text-clay transition-colors hover:translate-x-1 inline-block transform duration-200">Consultation</Link></li>
                    </ul>
                </div>

                <div className="col-span-1 md:col-span-4">
                    <h4 className="font-mono text-sm text-clay mb-6 uppercase tracking-widest font-semibold">Contact & Location</h4>
                    <ul className="space-y-4 font-sans text-base text-cream/80 mb-8">
                        <li className="flex items-center justify-between border-b border-cream/10 pb-4">
                            <span className="text-cream/50">Phone</span>
                            <a href="tel:0799634548" className="font-semibold hover:text-clay transition-colors">079 963 4548</a>
                        </li>
                        <li className="flex items-center justify-between border-b border-cream/10 pb-4">
                            <span className="text-cream/50">Email</span>
                            <a href="mailto:info@flydex.co.za" className="font-semibold hover:text-clay transition-colors">info@flydex.co.za</a>
                        </li>
                        <li className="flex items-center justify-between pb-4">
                            <span className="text-cream/50">HQ</span>
                            <span className="font-semibold text-right">Johannesburg, ZA<br />Sandton District</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between font-mono text-xs text-cream/40">
                <span className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} FLYDEX CONTRACTORS. REG: 2023/12345/07.</span>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-cream transition-colors">Terms of Construction</a>
                </div>
            </div>
        </footer>
    );
};

export const FloatingActions = () => {
    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
            <a
                href="tel:0799634548"
                className="w-14 h-14 bg-charcoal text-cream rounded-full flex items-center justify-center shadow-xl hover:bg-charcoal/90 hover:-translate-y-1 transition-all duration-300 border border-white/10"
                aria-label="Call Us"
            >
                <Phone className="w-6 h-6" />
            </a>
            <a
                href="https://wa.me/27799634548"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:bg-[#20bd5a] hover:-translate-y-1 transition-all duration-300 border border-white/20 p-3"
                aria-label="Chat on WhatsApp"
            >
                <img
                    src="https://static.cdnlogo.com/logos/w/29/whatsapp-icon.svg"
                    alt="WhatsApp"
                    className="w-full h-full brightness-0 invert"
                />
            </a>
        </div>
    );
};
