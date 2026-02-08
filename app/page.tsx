'use client';
import React from 'react';
import Link from 'next/link';
import Hero from './sections/Hero';
import Features from './sections/Features';
import About from './sections/About';
import Testimonial from './sections/Testimonial';

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* 1. Hero Section (Banner) */}
      <Hero />

      {/* 2. Features (Opening Hours, Location) */}
      <Features />

      {/* 3. About Us Section */}
      <About />
      <div className="py-24 bg-rose-950 text-center relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>

        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-3xl font-serif font-bold text-white mb-10">Chef's Signature Selections</h2>

          {/* 3 Featured Items Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Korai Gosto", price: "350", cat: "Signature Beef", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" },
              { name: "Special Thai Soup", price: "590", cat: "Fusion", img: "https://images.unsplash.com/photo-1547592166-23acbe3a624b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" },
              { name: "Hyderabadi Biryani", price: "650", cat: "Royal", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" },
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="h-64 overflow-hidden mb-4 relative rounded-sm border-2 border-transparent group-hover:border-amber-500 transition-all">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10"></div>
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h3 className="font-serif font-bold text-xl text-white mb-1 group-hover:text-amber-500 transition-colors">{item.name}</h3>
                <p className="text-amber-500/80 text-sm uppercase tracking-widest mb-2">{item.cat}</p>
                <p className="text-white font-bold text-lg">৳ {item.price}</p>
              </div>
            ))}
          </div>

          {/* Button to Full Menu */}
          <Link
            href="/menu"
            className="inline-block mt-16 border border-amber-500 text-amber-500 px-10 py-3 text-sm font-bold uppercase tracking-widest hover:bg-amber-500 hover:text-rose-950 transition"
          >
            View Complete Menu
          </Link>
        </div>
      </div>

      {/* 5. Testimonial Section */}
      <Testimonial />
    </div>
  );
}