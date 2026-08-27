import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Sparkles, 
  MessageSquare, 
  Clock, 
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast('Fill Fields', 'Please complete all required fields.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Message Sent! ✉️', 'Our support squad will respond within 15 minutes.', 'success');
  };

  const faqs = [
    {
      q: 'How fast is FoodRush delivery in Anakapalli?',
      a: 'FoodRush delivers in an average of 25 to 30 minutes. Our smart dispatch system pairs you with the closest rider the moment your food starts cooking.'
    },
    {
      q: 'How do I use promo codes like FOOD100 or FIRST50?',
      a: 'You can enter and apply promo vouchers in your Cart Drawer or at Checkout. Your discount will be calculated immediately before payment.'
    },
    {
      q: 'How can I register my restaurant on FoodRush?',
      a: 'Head over to our Admin / Partner portal or submit this contact form. Our onboarding team activates certified restaurants within 24 hours.'
    },
    {
      q: 'What if my order is delayed or damaged?',
      a: 'We offer an unconditional 100% money-back guarantee. You can contact your delivery rider directly via live tracking or reach our 24/7 helpdesk.'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue text-electric-blue text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-bright-yellow" />
          <span>24/7 Customer Care</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          We’re Here to <span className="text-bright-yellow">Help You.</span>
        </h1>
        <p className="text-sm text-gray-400">
          Have a question about your order, want to partner with us, or share feedback? Reach out directly.
        </p>
      </div>

      {/* Main Grid: Form + Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Information Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="neon-card bg-[#0A0B0E] p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-electric-blue/15 border border-electric-blue flex items-center justify-center text-electric-blue">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-semibold uppercase">Email Support</div>
                <div className="text-sm font-bold text-white">support@foodrush.app</div>
              </div>
            </div>
            <p className="text-xs text-gray-400 pt-1">Average response time: 15 minutes</p>
          </div>

          <div className="neon-card bg-[#0A0B0E] p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-bright-yellow/15 border border-bright-yellow flex items-center justify-center text-bright-yellow">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-semibold uppercase">Phone Hotline</div>
                <div className="text-sm font-bold text-white">+91 98765 43210 / 1800-RUSH-FOOD</div>
              </div>
            </div>
            <p className="text-xs text-gray-400 pt-1">Available 24 hours a day, 7 days a week</p>
          </div>

          <div className="neon-card bg-[#0A0B0E] p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500 flex items-center justify-center text-emerald-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-semibold uppercase">Headquarters</div>
                <div className="text-sm font-bold text-white">FoodRush HQ, Ring Road, Anakapalli</div>
              </div>
            </div>
            <p className="text-xs text-gray-400 pt-1">Andhra Pradesh 531001, India</p>
          </div>

        </div>

        {/* Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="neon-card bg-[#0A0B0E] p-8 space-y-6">
            <div className="pb-3 border-b border-white/10">
              <h2 className="text-xl font-bold text-white">Send Us a Direct Message</h2>
              <p className="text-xs text-gray-400">Fill in the details below and we'll reply right away.</p>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-3 bg-[#12141A] rounded-2xl border border-emerald-500/50">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold text-white">Thank You, {name}!</h3>
                <p className="text-xs text-gray-300">
                  Your message has been received. Our priority support agent has been notified.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setMessage(''); }}
                  className="btn-yellow text-xs py-2 px-5 mt-3 font-bold"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-300 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Avinash Madagala"
                      className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-300 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="avinash@example.com"
                      className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Message / Inquiry *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our food delivery team help you today?"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-yellow w-full py-3.5 text-sm font-black shadow-neon-yellow flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Frequently Asked Questions */}
      <div className="space-y-6 pt-6">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white">Frequently Asked Questions</h2>
          <p className="text-xs text-gray-400 mt-1">Quick answers to common questions about FoodRush</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0A0B0E] border border-electric-blue/30 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 flex items-center justify-between text-left text-sm font-bold text-white hover:text-bright-yellow transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-bright-yellow' : 'text-gray-400'}`} />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-gray-400 leading-relaxed border-t border-white/5 pt-2">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
