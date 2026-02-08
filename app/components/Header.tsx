'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu as MenuIcon, X, Utensils } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-500 ease-in-out ${scrolled ? 'bg-rose-950 shadow-xl py-2' : 'bg-transparent py-4'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 cursor-pointer group">
          <div className={`p-2 rounded-full transition-colors ${scrolled ? 'bg-amber-500 text-rose-950' : 'bg-white/10 text-amber-500 backdrop-blur-md'}`}>
            <Utensils size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold text-white tracking-wider group-hover:text-amber-500 transition-colors">Manin</h1>
            <h2 className={`text-xs font-bold tracking-[0.3em] uppercase transition-colors ${scrolled ? 'text-amber-500' : 'text-stone-300'}`}>Korai Gosto</h2>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm uppercase tracking-widest font-medium relative group py-2 ${isActive ? 'text-amber-500' : 'text-white'
                  }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-amber-500 transform origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </Link>
            );
          })}
          <Link
            href="/contact"
            className={`px-6 py-2 rounded-sm border transition-all duration-300 ${scrolled
                ? 'border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-rose-950'
                : 'border-white text-white hover:bg-white hover:text-rose-900'
              }`}
          >
            Book Table
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute w-full bg-rose-950 shadow-2xl transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 border-t border-rose-800' : 'max-h-0'}`}>
        <nav className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`capitalize text-left text-lg font-serif ${pathname === link.href ? 'text-amber-500' : 'text-stone-300'}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;