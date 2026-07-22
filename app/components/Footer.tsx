'use client';

import React from 'react';
import { Logo } from '@/lib/LogoComponent';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBugReport = () => {
    const safeUrl = window.location.origin + window.location.pathname;
    const url = `https://docs.google.com/forms/d/e/1FAIpQLScGfjYKFXuTmqNwC-lKpZX_aNRYlZ1EV8wMx1ZO3hXf_Kvutw/viewform?usp=pp_url&entry.1011504990=${encodeURIComponent(window.navigator.userAgent)}&entry.235553531=${encodeURIComponent(safeUrl)}`;
    window.open(url, '_blank');
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 mt-16">
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center justify-center gap-6">
        <a href="/" className="flex items-center gap-2 font-bold text-xl text-slate-800 opacity-80 hover:opacity-100 transition-opacity">
          <Logo size="md" />
          <span>CSV Tabs</span>
        </a>
        
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-slate-600">
          <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
          <a href="#how-to" className="hover:text-blue-600 transition-colors">How to Use</a>
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          <a href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <button onClick={handleBugReport} className="hover:text-blue-600 transition-colors cursor-pointer">Report a bug</button>
        </div>
        
        <div className="text-slate-500 text-sm mt-4 text-center space-y-2">
          <p>&copy; {currentYear} CSV Tabs. All rights reserved.</p>
          <p>Created by <a href="https://github.com/chengahtung" className="text-slate-700 hover:text-blue-600 transition-colors font-medium underline underline-offset-4">Cheng Zhen Tung</a>.</p>
        </div>
      </div>
    </footer>
  );
}
