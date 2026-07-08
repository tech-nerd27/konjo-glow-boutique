import React from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useApp();

  const handleMoveToCart = (product: any) => {
    addToCart(product);
    removeFromWishlist(product.id);
    toast.success('Moved to cart!');
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-6">
        <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mx-auto text-rose-pink">
          <Heart size={48} />
        </div>
        <h1 className="text-3xl font-serif font-bold text-burgundy">Your wishlist is empty</h1>
        <p className="text-gray-500 max-w-sm mx-auto">Save your favorite beauty items here to shop them later.</p>
        <Link to="/shop">
          <Button className="bg-burgundy hover:bg-cranberry text-white rounded-full px-10 h-12">
            Explore Shop
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-serif font-bold text-burgundy mb-12">My Wishlist</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {wishlist.map((product) => (
          <div key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-rose-50 shadow-sm transition-all hover:shadow-lg">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => removeFromWishlist(product.id)}
                  className="bg-white/90 backdrop-blur-sm p-2 rounded-full text-gray-400 hover:text-red-500 shadow-sm"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                <Button 
                  onClick={() => handleMoveToCart(product)}
                  className="w-full bg-burgundy hover:bg-cranberry text-white rounded-full flex items-center justify-center gap-2"
                >
                  Move to Cart
                </Button>
              </div>
            </div>
            <div className="p-6 space-y-2 text-center">
              <h3 className="text-lg font-serif font-bold text-burgundy">{product.name}</h3>
              <p className="text-rose-pink font-semibold">{product.price} ETB</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
