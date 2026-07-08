import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Calendar as CalendarIcon, Clock, MapPin, User, Sparkles, CheckCircle, ArrowLeft } from 'lucide-react';
import branches from '../data/branches.json';
import services from '../data/services.json';
import professionals from '../data/professionals.json';
import { toast } from 'sonner';

const Book = () => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    branch: '',
    service: '',
    professional: '',
    date: '',
    time: ''
  });

  const handleBooking = () => {
    toast.success("Appointment booked successfully! We've sent a confirmation to your phone.");
    setStep(6); // Success step
  };

  const steps = [
    { title: 'Select Branch', icon: <MapPin size={18} /> },
    { title: 'Choose Service', icon: <Sparkles size={18} /> },
    { title: 'Pick Professional', icon: <User size={18} /> },
    { title: 'Date & Time', icon: <CalendarIcon size={18} /> },
    { title: 'Confirm', icon: <CheckCircle size={18} /> }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl font-serif font-bold text-burgundy">Book Appointment</h1>
        <p className="text-gray-600">Secure your luxury beauty experience in just a few steps.</p>
      </div>

      {step < 6 && (
        <div className="flex justify-between items-center mb-12 overflow-x-auto pb-4 sm:pb-0 px-4">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-2 shrink-0">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                step > i + 1 ? 'bg-burgundy border-burgundy text-white' : 
                step === i + 1 ? 'border-rose-pink text-rose-pink bg-rose-50' : 
                'border-gray-100 text-gray-300'
              }`}>
                {step > i + 1 ? <CheckCircle size={20} /> : s.icon}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${
                step === i + 1 ? 'text-rose-pink' : 'text-gray-400'
              }`}>{s.title}</span>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white border border-rose-50 p-8 sm:p-12 rounded-[3rem] shadow-xl shadow-rose-100/20 min-h-[500px] flex flex-col">
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-serif font-bold text-burgundy">Where would you like to visit?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {branches.map(branch => (
                <button
                  key={branch.id}
                  onClick={() => {setBooking({...booking, branch: branch.name}); setStep(2);}}
                  className={`p-6 text-left rounded-3xl border-2 transition-all ${
                    booking.branch === branch.name ? 'border-burgundy bg-rose-50' : 'border-gray-50 hover:border-rose-100 hover:bg-rose-50/30'
                  }`}
                >
                  <h4 className="font-bold text-burgundy">{branch.name}</h4>
                  <p className="text-sm text-gray-500">{branch.location}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-serif font-bold text-burgundy">What service are you looking for?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map(service => (
                <button
                  key={service.id}
                  onClick={() => {setBooking({...booking, service: service.name}); setStep(3);}}
                  className={`p-6 text-left rounded-3xl border-2 transition-all ${
                    booking.service === service.name ? 'border-burgundy bg-rose-50' : 'border-gray-50 hover:border-rose-100 hover:bg-rose-50/30'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-burgundy">{service.name}</h4>
                      <p className="text-sm text-gray-500">{service.category}</p>
                    </div>
                    <span className="font-bold text-rose-pink">{service.price} ETB</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-serif font-bold text-burgundy">Choose your specialist</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {professionals.map(pro => (
                <button
                  key={pro.id}
                  onClick={() => {setBooking({...booking, professional: pro.name}); setStep(4);}}
                  className={`p-6 text-left rounded-3xl border-2 transition-all flex items-center gap-4 ${
                    booking.professional === pro.name ? 'border-burgundy bg-rose-50' : 'border-gray-50 hover:border-rose-100 hover:bg-rose-50/30'
                  }`}
                >
                  <img src={pro.image} className="w-16 h-16 rounded-2xl object-cover" alt="" />
                  <div>
                    <h4 className="font-bold text-burgundy">{pro.name}</h4>
                    <p className="text-sm text-gray-500">{pro.specialty}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-serif font-bold text-burgundy">Select Date & Time</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700 block uppercase tracking-widest">Select Date</label>
                <input 
                  type="date" 
                  className="w-full p-4 bg-rose-50 border border-rose-100 rounded-2xl focus:outline-none"
                  value={booking.date}
                  onChange={(e) => setBooking({...booking, date: e.target.value})}
                />
              </div>
              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700 block uppercase tracking-widest">Select Time</label>
                <div className="grid grid-cols-3 gap-2">
                  {['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map(t => (
                    <button
                      key={t}
                      onClick={() => setBooking({...booking, time: t})}
                      className={`p-2 text-sm font-bold rounded-xl border ${
                        booking.time === t ? 'bg-burgundy border-burgundy text-white' : 'border-rose-50 hover:bg-rose-50'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <Button 
              disabled={!booking.date || !booking.time}
              onClick={() => setStep(5)}
              className="w-full bg-burgundy hover:bg-cranberry text-white h-14 rounded-2xl mt-8"
            >
              Continue to Confirmation
            </Button>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-serif font-bold text-burgundy">Confirm Booking Details</h2>
            <div className="bg-rose-50 p-8 rounded-3xl space-y-6">
              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Branch</p>
                  <p className="font-bold text-burgundy">{booking.branch}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Service</p>
                  <p className="font-bold text-burgundy">{booking.service}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Specialist</p>
                  <p className="font-bold text-burgundy">{booking.professional}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Date & Time</p>
                  <p className="font-bold text-burgundy">{booking.date} at {booking.time}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => setStep(4)} variant="outline" className="flex-1 border-rose-100 text-burgundy h-14 rounded-2xl">
                Go Back
              </Button>
              <Button onClick={handleBooking} className="flex-[2] bg-rose-pink hover:bg-flamingo-pink text-white h-14 rounded-2xl">
                Confirm Appointment
              </Button>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="flex-grow flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center">
              <CheckCircle size={64} />
            </div>
            <h2 className="text-3xl font-serif font-bold text-burgundy">Appointment Confirmed!</h2>
            <p className="text-gray-500 max-w-sm">We look forward to seeing you at our {booking.branch} branch on {booking.date}.</p>
            <div className="pt-4 flex flex-col gap-3 w-full max-w-xs">
              <Link to="/" className="w-full">
                <Button className="w-full bg-burgundy hover:bg-cranberry text-white rounded-full">Return Home</Button>
              </Link>
              <Button variant="outline" className="w-full border-rose-100 text-burgundy rounded-full" onClick={() => window.print()}>Print Confirmation</Button>
            </div>
          </div>
        )}

        {step > 1 && step < 6 && (
          <button 
            onClick={() => setStep(step - 1)}
            className="mt-auto pt-8 text-rose-400 font-bold text-xs uppercase tracking-widest hover:text-rose-600 transition-colors"
          >
            ← Back to previous step
          </button>
        )}
      </div>
    </div>
  );
};

export default Book;
