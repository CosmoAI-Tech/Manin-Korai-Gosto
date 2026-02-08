'use client';
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const ContactSection = () => {
  return (
    <div className="py-24 bg-rose-950 text-white mt-16 min-h-[80vh] flex flex-col justify-center relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 gap-0 bg-white shadow-2xl overflow-hidden rounded-sm">

          {/* Info Side */}
          <div className="p-12 md:p-16 text-stone-800 flex flex-col justify-center bg-stone-50">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">Get in Touch</span>
            <h2 className="text-4xl font-serif font-bold text-rose-950 mb-8">Visit Manin</h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-rose-100 p-3 rounded-full text-rose-900">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Location</h4>
                  <p className="text-stone-600">
                    F Haque Tower, 107 Bir Uttam CR Datta Road,<br />
                    Sonargaon Road, Dhaka, 1205
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-rose-100 p-3 rounded-full text-rose-900">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Reservation</h4>
                  <p className="text-stone-600 text-lg font-medium">+880 2223-363339</p>
                  <p className="text-stone-500">+88 01883500872</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-rose-100 p-3 rounded-full text-rose-900">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <p className="text-stone-600">ceo.maninrestaurant@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-full min-h-[400px] bg-stone-200 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.126435777134!2d90.39130767595678!3d23.74286788906963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8bd552c2b3b%3A0x4e70f117856f0c22!2sF%20Haque%20Tower!5e0!3m2!1sen!2sbd!4v1708880000000!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              className="absolute inset-0 grayscale hover:grayscale-0 transition duration-700"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;