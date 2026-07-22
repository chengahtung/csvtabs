import React from 'react';
import { Logo } from '@/lib/LogoComponent';
import { Shield, Lock, EyeOff, FileText, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — CSV Tabs',
  description: 'Learn how CSV Tabs keeps your data safe. 100% browser-based conversion with no files ever uploaded to any server.',
  alternates: {
    canonical: 'https://csvtabs.vercel.app/privacy',
  },
};

export default function PrivacyPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-blue-100">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 font-bold text-xl text-slate-800 hover:opacity-80 transition-opacity">
            <Logo size="md" />
            <span>CSV Tabs</span>
          </a>
          
          <a href="/" className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Tool</span>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-3xl mx-auto w-full px-4 py-12 md:py-20">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-slate-500">
            Last Updated: March 2026
          </p>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-600" />
                100% Client-Side Processing
              </h2>
              <p className="text-slate-600 leading-relaxed">
                CSV Tabs is designed around a strict <strong>zero-upload architecture</strong>. All file parsing, data conversions, and Excel file generations happen directly inside your browser. No files, spreadsheet cells, metadata, or table contents are ever sent to a server. Your data never leaves your local computer.
              </p>
            </div>
          </section>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-900">What Information We Collect</h3>
            <p className="text-slate-600 leading-relaxed">
              Because our conversion tool runs entirely client-side using JavaScript libraries (PapaParse and SheetJS), we do not collect, store, or process any of the personal or proprietary data contained within your uploaded CSV files.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We do collect minor website telemetry to help us understand usage and improve the application:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li><strong>Basic Telemetry:</strong> We use Vercel Analytics to track generic user interaction events (like page views, conversion success/errors, and the number of files combined). This telemetry does not contain personal information, IP addresses, or the names and contents of your files.</li>
              <li><strong>Local Settings:</strong> Your filename preference is kept in temporary memory while the browser tab is open and is not persisted.</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-900">Third-Party Libraries</h3>
            <p className="text-slate-600 leading-relaxed">
              Our conversion tool utilizes the following standard open-source JavaScript packages:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li><strong>PapaParse:</strong> Used for fast CSV file parsing in the browser.</li>
              <li><strong>SheetJS (XLSX):</strong> Used for formatting and building the downloadable Excel file.</li>
            </ul>
            <p className="text-slate-600 leading-relaxed">
              These libraries run completely offline in the context of your browser tab and do not contact external endpoints during execution.
            </p>

            <h3 className="text-xl font-semibold text-slate-900">Security Practices</h3>
            <p className="text-slate-600 leading-relaxed">
              Because CSV Tabs is a static client-side application served over secure HTTPS:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li>Your browser guarantees that the site assets cannot be intercepted or tampered with in transit.</li>
              <li>There is no backend database that could be compromised, meaning there is zero risk of a database data breach.</li>
              <li>You can safely use this tool to compile sensitive client reports, financial data, or proprietary lists.</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-900">Contact Us</h3>
            <p className="text-slate-600 leading-relaxed">
              If you have any questions or feedback regarding this privacy policy or the tool's execution model, feel free to contact the author via <a href="https://github.com/chengahtung" className="text-blue-600 hover:underline">GitHub</a>.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center justify-center gap-6">
          <a href="/" className="flex items-center gap-2 font-bold text-xl text-slate-800 opacity-80 hover:opacity-100 transition-opacity">
            <Logo size="md" />
            <span>CSV Tabs</span>
          </a>
          
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-slate-600">
            <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
            <a href="/#how-to" className="hover:text-blue-600 transition-colors">How to Use</a>
            <a href="/#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          </div>
          
          <div className="text-slate-500 text-sm mt-4 text-center space-y-2">
            <p>&copy; {currentYear} CSV Tabs. All rights reserved.</p>
            <p>Created by <a href="https://github.com/chengahtung" className="text-slate-700 hover:text-blue-600 transition-colors font-medium underline underline-offset-4">Cheng Zhen Tung</a>.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
