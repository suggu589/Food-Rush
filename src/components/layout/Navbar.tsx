import React, { useState, useEffect } from 'react';
import { useApp, type PageType } from '../../context/AppContext';
import { 
  Search, 
  MapPin, 
  ShoppingCart, 
  User as UserIcon, 
  Menu, 
  X, 
  ChevronDown, 
  Flame, 
  ShieldCheck, 
  LogOut, 
  Package, 
  Heart,
  Sparkles
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentPage, 
    navigateTo, 
    cartCount, 
    setIsCartDrawerOpen, 
    currentLocation, 
    setIsLocationModalOpen,
    user,
    openAuthModal,
    logout
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: PageType; icon?: React.ReactNode }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Restaurants', page: 'restaurants' },
    { label: 'Offers', page: 'offers', icon: <Flame className="w-4 h-4 text-bright-yellow animate-pulse" /> },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNav = (page: PageType) => {
    navigateTo(page);
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
  };

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      isScrolled 
        ? 'bg-black/95 backdrop-blur-xl border-b border-electric-blue/50 shadow-[0_4px_25px_rgba(0,240,255,0.2)]' 
        : 'bg-black border-b border-electric-blue/30'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LEFT: Logo & Location */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => handleNav('home')}
              className="flex items-center gap-2 group text-left focus:outline-none"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#0F1117] border border-electric-blue flex items-center justify-center text-2xl shadow-neon-blue group-hover:scale-105 group-hover:border-bright-yellow group-hover:shadow-neon-yellow transition-all duration-300">
                🍔
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-black tracking-tight text-white group-hover:text-electric-blue transition-colors">
                    Food<span className="text-bright-yellow">Rush</span>
                  </span>
                  <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-electric-blue/20 text-electric-blue border border-electric-blue/40 tracking-wider">
                    2.0
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium tracking-wide hidden sm:block">FUTURISTIC DELIVERY</p>
              </div>
            </button>

            {/* Quick Location Pill */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0F1117] border border-electric-blue/30 hover:border-electric-blue hover:shadow-neon-blue-sm transition-all text-xs text-gray-300 group max-w-[220px]"
            >
              <MapPin className="w-4 h-4 text-electric-blue group-hover:scale-110 transition-transform flex-shrink-0" />
              <span className="truncate font-semibold text-white">{currentLocation.split(',')[0]}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500 group-hover:text-electric-blue transition-colors flex-shrink-0" />
            </button>
          </div>

          {/* CENTER: Nav links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => handleNav(link.page)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold transition-all relative ${
                    isActive
                      ? 'text-electric-blue bg-electric-blue/10 border border-electric-blue/60 shadow-neon-blue-sm'
                      : 'text-gray-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-electric-blue shadow-[0_0_8px_#00F0FF]" />
                  )}
                </button>
              );
            })}
            
            {/* Admin link badge */}
            <button
              onClick={() => handleNav('admin')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentPage === 'admin'
                  ? 'text-black bg-bright-yellow shadow-neon-yellow'
                  : 'text-gray-400 hover:text-bright-yellow border border-dashed border-white/20 hover:border-bright-yellow'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </nav>

          {/* RIGHT: Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Search shortcut button */}
            <button
              onClick={() => handleNav('restaurants')}
              className="p-2.5 rounded-2xl bg-[#0F1117] border border-white/15 hover:border-electric-blue hover:text-electric-blue text-gray-400 hover:shadow-neon-blue-sm transition-all focus:outline-none"
              title="Search Dishes & Restaurants"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Mobile Location button */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="lg:hidden p-2.5 rounded-2xl bg-[#0F1117] border border-electric-blue/30 text-electric-blue hover:shadow-neon-blue-sm transition-all"
              title="Change Location"
            >
              <MapPin className="w-5 h-5" />
            </button>

            {/* Cart Button with Count Badge */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative p-2.5 rounded-2xl bg-[#0F1117] border border-electric-blue text-white hover:shadow-neon-blue transition-all group"
              title="View Cart"
            >
              <ShoppingCart className="w-5 h-5 text-electric-blue group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[22px] h-[22px] px-1 rounded-full bg-bright-yellow text-black text-xs font-black flex items-center justify-center shadow-neon-yellow animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Auth or Profile Button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-full bg-[#0F1117] border border-electric-blue/50 hover:border-electric-blue hover:shadow-neon-blue-sm transition-all text-left"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-electric-blue"
                  />
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-bold text-white truncate max-w-[90px]">{user.name.split(' ')[0]}</div>
                    <div className="text-[10px] text-bright-yellow font-semibold">₹{user.walletBalance} Wallet</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>

                {/* Dropdown menu */}
                {isUserDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-[#0A0B0E] border border-electric-blue shadow-neon-blue-lg rounded-2xl p-2 z-50 animate-fadeIn">
                    <div className="px-3 py-2 border-b border-white/10">
                      <div className="text-sm font-bold text-white truncate">{user.name}</div>
                      <div className="text-xs text-gray-400 truncate">{user.email}</div>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => handleNav('profile')}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-left"
                      >
                        <UserIcon className="w-4 h-4 text-electric-blue" />
                        My Profile & Addresses
                      </button>
                      <button
                        onClick={() => handleNav('profile')}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-left"
                      >
                        <Package className="w-4 h-4 text-bright-yellow" />
                        Order History
                      </button>
                      <button
                        onClick={() => handleNav('profile')}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-left"
                      >
                        <Heart className="w-4 h-4 text-rose-400" />
                        Favorite Restaurants
                      </button>
                    </div>
                    <div className="pt-1 border-t border-white/10">
                      <button
                        onClick={() => { logout(); setIsUserDropdownOpen(false); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="btn-yellow text-xs sm:text-sm py-2 px-4 sm:px-6"
              >
                <Sparkles className="w-4 h-4" />
                <span>Login</span>
              </button>
            )}

            {/* Mobile hamburger button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-2xl bg-[#0F1117] border border-white/20 text-white hover:border-electric-blue transition-all"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-bright-yellow" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#07080B] border-b border-electric-blue/50 p-5 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[#12141A] border border-electric-blue/30 mb-4">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-electric-blue" />
              <div>
                <div className="text-[10px] text-gray-400 font-semibold uppercase">Current Location</div>
                <div className="text-xs font-bold text-white truncate max-w-[200px]">{currentLocation}</div>
              </div>
            </div>
            <button
              onClick={() => { setIsMobileMenuOpen(false); setIsLocationModalOpen(true); }}
              className="text-xs font-bold text-bright-yellow underline"
            >
              Change
            </button>
          </div>

          {navLinks.map((link) => {
            const isActive = currentPage === link.page;
            return (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`w-full flex items-center justify-between p-3 rounded-2xl text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-electric-blue/15 text-electric-blue border border-electric-blue shadow-neon-blue-sm'
                    : 'text-gray-300 hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  {link.icon}
                  <span>{link.label}</span>
                </div>
                {isActive && <div className="w-2 h-2 rounded-full bg-electric-blue shadow-[0_0_8px_#00F0FF]" />}
              </button>
            );
          })}

          <button
            onClick={() => handleNav('admin')}
            className="w-full flex items-center gap-3 p-3 rounded-2xl text-sm font-bold text-bright-yellow bg-bright-yellow/10 border border-bright-yellow/30"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Dashboard</span>
          </button>
        </div>
      )}
    </header>
  );
};
