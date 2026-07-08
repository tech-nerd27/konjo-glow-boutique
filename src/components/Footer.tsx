import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-burgundy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-serif font-bold tracking-tighter">
              KONJO <span className="text-soft-pink font-light">BEAUTY</span>
            </Link>
            <p className="text-rose-100 leading-relaxed">
              Ethiopia's premier luxury beauty destination. Where natural beauty meets modern elegance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-rose-pink transition-colors"><Share2 size={20} /></a>
              <a href="#" className="hover:text-rose-pink transition-colors"><Globe size={20} /></a>
              <a href="#" className="hover:text-rose-pink transition-colors"><Mail size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-rose-100">
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop Products</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/branches" className="hover:text-white transition-colors">Salon Branches</Link></li>
              <li><Link to="/professionals" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link to="/book" className="hover:text-white transition-colors">Book Now</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Customer Care</h3>
            <ul className="space-y-4 text-rose-100">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-serif font-semibold mb-6">Newsletter</h3>
            <p className="text-rose-100">Subscribe to get special offers and beauty tips.</p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-white/10 border border-white/20 rounded-md px-4 py-2 focus:outline-none focus:border-rose-pink"
              />
              <button className="bg-rose-pink hover:bg-flamingo-pink text-white font-medium py-2 rounded-md transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-rose-200 text-sm">
          <p>© {new Date().getFullYear()} Konjo Beauty Ethiopia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
