import React from 'react';
import { SectionCTA } from '../components/ui';

export default function About() {
    return (
        <main className="bg-cream min-h-screen pt-32 text-charcoal">
            <div className="max-w-4xl mx-auto px-6 py-24">
                <div className="font-mono text-clay mb-4 text-sm flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-clay/50" />
                    ABOUT FLYDEX
                </div>
                <h1 className="font-outfit text-6xl md:text-8xl font-bold mb-12 text-moss">The Origin.</h1>

                <div className="prose prose-lg text-charcoal/80 font-sans max-w-none space-y-8">
                    <p className="text-2xl font-medium leading-relaxed text-charcoal">
                        Founded on the principle that exterior spaces deserve the same architectural rigor as interior environments. Flydex was created to eradicate the standard, fast-and-cheap contractor mentality.
                    </p>

                    <p>
                        With over 12 years of specialized experience in high-end composite and exotic timber installations, we have established a new baseline for quality in Johannesburg. We believe in transparency, structural integrity, and obsessive attention to detail.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-16">
                        <div className="p-8 rounded-3xl bg-moss text-cream">
                            <h3 className="text-2xl font-outfit font-bold mb-4">Our Mission</h3>
                            <p className="opacity-80">To engineer decking solutions that outlast their warranties, providing our clients with spaces that require zero maintenance and offer infinite enjoyment.</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-charcoal text-cream">
                            <h3 className="text-2xl font-outfit font-bold mb-4 text-clay">Our Vision</h3>
                            <p className="opacity-80">To be the undisputed authority on high-end exterior architecture in South Africa, pushing the boundaries of what composite materials can achieve.</p>
                        </div>
                    </div>
                </div>
            </div>
            <SectionCTA />
        </main>
    )
}
