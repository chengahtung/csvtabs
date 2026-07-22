'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/lib/LogoComponent';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBugReport = () => {
    const safeUrl = window.location.origin + window.location.pathname;
    const url = `https://docs.google.com/forms/d/e/1FAIpQLScGfjYKFXuTmqNwC-lKpZX_aNRYlZ1EV8wMx1ZO3hXf_Kvutw/viewform?usp=pp_url&entry.1011504990=${encodeURIComponent(window.navigator.userAgent)}&entry.235553531=${encodeURIComponent(safeUrl)}`;
    window.open(url, '_blank');
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 font-bold text-xl text-slate-800 hover:opacity-80 transition-opacity">
          <Logo size="md" />
          <span>CSV Tabs</span>
        </a>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#how-to" className="hover:text-blue-600 transition-colors">How to</a>
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          <button onClick={handleBugReport} className="hover:text-blue-600 transition-colors cursor-pointer">Report a bug</button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 flex flex-col gap-4 text-sm font-medium text-slate-600 shadow-lg absolute w-full left-0 z-50">
          <a href="#how-to" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">How to</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">About</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600">FAQ</a>
          <button onClick={() => {
            setMobileMenuOpen(false);
            handleBugReport();
          }} className="hover:text-blue-600 text-left cursor-pointer">Report a bug</button>
        </div>
      )}
    </header>
  );
}
