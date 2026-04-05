import React from 'react';
import { auth } from '../lib/firebase';
import { UserProfile } from '../types';
import { LogOut, ShieldCheck, User as UserIcon, Heart, HandHelping, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
  user: UserProfile | null;
  onSignOut: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Layout({ children, user, onSignOut, activeTab, setActiveTab }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col relative overflow-hidden">
      {/* Financial/Aid Pattern Background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <svg width="100%" height="100%" className="text-[#002147]">
          <pattern id="rupee-pattern" width="100" height="100" patternUnits="userSpaceOnUse">
            <text x="10" y="30" className="text-2xl font-bold">₹</text>
            <circle cx="50" cy="70" r="2" fill="currentColor" />
            <path d="M 80 20 L 90 30 L 80 40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#rupee-pattern)" />
        </svg>
      </div>

      {/* Header */}
      <header className="bg-[#002147] text-white shadow-lg sticky top-0 z-50 border-b-4 border-[#FF9933]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1.5 rounded-full">
              <ShieldCheck className="w-8 h-8 text-[#002147]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">TrustAid+</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-300 font-semibold">Verified Aid & Funding Network</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'text-[#FF9933]' : 'hover:text-[#FF9933]'}`}
            >
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('requests')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeTab === 'requests' ? 'text-[#FF9933]' : 'hover:text-[#FF9933]'}`}
            >
              <Heart className="w-4 h-4" /> Aid Requests
            </button>
            {user?.role === 'volunteer' && (
              <button 
                onClick={() => setActiveTab('volunteer')}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeTab === 'volunteer' ? 'text-[#FF9933]' : 'hover:text-[#FF9933]'}`}
              >
                <HandHelping className="w-4 h-4" /> Volunteer
              </button>
            )}
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold">{user.displayName}</p>
                  <p className="text-[10px] uppercase text-slate-300">{user.role}</p>
                </div>
                <button
                  onClick={onSignOut}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <UserIcon className="w-5 h-5" />
                <span className="text-sm font-medium">Guest</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-8 mb-8">
            <div className="flex flex-col items-center">
              <span className="text-white font-bold text-2xl">100%</span>
              <span className="text-xs uppercase tracking-widest">Transparency</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-white font-bold text-2xl">AI</span>
              <span className="text-xs uppercase tracking-widest">Verified</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-white font-bold text-2xl">Real-time</span>
              <span className="text-xs uppercase tracking-widest">Tracking</span>
            </div>
          </div>
          <p className="text-sm">© 2026 TrustAid+ | Government of India Initiative (Simulated)</p>
          <p className="text-[10px] mt-2 opacity-50">Empowering citizens through verified aid and transparent funding.</p>
        </div>
      </footer>
    </div>
  );
}
