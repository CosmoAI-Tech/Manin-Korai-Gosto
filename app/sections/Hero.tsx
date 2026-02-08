'use client';
import React from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
          className="w-full h-full object-cover transform scale-105"
          alt="Background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-rose-950/60 to-rose-950"></div>
      </div>

      <div className="relative z-10 px-6 max-w-4xl mx-auto mt-16 animate-fade-in-up">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
          <Star size={14} className="text-amber-500 fill-amber-500" />
          <span className="text-sm font-semibold tracking-wider text-stone-200 uppercase">Dhaka's Finest Culinary Experience</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight text-white drop-shadow-2xl">
          Flavor Meets <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-600">Tradition</span>
        </h1>

        <p className="text-lg md:text-2xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Immerse yourself in the authentic tastes of Old Dhaka and modern fusion in an ambiance of elegance.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5">
          <Link
            href="/menu"
            className="bg-amber-600 text-white px-10 py-4 rounded-sm font-bold tracking-widest text-sm uppercase hover:bg-amber-700 transition shadow-lg hover:shadow-amber-600/30 flex items-center justify-center gap-3"
          >
            View Menu
          </Link>
          <Link
            href="/contact"
            className="bg-transparent border border-stone-400 text-white px-10 py-4 rounded-sm font-bold tracking-widest text-sm uppercase hover:bg-white hover:text-rose-950 transition flex items-center justify-center gap-3"
          >
            Reservations
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;