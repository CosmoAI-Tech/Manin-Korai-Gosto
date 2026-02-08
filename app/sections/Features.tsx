'use client';
import React from 'react';
import { Clock, MapPin, Utensils } from 'lucide-react';

const Features = () => {
  return (
    <section className="py-24 bg-stone-100 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 -mt-32">
          {[
            { icon: Clock, title: "Opening Hours", desc: "Daily 11:00 AM - 11:30 PM", sub: "Lunch & Dinner" },
            { icon: MapPin, title: "Prime Location", desc: "Sonargaon Road, Dhaka", sub: "F Haque Tower" },
            { icon: Utensils, title: "Authentic Taste", desc: "Traditional Recipes", sub: "Master Chefs" },
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-10 shadow-xl hover:shadow-2xl transition-all duration-300 group border-b-4 border-amber-500">
              <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-rose-900 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-stone-800">{feature.title}</h3>
              <p className="text-stone-600 font-medium">{feature.desc}</p>
              <p className="text-stone-400 text-sm mt-1">{feature.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;