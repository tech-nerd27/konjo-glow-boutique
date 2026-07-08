import React from 'react';
import branches from '../data/branches.json';
import { Button } from '../components/ui/button';
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Branches = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl font-serif font-bold text-burgundy">Our Locations</h1>
        <p className="text-gray-600">Find a Konjo Beauty salon branch near you and experience our luxury services in person.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {branches.map((branch) => (
          <div key={branch.id} className="bg-white rounded-3xl overflow-hidden border border-rose-100 shadow-sm hover:shadow-lg transition-all">
            <div className="h-64 overflow-hidden">
              <img src={branch.image} alt={branch.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 space-y-6">
              <h3 className="text-2xl font-serif font-bold text-burgundy">{branch.name}</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-gray-600">
                  <MapPin className="text-rose-pink mt-1" size={20} />
                  <span>{branch.location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone className="text-rose-pink" size={20} />
                  <span>{branch.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Clock className="text-rose-pink" size={20} />
                  <span>{branch.hours}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <Link to="/book" className="w-full">
                  <Button className="w-full bg-burgundy hover:bg-cranberry text-white rounded-full">
                    Book Appointment
                  </Button>
                </Link>
                <Button variant="outline" className="border-rose-100 text-burgundy rounded-full group">
                  View On Map <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Branches;
