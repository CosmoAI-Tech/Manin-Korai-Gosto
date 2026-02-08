'use client';
import React, { useState } from 'react';

// Menu Data definition
const MENU_DATA = {
  bangla: {
    title: "Bangla Tradition",
    subtitle: "Authentic local flavors cooked to perfection",
    items: [
      { name: "Sada Vat (Per Plate)", price: "55", category: "Rice" },
      { name: "Hadi Biryani Beef/Mutton", price: "500", category: "Signature" },
      { name: "Hadi Biryani (Chicken)", price: "450", category: "Rice" },
      { name: "Chicken Biryani", price: "230", category: "Rice" },
      { name: "Hadi Khichuri Beef/Mutton", price: "450", category: "Rice" },
      { name: "Hyderabadi Biryani Indian", price: "650", category: "Special" },
      { name: "Ilish Khichuri / Ilish Polao", price: "650", category: "Seasonal" },
      { name: "Sada Polao / Plain Khichuri", price: "130", category: "Rice" },
      // Vorta
      { name: "Alu Vorta", price: "50", category: "Vorta" },
      { name: "Dhaniya Pata Vorta", price: "50", category: "Vorta" },
      { name: "Tomato Vorta", price: "50", category: "Vorta" },
      { name: "Kola Vorta", price: "50", category: "Vorta" },
      { name: "Begun Vorta", price: "50", category: "Vorta" },
      { name: "Dim Vorta", price: "50", category: "Vorta" },
      { name: "Ilish Vorta", price: "120", category: "Vorta" },
      { name: "Taki Vorta", price: "120", category: "Vorta" },
      { name: "Chingri Vorta", price: "120", category: "Vorta" },
      { name: "Loita Shutki Vuna", price: "150", category: "Vorta" },
      // Meat Highlights
      { name: "Korai Gosto (Kalo Bhuna)", price: "350", category: "Signature" },
      { name: "Korai Gosto (Lal Bhuna)", price: "300", category: "Beef" },
      { name: "Korai Gosto (Chui Jhal)", price: "395", category: "Beef" },
      { name: "Khasi Jhal Curry (2pcs)", price: "350", category: "Mutton" },
      { name: "Khasir Rezala Korai (3pcs)", price: "450", category: "Mutton" },
      { name: "Chicken Jhal Fry (3pcs)", price: "190", category: "Chicken" },
      { name: "Chicken Roast (1pcs)", price: "170", category: "Chicken" },
      { name: "Chicken Korai (5pcs)", price: "350", category: "Chicken" },
      { name: "Hash Vuna", price: "300", category: "Duck" },
      // Vegetables
      { name: "Mixed Sabji", price: "90", category: "Veg" },
      { name: "Dal Butter Fry", price: "180", category: "Veg" },
    ]
  },
  chinese: {
    title: "Chinese Fusion",
    subtitle: "A delightful blend of oriental spices",
    items: [
      { name: "Chicken/Prawn Ball (8pcs)", price: "450", category: "Appetizer" },
      { name: "Spring Roll (8pcs)", price: "450", category: "Appetizer" },
      { name: "Fried Wonthon (8pcs)", price: "420", category: "Appetizer" },
      { name: "Fried Wings (8pcs)", price: "490", category: "Appetizer" },
      { name: "Special Thai Soup (Thick)", price: "590", category: "Soup" },
      { name: "Tom Yum Gong Soup", price: "650", category: "Soup" },
      { name: "Chicken Corn Soup", price: "450", category: "Soup" },
      { name: "Manchurian Chicken", price: "590", category: "Chicken" },
      { name: "Thai Fried Chicken (8pcs)", price: "650", category: "Chicken" },
      { name: "Chicken Sizzling", price: "590", category: "Chicken" },
      { name: "Beef Sizzling", price: "680", category: "Beef" },
      { name: "Special Thai Mixed Noodles", price: "600", category: "Noodles" },
      { name: "American Chopsuey", price: "490", category: "Noodles" },
      { name: "Mixed Fried Rice", price: "550", category: "Rice" },
    ]
  },
  indian: {
    title: "Indian Tandoori",
    subtitle: "From the clay oven to your plate",
    items: [
      { name: "Butter Naan", price: "80", category: "Bread" },
      { name: "Garlic Naan", price: "90", category: "Bread" },
      { name: "Aloo Parata", price: "100", category: "Bread" },
      { name: "Tandori Chicken (2pcs)", price: "350", category: "Kabab" },
      { name: "Chicken Boti Kabab", price: "420", category: "Kabab" },
      { name: "Chicken Reshmi Kabab", price: "450", category: "Kabab" },
      { name: "Chicken Butter Masala", price: "490", category: "Curry" },
      { name: "Dal Makhani", price: "250", category: "Curry" },
    ]
  },
  sets: {
    title: "Chef's Set Menus",
    subtitle: "Curated combinations for the perfect meal",
    items: [
      { name: "Set-1", desc: "Egg Fried Rice, Thai Fried Chicken 2pcs, Mixed Vegetables, Soft Drinks", price: "330", category: "Chinese" },
      { name: "Set-2", desc: "Egg Fried Rice, Thai Fried Chicken 1pcs, Mixed Vegetables, Special Chicken Curry 3 Pcs, Thai Finger Prawn 1pcs, Soft Drinks", price: "430", category: "Chinese" },
      { name: "Set-3", desc: "Egg Fried Rice, Thai Fried Chicken 2pcs, Mixed Vegetables, Special Chicken Curry 4 Pcs, Thai Finger Prawn 1pcs, Soft Drinks", price: "470", category: "Chinese" },
      { name: "Set-4 (Bangla)", desc: "Plain Polaw, Korai Gosto, Egg-Masala, Mixed Vegetable, Firni, Salad", price: "450", category: "Bangla" },
      { name: "Set-5 (Bangla)", desc: "Plain Rice, Korai Gosto/Chicken Jhal Fry, Mixed Vegetable, Plain Dal/Vorta, Firni, Salad", price: "420", category: "Bangla" },
    ]
  },
  party: {
    title: "Grand Party Platters",
    subtitle: "Celebration feasts for groups",
    items: [
      { name: "Premium Kacci Platter", desc: "Kacci Beriyani, Jalikabab, Chicken Roast, Jorda/Yogurt, Soft Drink/Burhani, Green Salad, Chatni, Water", price: "950", category: "Party" },
      { name: "Chinese Feast A", desc: "Thai Soup, Wonton/Roll, Chicken Fried Rice, Fried Chicken, Chicken/Beef Chilli, Veg, Drink", price: "850", category: "Party" },
      { name: "Bangla Feast B", desc: "Plain Pullao, Chicken Roast, Mutton/Beef Rezala, Jalikabab, Veg, Firni, Drink", price: "850", category: "Party" },
    ]
  }
};

