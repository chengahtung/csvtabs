'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/lib/LogoComponent';

const NAV_LINKS = [
  { href: '/#how-to', label: 'How it works' },
  { href: '/#about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/privacy', label: 'Privacy' },
];

export function openBugReport() {
  const safeUrl = window.location.origin + window.location.pathname;
  const url = `https://docs.google.com/forms/d/e/1FAIpQLScGfjYKFXuTmqNwC-lKpZX_aNRYlZ1EV8wMx1ZO3hXf_Kvutw/viewform?usp=pp_url&entry.1011504990=${encodeURIComponent(window.navigator.userAgent)}&entry.235553531=${encodeURIComponent(safeUrl)}`;
  window.open(url, '_blank', 'noopener');
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-40">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-[17px] text-stone-900">
          <Logo size="md" />
          <span>csvtabs</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-6 text-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-stone-600 hover:text-stone-900 transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={openBugReport}
            className="font-semibold text-green-700 hover:text-green-800 transition-colors duration-150 cursor-pointer"
          >
            Report a bug ↗
          </button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          type="button"
          className="md:hidden -mr-2 size-11 inline-flex items-center justify-center rounded-md text-stone-700 hover:bg-white/70 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="md:hidden absolute left-0 w-full border-y border-stone-200 bg-white px-4 py-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="flex flex-col text-base text-stone-700">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-2 py-3 border-b border-stone-100"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openBugReport();
              }}
              className="px-2 py-3 text-left font-semibold text-green-700 cursor-pointer"
            >
              Report a bug ↗
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
