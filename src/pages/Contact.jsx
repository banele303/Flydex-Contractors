import React from 'react';
import { MagneticButton } from '../components/ui';

export default function Contact() {
    return (
        <main className="bg-cream min-h-screen pt-32 text-charcoal pb-24">
            <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16">

                <div>
                    <div className="font-mono text-moss mb-4 text-sm flex items-center gap-3">
                        <span className="w-8 h-[1px] bg-moss/50" />
                        INITIATE PROTOCOL
                    </div>
                    <h1 className="font-outfit text-6xl md:text-8xl font-bold mb-8 text-moss">Let's talk.</h1>
                    <p className="font-sans text-xl text-charcoal/60 mb-12 max-w-lg">
                        Reach out for a granular site analysis. We construct environments engineered to outlast the elements.
                    </p>

                    <div className="space-y-8 font-sans">
                        <div>
                            <div className="text-sm font-mono uppercase tracking-widest text-charcoal/50 mb-2">Phone</div>
                            <a href="tel:0799634548" className="text-3xl font-outfit font-bold hover:text-clay transition-colors">079 963 4548</a>
                        </div>
                        <div>
                            <div className="text-sm font-mono uppercase tracking-widest text-charcoal/50 mb-2">Email</div>
                            <a href="mailto:info@flydex.co.za" className="text-2xl font-outfit font-semibold hover:text-clay transition-colors">info@flydex.co.za</a>
                        </div>
                        <div>
                            <div className="text-sm font-mono uppercase tracking-widest text-charcoal/50 mb-2">HQ Location</div>
                            <div className="text-xl font-outfit font-semibold text-charcoal">Johannesburg, ZA<br />Sandton District</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl border border-charcoal/5">
                    <h3 className="font-outfit text-3xl font-bold mb-8">Send a Transmission</h3>
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <label className="text-sm font-sans font-semibold text-charcoal/80">Full Name</label>
                            <input type="text" className="w-full bg-cream rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-moss border border-transparent" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-sans font-semibold text-charcoal/80">Phone Number</label>
                            <input type="tel" className="w-full bg-cream rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-moss border border-transparent" placeholder="082 123 4567" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-sans font-semibold text-charcoal/80">Project Description</label>
                            <textarea rows="4" className="w-full bg-cream rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-moss border border-transparent resize-none" placeholder="Details about your space..." />
                        </div>
                        <MagneticButton variant="dark" className="w-full">
                            Send Message
                        </MagneticButton>
                    </form>
                </div>

            </div>
        </main>
    )
}