type MenuCategory = keyof typeof MENU_DATA;

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('bangla');

  const categories: { id: MenuCategory; label: string }[] = [
    { id: 'bangla', label: 'Bangla' },
    { id: 'chinese', label: 'Chinese' },
    { id: 'indian', label: 'Indian & Tandoori' },
    { id: 'sets', label: 'Set Menus' },
    { id: 'party', label: 'Party Platters' },
  ];

  const currentMenu = MENU_DATA[activeCategory];

  return (
    <div className="py-24 bg-stone-50 min-h-screen mt-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Discover Our Tastes</span>
          <h2 className="text-5xl font-serif font-bold text-rose-950 mt-3 mb-6">The Menu</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-3 font-medium transition-all duration-300 border ${activeCategory === cat.id
                  ? 'bg-rose-950 border-rose-950 text-white shadow-lg'
                  : 'bg-transparent border-stone-300 text-stone-600 hover:border-rose-900 hover:text-rose-900'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Layout */}
        <div className="max-w-5xl mx-auto bg-white p-8 md:p-12 shadow-2xl relative">
          {/* Decorative corners */}
          <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-amber-500"></div>
          <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-amber-500"></div>
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-amber-500"></div>
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-amber-500"></div>

          <div className="text-center mb-10">
            <h3 className="text-3xl font-serif font-bold text-rose-950">{currentMenu.title}</h3>
            <p className="text-stone-500 italic mt-2 font-serif">{currentMenu.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
            {currentMenu.items.map((item, index) => (
              <div key={index} className="group">
                <div className="flex items-end justify-between mb-1">
                  <h4 className="text-lg font-bold text-stone-800 font-serif group-hover:text-rose-700 transition-colors">
                    {item.name}
                  </h4>
                  <div className="flex-grow border-b-2 border-dotted border-stone-300 mx-3 mb-1.5"></div>
                  <span className="text-lg font-bold text-amber-600 font-serif">
                    ৳{item.price}
                  </span>
                </div>
                <div className="flex justify-between items-start">
                  <p className="text-sm text-stone-500 italic max-w-[90%] leading-relaxed">
                    {'desc' in item ? item.desc : item.category}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-stone-400 uppercase tracking-widest">All prices are exclusive of VAT</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuSection;