import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Navigation, Search, X, Check } from 'lucide-react';
import { POPULAR_LOCATIONS } from '../../data/mockData';

export const LocationModal: React.FC = () => {
  const { 
    isLocationModalOpen, 
    setIsLocationModalOpen, 
    currentLocation, 
    setLocation,
    useCurrentGeolocation 
  } = useApp();

  const [search, setSearch] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);

  if (!isLocationModalOpen) return null;

  const handleUseCurrentLocation = async () => {
    setIsDetecting(true);
    try {
      await useCurrentGeolocation();
    } finally {
      setIsDetecting(false);
      setIsLocationModalOpen(false);
    }
  };

  const filteredLocations = POPULAR_LOCATIONS.filter(loc => 
    loc.name.toLowerCase().includes(search.toLowerCase()) || 
    loc.area.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0A0B0E] border border-electric-blue shadow-neon-blue-lg rounded-3xl max-w-lg w-full p-6 relative overflow-hidden">
        {/* Glow corner decoration */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-electric-blue/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-bright-yellow/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-electric-blue/10 border border-electric-blue/40 text-electric-blue">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-wide">Select Delivery Location</h3>
              <p className="text-xs text-gray-400">Choose your area for fastest lightning delivery</p>
            </div>
          </div>
          <button
            onClick={() => setIsLocationModalOpen(false)}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search input */}
        <div className="mt-5 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search city, area, or street..."
            className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue focus:shadow-neon-blue-sm rounded-2xl py-3 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none transition-all"
          />
        </div>

        {/* Use Current GPS Button */}
        <div className="mt-4">
          <button
            onClick={handleUseCurrentLocation}
            disabled={isDetecting}
            className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-electric-blue/15 to-transparent border border-electric-blue/50 hover:border-electric-blue hover:shadow-neon-blue-sm transition-all group text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-electric-blue text-black">
                <Navigation className={`w-4 h-4 ${isDetecting ? 'animate-spin' : 'group-hover:scale-110'} transition-transform`} />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-electric-blue transition-colors">
                  {isDetecting ? 'Detecting GPS Coordinates...' : 'Use My Current Location'}
                </div>
                <div className="text-xs text-gray-400">High accuracy GPS detection</div>
              </div>
            </div>
            <span className="text-xs font-semibold text-bright-yellow uppercase tracking-wider bg-bright-yellow/10 px-2.5 py-1 rounded-full border border-bright-yellow/30">
              FAST GPS
            </span>
          </button>
        </div>

        {/* Popular Locations */}
        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Popular Hubs</h4>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {filteredLocations.map((loc) => {
              const isSelected = currentLocation.toLowerCase().includes(loc.name.toLowerCase());
              return (
                <button
                  key={loc.name}
                  onClick={() => setLocation(`${loc.name}, ${loc.area}`)}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all text-left ${
                    isSelected
                      ? 'bg-electric-blue/10 border-electric-blue shadow-neon-blue-sm text-white'
                      : 'bg-[#12141A]/70 border-white/10 hover:border-electric-blue/40 hover:bg-[#12141A] text-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className={`w-4 h-4 ${isSelected ? 'text-electric-blue' : 'text-gray-500'}`} />
                    <div>
                      <div className="text-sm font-semibold text-white">{loc.name}</div>
                      <div className="text-xs text-gray-400">{loc.area}</div>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-electric-blue text-black flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom write-in fallback */}
        {search && filteredLocations.length === 0 && (
          <div className="mt-4 p-4 rounded-2xl bg-[#12141A] border border-dashed border-white/20 text-center">
            <p className="text-xs text-gray-400">No preset match for "{search}"</p>
            <button
              onClick={() => setLocation(search)}
              className="mt-2 text-xs font-bold text-bright-yellow hover:underline"
            >
              Deliver to "{search}" anyway →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
