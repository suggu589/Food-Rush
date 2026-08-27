import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Mail, 
  Lock, 
  Phone, 
  User as UserIcon, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2 
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    closeAuthModal, 
    authModalMode, 
    openAuthModal, 
    login, 
    register, 
    showToast 
  } = useApp();

  const [emailOrPhone, setEmailOrPhone] = useState('avinash@foodrush.app');
  const [password, setPassword] = useState('pass123');

  // Sign up fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone) {
      showToast('Validation Error', 'Please enter your email or phone number.', 'error');
      return;
    }
    login(emailOrPhone, password);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !signupPhone || !signupPassword) {
      showToast('Validation Error', 'Please fill all required fields.', 'error');
      return;
    }
    if (signupPassword !== confirmPassword) {
      showToast('Password Mismatch', 'Password and confirm password do not match.', 'error');
      return;
    }
    register(name, email, signupPhone, signupPassword);
  };

  const handleGoogleLogin = () => {
    login('google_user@foodrush.app');
    showToast('Google Sign-In 🚀', 'Successfully signed in with Google!', 'success');
  };

  const handleDemoAdmin = () => {
    login('admin@foodrush.app');
    showToast('Demo Admin Logged In ⚡', 'Switched to Admin account.', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0A0B0E] border-2 border-electric-blue shadow-neon-blue-lg rounded-3xl max-w-md w-full p-6 sm:p-8 relative overflow-hidden">
        
        {/* Glow corners */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-electric-blue/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-bright-yellow/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {authModalMode === 'login' ? (
          /* LOGIN FORM */
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#12141A] border border-electric-blue flex items-center justify-center text-2xl shadow-neon-blue-sm mb-3">
                🍔
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Welcome Back 👋
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Enter your credentials to access your FoodRush account
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Email / Phone Number</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder="name@example.com or +91..."
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue focus:shadow-neon-blue-sm rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue focus:shadow-neon-blue-sm rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-gray-400">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-cyan-400" />
                  <span>Remember me</span>
                </label>
                <button type="button" onClick={() => showToast('Reset Link Sent', 'Password reset instructions sent to your email.', 'info')} className="text-bright-yellow hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="btn-yellow w-full py-3.5 text-sm font-black shadow-neon-yellow"
              >
                <span>Login</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Social Divider */}
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-white/10"></div>
              <span className="flex-shrink mx-4 text-[10px] text-gray-500 uppercase font-bold tracking-wider">Or continue with</span>
              <div className="flex-grow border-t border-white/10"></div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-2xl bg-[#12141A] border border-white/15 hover:border-white/40 text-xs font-bold text-white transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
                <span>Continue with Google</span>
              </button>

              {/* 1-Click Demo Login */}
              <button
                type="button"
                onClick={handleDemoAdmin}
                className="w-full text-center text-xs text-electric-blue hover:text-bright-yellow py-1.5 font-bold transition-colors"
              >
                ⚡ 1-Click Quick Demo Login
              </button>
            </div>

            <div className="text-center text-xs text-gray-400">
              Don't have an account?{' '}
              <button
                onClick={() => openAuthModal('signup')}
                className="font-bold text-bright-yellow hover:underline"
              >
                Sign Up
              </button>
            </div>
          </div>
        ) : (
          /* SIGNUP FORM */
          <div className="space-y-5">
            <div className="text-center">
              <h2 className="text-2xl font-black text-white tracking-tight">
                Create Your FoodRush Account
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Unlock ₹100 Welcome Wallet bonus & lightning deliveries
              </p>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-gray-300 block mb-0.5">Full Name *</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Avinash Madagala"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl py-2.5 pl-9 pr-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-300 block mb-0.5">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="avinash@example.com"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl py-2.5 pl-9 pr-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-300 block mb-0.5">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={signupPhone}
                    onChange={(e) => setSignupPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl py-2.5 pl-9 pr-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-300 block mb-0.5">Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl py-2.5 pl-9 pr-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-300 block mb-0.5">Confirm Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl py-2.5 pl-9 pr-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-yellow w-full py-3 text-xs sm:text-sm font-black shadow-neon-yellow mt-3"
              >
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="text-center text-xs text-gray-400 pt-1">
              Already have an account?{' '}
              <button
                onClick={() => openAuthModal('login')}
                className="font-bold text-bright-yellow hover:underline"
              >
                Login
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
