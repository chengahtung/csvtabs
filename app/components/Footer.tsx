'use client';

import Link from 'next/link';
import React from 'react';
import { Logo } from '@/lib/LogoComponent';
import { openBugReport } from '@/app/components/Header';

const linkClass = 'text-stone-600 hover:text-stone-900 transition-colors duration-150';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-28 border-t border-stone-200 bg-stone-50">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 pt-12 pb-8 flex flex-wrap justify-between gap-8">
        <div className="max-w-[360px]">
          <Link href="/" className="inline-flex items-center gap-2.5 font-bold text-lg text-stone-900">
            <Logo size="md" />
            <span>CSV Tabs</span>
          </Link>
          <p className="mt-3.5 text-[15px] leading-relaxed text-stone-600">
            Turn many CSV files into one Excel workbook, one tab per file. Free, and it all runs in your browser.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-14 gap-y-3 text-[15px]">
          <Link href="/" className={linkClass}>Home</Link>
          <Link href="/#how-to" className={linkClass}>How it works</Link>
          <Link href="/#about" className={linkClass}>About</Link>
          <Link href="/#faq" className={linkClass}>FAQ</Link>
          <Link href="/privacy" className={linkClass}>Privacy policy</Link>
          <button type="button" onClick={openBugReport} className={`${linkClass} text-left cursor-pointer`}>
            Report a bug
          </button>
        </nav>
      </div>

      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 pt-5 pb-8">
        <div className="border-t border-stone-200 pt-5 flex flex-wrap justify-between gap-2 text-sm text-stone-600">
          <p>&copy; {currentYear} CSV Tabs. All rights reserved.</p>
          <p>
            Created by{' '}
            <a
              href="https://github.com/chengahtung"
              className="font-semibold text-stone-700 underline underline-offset-4 hover:text-green-700"
            >
              Cheng Zhen Tung
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
