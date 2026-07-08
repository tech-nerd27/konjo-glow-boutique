import React from 'react';
import services from '../data/services.json';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Scissors, Sparkles, UserCheck, Heart, Coffee, Star } from 'lucide-react';

const Services = () => {
  const serviceIcons: Record<string, any> = {
    "Makeup": <Sparkles className="text-rose-pink" size={32} />,
    "Hair Services": <Scissors className="text-rose-pink" size={32} />,
    "Facial": <UserCheck className="text-rose-pink" size={32} />,
    "Spa": <Coffee className="text-rose-pink" size={32} />,
    "Nails": <Star className="text-rose-pink" size={32} />
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl font-serif font-bold text-burgundy">Our Luxury Services</h1>
        <p className="text-gray-600">Elevate your beauty experience with our signature treatments and professional styling.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div key={service.id} className="bg-white p-10 rounded-3xl border border-rose-50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-6">
              <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center">
                {serviceIcons[service.category] || <Sparkles className="text-rose-pink" size={32} />}
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-bold text-burgundy">{service.name}</h3>
                <p className="text-rose-400 font-bold text-sm uppercase tracking-widest">{service.category}</p>
                <p className="text-gray-500 leading-relaxed">
                  Experience {service.name.toLowerCase()} tailored to your unique features and style.
                </p>
              </div>
              <div className="flex items-center gap-4 py-4 border-y border-rose-50">
                <div className="text-burgundy font-bold text-xl">{service.price} ETB</div>
                <div className="text-gray-400 text-sm">{service.duration}</div>
              </div>
            </div>
            <Link to="/book" className="mt-8">
              <Button className="w-full bg-burgundy hover:bg-cranberry text-white rounded-full">
                Book This Service
              </Button>
            </Link>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <section className="mt-32 py-20 bg-rose-50 rounded-[4rem] px-8 text-center">
        <h2 className="text-3xl font-serif font-bold text-burgundy mb-12">The Konjo Experience</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { title: "Premium Products", desc: "We use only the finest natural and luxury products.", icon: <Heart className="mx-auto mb-4 text-rose-pink" /> },
            { title: "Expert Stylists", desc: "Our team is certified and highly experienced.", icon: <UserCheck className="mx-auto mb-4 text-rose-pink" /> },
            { title: "Luxury Ambiance", desc: "Designed for your comfort and relaxation.", icon: <Sparkles className="mx-auto mb-4 text-rose-pink" /> },
            { title: "Ethiopian Spirit", desc: "Rooted in our rich traditional beauty heritage.", icon: <Star className="mx-auto mb-4 text-rose-pink" /> }
          ].map((item, i) => (
            <div key={i} className="space-y-2">
              {item.icon}
              <h3 className="text-xl font-bold text-burgundy">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
