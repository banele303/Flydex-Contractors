import React from 'react';
import { SectionCTA } from '../components/ui';

import img1 from '../assets/decking-hero.jpg';
import img2 from '../assets/decking4.webp';
import img3 from '../assets/decking3.jpg';
import img4 from '../assets/decking1.jpg';
import img5 from '../assets/decking-2.jpg';
import img6 from '../assets/decking6.jpg';

export default function Portfolio() {
    const projects = [
        { id: 1, title: 'Sandton Estate', category: 'Composite Decking', img: img1 },
        { id: 2, title: 'Fourways Retreat', category: 'Timber Pergola', img: img2 },
        { id: 3, title: 'Rosebank Commercial', category: 'Cladding', img: img3 },
        { id: 4, title: 'Bryanston modern', category: 'Pool Deck', img: img4 },
        { id: 5, title: 'Midrand Industrial', category: 'Custom Stairs', img: img5 },
        { id: 6, title: 'Waterfall Aesthetic', category: 'Composite Decking', img: img6 },
    ];

    return (
        <main className="bg-charcoal min-h-screen pt-32 text-cream">
            <div className="max-w-7xl mx-auto px-6 py-24">
                <div className="font-mono text-clay mb-4 text-sm flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-clay/50" />
                    THE VAULT
                </div>
                <h1 className="font-outfit text-5xl md:text-8xl font-bold mb-6">Archives.</h1>
                <p className="font-sans text-xl text-cream/60 max-w-2xl mb-16">An index of our most recent completed projects. Precision in the flesh.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {projects.map((p) => (
                        <div key={p.id} className="group cursor-pointer">
                            <div className="w-full aspect-video rounded-3xl overflow-hidden mb-6 relative">
                                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            <div className="flex justify-between items-center px-2">
                                <div>
                                    <h3 className="font-outfit text-3xl font-semibold mb-2">{p.title}</h3>
                                    <p className="font-mono text-sm uppercase text-clay">{p.category}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <SectionCTA />
        </main>
    )
}
