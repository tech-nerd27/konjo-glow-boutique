import React, { useState } from 'react';
import products from '../data/products.json';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Search, ShoppingBag, Heart } from 'lucide-react';
import { toast } from 'sonner';

const Shop = () => {
  const { addToCart, addToWishlist, isInWishlist, removeFromWishlist } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleWishlist = (product: any) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.info('Removed from wishlist');
    } else {
      addToWishlist(product);
      toast.success('Added to wishlist');
    }
  };

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast.success('Added to cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
        <h1 className="text-4xl font-serif font-bold text-burgundy">Shop Beauty</h1>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-rose-100 rounded-full focus:outline-none focus:ring-2 focus:ring-rose-200"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-burgundy text-white' 
                    : 'bg-rose-50 text-gray-600 hover:bg-rose-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-rose-50 transition-all hover:shadow-xl">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 right-4">
                  <button 
                    onClick={() => handleWishlist(product)}
                    className={`p-2 rounded-full shadow-md transition-colors ${
                      isInWishlist(product.id) ? 'bg-rose-pink text-white' : 'bg-white text-gray-400 hover:text-rose-pink'
                    }`}
                  >
                    <Heart size={18} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <Button 
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-burgundy hover:bg-cranberry text-white rounded-full flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={18} /> Add to Cart
                  </Button>
                </div>
              </div>
              <div className="p-6 space-y-2 text-center">
                <p className="text-xs text-rose-400 font-bold uppercase tracking-widest">{product.category}</p>
                <h3 className="text-lg font-serif font-bold text-burgundy">{product.name}</h3>
                <p className="text-rose-pink font-semibold">{product.price} ETB</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No products found matching your search.</p>
          <Button 
            variant="link" 
            onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
            className="text-rose-pink"
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default Shop;
