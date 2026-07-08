import React from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useApp();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const delivery = subtotal > 0 ? 150 : 0;
  const total = subtotal + delivery;

  const handleCheckout = () => {
    toast.success("Checkout successful! Thank you for your order.");
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-6">
        <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mx-auto text-rose-pink">
          <ShoppingBag size={48} />
        </div>
        <h1 className="text-3xl font-serif font-bold text-burgundy">Your cart is empty</h1>
        <p className="text-gray-500 max-w-sm mx-auto">Looks like you haven't added anything to your cart yet. Discover our beauty products.</p>
        <Link to="/shop">
          <Button className="bg-burgundy hover:bg-cranberry text-white rounded-full px-10 h-12">
            Go Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-serif font-bold text-burgundy mb-12">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-6 p-6 bg-white border border-rose-50 rounded-[2rem]">
              <div className="w-32 h-32 bg-gray-100 rounded-2xl overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-burgundy">{item.name}</h3>
                    <p className="text-rose-pink font-semibold">{item.price} ETB</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-rose-100 rounded-full">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:text-rose-pink transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:text-rose-pink transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="ml-auto font-bold text-burgundy">
                    {item.price * item.quantity} ETB
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-rose-50/50 p-10 rounded-[3rem] h-fit sticky top-24">
          <h2 className="text-2xl font-serif font-bold text-burgundy mb-8">Order Summary</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{subtotal} ETB</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span>{delivery} ETB</span>
            </div>
            <div className="pt-4 border-t border-rose-100 flex justify-between font-bold text-burgundy text-xl">
              <span>Total</span>
              <span>{total} ETB</span>
            </div>
          </div>
          <Button 
            onClick={handleCheckout}
            className="w-full bg-burgundy hover:bg-cranberry text-white h-14 rounded-2xl text-lg flex items-center justify-center gap-2"
          >
            Checkout Now <ArrowRight size={20} />
          </Button>
          <p className="text-xs text-center text-gray-400 mt-6">Secure checkout powered by Konjo Beauty Pay.</p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
