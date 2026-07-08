import React from 'react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import products from '../data/products.json';
import { ShoppingBag, ArrowRight, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Home = () => {
  const { addToCart } = useApp();
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/cb8a52ed-085d-46a8-8313-bdcba27b64e0/hero-beauty-salon-ecfe7c4e-1783510999303.webp" 
            alt="Hero" 
            className="w-full h-full object-cover brightness-[0.7]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              Where Ethiopian <br />
              <span className="text-soft-pink">Beauty Shines</span> <br />
              Naturally
            </h1>
            <p className="text-xl md:text-2xl text-rose-50 font-light max-w-lg">
              Experience the fusion of traditional Ethiopian wisdom and modern luxury beauty.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/shop">
                <Button className="bg-rose-pink hover:bg-flamingo-pink text-white h-14 px-10 text-lg rounded-full">
                  Shop Collection
                </Button>
              </Link>
              <Link to="/book">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-burgundy h-14 px-10 text-lg rounded-full">
                  Book Appointment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-rose-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-serif font-bold text-burgundy">Curated Collections</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Discover our premium range of cosmetics tailored for every need.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Skincare', img: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/cb8a52ed-085d-46a8-8313-bdcba27b64e0/skincare-collection-887d6efb-1783510998636.webp' },
              { name: 'Makeup', img: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/cb8a52ed-085d-46a8-8313-bdcba27b64e0/makeup-collection-f7a696fa-1783510999407.webp' },
              { name: 'Hair Care', img: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/cb8a52ed-085d-46a8-8313-bdcba27b64e0/hair-care-collection-10db2053-1783510998945.webp' }
            ].map((cat) => (
              <Link to="/shop" key={cat.name} className="group relative h-80 overflow-hidden rounded-2xl">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy/80 via-transparent to-transparent flex items-end p-8">
                  <div className="text-white space-y-2">
                    <h3 className="text-2xl font-serif font-bold">{cat.name}</h3>
                    <div className="flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Browse More <ArrowRight size={16} className="ml-2" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-burgundy">Best Sellers</h2>
              <p className="text-gray-600">Our most loved beauty essentials.</p>
            </div>
            <Link to="/shop" className="text-rose-pink font-semibold flex items-center hover:underline">
              View All <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-rose-100 transition-all hover:shadow-xl hover:shadow-rose-100/50">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <button 
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 right-4 bg-white text-burgundy p-3 rounded-full shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all hover:bg-burgundy hover:text-white"
                  >
                    <ShoppingBag size={20} />
                  </button>
                </div>
                <div className="p-6 space-y-2 text-center">
                  <p className="text-xs text-rose-400 font-bold uppercase tracking-widest">{product.category}</p>
                  <h3 className="text-lg font-serif font-bold text-burgundy">{product.name}</h3>
                  <p className="text-rose-pink font-semibold font-sans">{product.price} ETB</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-burgundy text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-4xl font-serif font-bold mb-4">What Our Clients Say</h2>
             <div className="flex justify-center space-x-1 mb-8">
               {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-soft-pink text-soft-pink" />)}
             </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Selamawit K.", text: "The best skincare routine I've ever had. My skin has never looked more radiant!", role: "Verified Customer" },
              { name: "Bruktawit T.", text: "Konjo Beauty's salon service is world-class. The professionals really know their craft.", role: "Loyal Client" },
              { name: "Hana G.", text: "Luxury at its finest. The Addis Ababa branch interior is just stunning.", role: "Beauty Enthusiast" }
            ].map((t, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 relative">
                <p className="text-lg italic mb-6 leading-relaxed text-rose-100">"{t.text}"</p>
                <div>
                  <p className="font-bold text-soft-pink">{t.name}</p>
                  <p className="text-xs text-rose-300 uppercase tracking-tighter">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
