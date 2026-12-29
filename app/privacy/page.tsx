import Link from 'next/link';
import React from 'react';
import { ShieldCheck, Lock, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — CSV Tabs',
  description: 'Learn how CSV Tabs keeps your data safe. 100% browser-based conversion with no files ever uploaded to any server.',
  alternates: {
    canonical: 'https://csvtabs.vercel.app/privacy',
  },
};

const h2 = 'text-xl font-semibold text-stone-900';
const body = 'text-stone-700 leading-[1.7]';
const list = 'list-disc pl-6 space-y-2 text-stone-700 leading-[1.7] marker:text-green-600';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900">
      <div className="bg-sheet-grid border-b border-green-200">
        <Header />
        <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14">
          <Link
            href="/"
            className="flex w-fit items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 bg-white px-2 py-1 -ml-2"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to the converter
          </Link>
          <p className="mt-8 w-fit bg-white py-0.5 font-mono text-[13px] text-green-700">Sheet 5 · Privacy</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-stone-900">
            Privacy Policy
          </h1>
          <p className="mt-3 inline-block bg-white py-0.5 font-mono text-[13px] text-stone-600">Last updated: March 2026</p>
        </div>
      </div>

      <main className="flex-grow max-w-3xl mx-auto w-full px-4 sm:px-6 pt-12">
        <section className="relative border-2 border-green-600 bg-green-50 p-6 md:p-8">
          <span className="fill-handle" aria-hidden="true" />
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-green-900">
            <Lock className="size-5 text-green-700" aria-hidden="true" />
            100% client-side processing
          </h2>
          <p className="mt-3 text-stone-700 leading-[1.7]">
            CSV Tabs is designed around a strict <strong className="font-semibold text-stone-900">zero-upload architecture</strong>. All file parsing, data conversions, and Excel file generations happen directly inside your browser. No files, spreadsheet cells, metadata, or table contents are ever sent to a server. Your data never leaves your local computer.
          </p>
        </section>

        <div className="mt-12 space-y-10">
          <section className="space-y-4">
            <h2 className={h2}>What information we collect</h2>
            <p className={body}>
              Because our conversion tool runs entirely client-side using JavaScript libraries (PapaParse and SheetJS), we do not collect, store, or process any of the personal or proprietary data contained within your uploaded CSV files.
            </p>
            <p className={body}>
              We do collect minor website telemetry to help us understand usage and improve the application:
            </p>
            <ul className={list}>
              <li><strong className="font-semibold text-stone-900">Basic telemetry:</strong> We use Vercel Analytics to track generic user interaction events (like page views, conversion success/errors, and the number of files combined). This telemetry does not contain personal information, IP addresses, or the names and contents of your files.</li>
              <li><strong className="font-semibold text-stone-900">Local settings:</strong> Your filename preference is kept in temporary memory while the browser tab is open and is not persisted.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>Third-party libraries</h2>
            <p className={body}>Our conversion tool utilizes the following standard open-source JavaScript packages:</p>
            <ul className={list}>
              <li><strong className="font-semibold text-stone-900">PapaParse:</strong> Used for fast CSV file parsing in the browser.</li>
              <li><strong className="font-semibold text-stone-900">SheetJS (XLSX):</strong> Used for formatting and building the downloadable Excel file.</li>
            </ul>
            <p className={body}>
              These libraries run completely offline in the context of your browser tab and do not contact external endpoints during execution.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={h2}>Security practices</h2>
            <p className={body}>Because CSV Tabs is a static client-side application served over secure HTTPS:</p>
            <ul className={list}>
              <li>Your browser guarantees that the site assets cannot be intercepted or tampered with in transit.</li>
              <li>There is no backend database that could be compromised, meaning there is zero risk of a database data breach.</li>
              <li>You can safely use this tool to compile sensitive client reports, financial data, or proprietary lists.</li>
            </ul>
          </section>

          <section className="relative border border-green-300 bg-white px-5 py-4">
            <span aria-hidden="true" className="absolute -top-px -right-px size-0 border-t-[14px] border-l-[14px] border-t-green-600 border-l-transparent" />
            <h2 className="flex items-center gap-2 text-lg font-semibold text-stone-900">
              <ShieldCheck className="size-5 text-green-700" aria-hidden="true" />
              Contact us
            </h2>
            <p className={`mt-2 ${body}`}>
              If you have any questions or feedback regarding this privacy policy or the tool&apos;s execution model, feel free to contact the author via{' '}
              <a href="https://github.com/chengahtung" className="font-semibold text-green-700 underline underline-offset-2 hover:text-green-800">GitHub</a>.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
