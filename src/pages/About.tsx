import React from 'react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="flex flex-col">
      <section className="relative h-[50vh] flex items-center justify-center bg-burgundy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/cb8a52ed-085d-46a8-8313-bdcba27b64e0/hero-beauty-salon-ecfe7c4e-1783510999303.webp" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Story</h1>
          <p className="text-xl text-rose-100 max-w-2xl mx-auto">Founded on the belief that every woman deserves to feel beautiful, naturally.</p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-serif font-bold text-burgundy">Rooted in Ethiopia, Inspired by the World</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Konjo Beauty began as a small boutique salon in Addis Ababa with a vision to celebrate Ethiopian beauty. Today, we have grown into a premium cosmetics brand and a network of luxury salons, serving clients across the country with a commitment to quality and natural ingredients.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our mission is to empower individuals by providing high-end beauty solutions that honor our cultural heritage while embracing modern global trends.
            </p>
            <div className="flex gap-10 py-6 border-y border-rose-50">
              <div>
                <p className="text-4xl font-bold text-rose-pink">10+</p>
                <p className="text-gray-500 uppercase text-xs font-bold tracking-widest">Years of Excellence</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-rose-pink">5k+</p>
                <p className="text-gray-500 uppercase text-xs font-bold tracking-widest">Happy Clients</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-rose-pink">4</p>
                <p className="text-gray-500 uppercase text-xs font-bold tracking-widest">Salon Branches</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/cb8a52ed-085d-46a8-8313-bdcba27b64e0/professional-artist-40259db2-1783510999131.webp" 
              alt="About Us" 
              className="rounded-[3rem] shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-soft-pink rounded-full -z-0 opacity-50 blur-3xl"></div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-12 rounded-[2.5rem] shadow-sm space-y-4">
              <h3 className="text-2xl font-serif font-bold text-burgundy">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">To provide premium beauty services and products that enhance natural beauty and boost confidence through expert care and innovation.</p>
            </div>
            <div className="bg-white p-12 rounded-[2.5rem] shadow-sm space-y-4">
              <h3 className="text-2xl font-serif font-bold text-burgundy">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">To be the leading luxury beauty brand in East Africa, recognized for excellence, integrity, and our celebration of diverse beauty standards.</p>
            </div>
            <div className="bg-white p-12 rounded-[2.5rem] shadow-sm space-y-4">
              <h3 className="text-2xl font-serif font-bold text-burgundy">Our Values</h3>
              <p className="text-gray-600 leading-relaxed">Excellence in every touch, authenticity in every product, and a deep respect for our community and environment.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
