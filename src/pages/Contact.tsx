import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Mail, Phone, MapPin, Send, Share2, Globe } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for reaching out! We'll get back to you soon.");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
        <h1 className="text-4xl font-serif font-bold text-burgundy">Get In Touch</h1>
        <p className="text-gray-600 text-lg">Have a question about our services or products? We'd love to hear from you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-rose-50 p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-rose-pink shadow-sm">
                <Phone size={24} />
              </div>
              <h3 className="font-bold text-burgundy">Phone</h3>
              <p className="text-gray-600">+251 911 223 344</p>
              <p className="text-gray-600">+251 116 123 456</p>
            </div>
            <div className="bg-rose-50 p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-rose-pink shadow-sm">
                <Mail size={24} />
              </div>
              <h3 className="font-bold text-burgundy">Email</h3>
              <p className="text-gray-600">hello@konjobeauty.et</p>
              <p className="text-gray-600">support@konjobeauty.et</p>
            </div>
          </div>

          <div className="bg-burgundy text-white p-10 rounded-[3rem] space-y-8">
            <div className="flex items-start gap-4">
              <MapPin className="text-soft-pink mt-1 shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-xl mb-2">Main Headquarters</h4>
                <p className="text-rose-100">Bole Road, Next to Edna Mall<br />Addis Ababa, Ethiopia</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-xl mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <button className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-rose-pink transition-colors">
                  <Share2 size={24} />
                </button>
                <button className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-rose-pink transition-colors">
                  <Globe size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-rose-100 shadow-xl shadow-rose-100/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-rose-50/30 border border-rose-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-200"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-rose-50/30 border border-rose-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-200"
                  placeholder="Your Email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Subject</label>
              <input 
                type="text" 
                required
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full px-4 py-3 bg-rose-50/30 border border-rose-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-200"
                placeholder="How can we help?"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Message</label>
              <textarea 
                rows={5} 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 bg-rose-50/30 border border-rose-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-200 resize-none"
                placeholder="Tell us more..."
              ></textarea>
            </div>
            <Button type="submit" className="w-full bg-burgundy hover:bg-cranberry text-white h-14 rounded-2xl flex items-center gap-2">
              <Send size={18} /> Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
