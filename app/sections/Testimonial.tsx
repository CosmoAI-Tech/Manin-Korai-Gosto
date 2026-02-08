'use client';
import React from 'react';
import { Quote, Star } from 'lucide-react';

const Testimonial = () => {
  return (
    <section className="py-24 bg-white text-center">
      <div className="container mx-auto px-6 max-w-4xl">
        <Quote className="mx-auto text-amber-500 mb-6 opacity-50" size={48} />
        <p className="text-2xl md:text-3xl font-serif text-rose-950 italic leading-relaxed mb-8">
          "The Kacchi Biryani here is arguably the best in Sonargaon Road. The spices are balanced perfectly, and the ambiance reminds me of a royal feast."
        </p>
        <div className="flex justify-center items-center gap-4">
          <div className="w-12 h-12 bg-stone-200 rounded-full overflow-hidden">
            <img src="https://i.pravatar.cc/150?img=32" alt="User" className="w-full h-full object-cover" />
          </div>
          <div className="text-left">
            <h5 className="font-bold text-stone-800">Farhan Ahmed</h5>
            <div className="flex text-amber-500 text-xs">
              <Star fill="currentColor" size={12} />
              <Star fill="currentColor" size={12} />
              <Star fill="currentColor" size={12} />
              <Star fill="currentColor" size={12} />
              <Star fill="currentColor" size={12} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;