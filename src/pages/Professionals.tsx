import React from 'react';
import professionals from '../data/professionals.json';
import { Button } from '../components/ui/button';
import { Star, Award, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Professionals = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl font-serif font-bold text-burgundy">Meet Our Specialists</h1>
        <p className="text-gray-600">Our team consists of Ethiopia's most talented and certified beauty professionals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {professionals.map((pro) => (
          <div key={pro.id} className="group bg-white rounded-3xl overflow-hidden border border-rose-100 hover:shadow-xl transition-all">
            <div className="relative aspect-square overflow-hidden">
              <img src={pro.image} alt={pro.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-burgundy text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Star size={12} className="fill-rose-pink text-rose-pink" /> {pro.rating}
                </span>
              </div>
            </div>
            <div className="p-6 text-center space-y-4">
              <div>
                <h3 className="text-xl font-serif font-bold text-burgundy">{pro.name}</h3>
                <p className="text-rose-pink font-medium text-sm">{pro.specialty}</p>
              </div>
              <div className="flex justify-center items-center gap-4 text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1"><Award size={14} /> {pro.experience}</span>
              </div>
              <Link to="/book" className="block pt-2">
                <Button className="w-full bg-rose-50 hover:bg-rose-100 text-burgundy border-none rounded-full flex items-center justify-center gap-2">
                  <Calendar size={16} /> Book Now
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Professionals;
