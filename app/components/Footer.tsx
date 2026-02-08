import React from 'react';
import Link from 'next/link';
import { Utensils, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16 border-t-4 border-amber-600">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 border-b border-stone-800 pb-12 mb-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-amber-600 p-1.5 rounded-full text-white">
              <Utensils size={18} />
            </div>
            <span className="text-xl font-bold font-serif text-white">Manin</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Serving happiness through authentic flavors and warm hospitality since 2018.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition"><Facebook size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition"><Instagram size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-sm">Navigation</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="hover:text-amber-500 transition-colors">Home</Link></li>
            <li><Link href="/menu" className="hover:text-amber-500 transition-colors">Menu</Link></li>
            <li><Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link></li>
            <li><Link href="/contact" className="hover:text-amber-500 transition-colors">Reservations</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-sm">Working Hours</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between">
              <span>Mon - Sun</span>
              <span className="text-white">11:00 AM - 11:30 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Happy Hour</span>
              <span className="text-white">04:00 PM - 07:00 PM</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-sm">Newsletter</h4>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-stone-800 border-none text-white text-sm p-3 focus:ring-1 focus:ring-amber-500"
            />
            <button className="bg-amber-600 text-white text-sm font-bold uppercase tracking-wider py-3 hover:bg-amber-700 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Manin Korai Gosto. Designed with care.</p>
      </div>
    </footer>
  );
};

export default Footer;