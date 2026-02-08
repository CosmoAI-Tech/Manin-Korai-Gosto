'use client';
import React from 'react';

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute top-4 -left-4 w-full h-full border-2 border-amber-500 z-0"></div>
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
            alt="Restaurant Interior"
            className="relative z-10 w-full shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <div className="space-y-6">
          <h4 className="text-amber-600 font-bold uppercase tracking-widest text-sm">Our Story</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-rose-950 leading-tight">Heritage in Every Bite</h2>
          <p className="text-stone-600 leading-relaxed text-lg">
            Manin Korai Gosto began with a simple vision: to bring the nostalgic flavors of traditional home-cooked meals to a refined dining setting.
          </p>
          <p className="text-stone-600 leading-relaxed text-lg">
            Located in the heart of Dhaka, we pride ourselves on sourcing the freshest local ingredients and spices. From our signature Korai Gosto to our fusion Chinese platters, every dish tells a story of passion and culinary excellence.
          </p>
          <div className="pt-4">
            <p className="text-sm font-bold text-rose-900 mt-2 font-serif">Executive Chef</p>
            <p className="text-amber-500 text-xs tracking-wider uppercase">Manin Kitchen</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;