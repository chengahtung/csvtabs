import React from 'react';
import { CloudUpload, PencilLine, Download, ChevronDown } from 'lucide-react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { ConverterWindow } from '@/app/components/ConverterWindow';

const FAQ_ITEMS = [
  {
    q: "How do I convert multiple CSV files into one Excel workbook with separate sheets?",
    a: "Use CSV Tabs: drag and drop your CSV files into the upload zone, and our tool automatically generates a single Excel (.xlsx) workbook where each of your CSV files is mapped to its own separate tab (sheet). The conversion process happens entirely inside your browser, so your file data remains local and secure."
  },
  {
    q: "Is CSV Tabs free to use?",
    a: "Yes, CSV Tabs is 100% free with no sign-ups, subscriptions, or usage limits. It runs locally in your web browser."
  },
  {
    q: "Is my data secure when using CSV Tabs?",
    a: "Absolutely. All processing (parsing the CSVs and packaging the Excel sheet) is done inside your browser memory using local JavaScript. Your files are never uploaded to any server. It is safe to use with private, financial, or sensitive business records."
  },
  {
    q: "What is the difference between merging CSVs and using CSV Tabs?",
    a: "Most online tools merge CSVs by vertically stacking their rows into one long worksheet. CSV Tabs does not merge rows; instead, it creates a separate Excel tab/sheet for each CSV file. This keeps your datasets completely organized and distinct inside a single workbook."
  },
  {
    q: "What are the file size and count constraints?",
    a: "You can convert up to 10 CSV files at the same time. The limits are 10MB per file and a total combined size of 50MB per session."
  },
  {
    q: "Is the output file compatible with Microsoft Excel and Google Sheets?",
    a: "Yes. The generated file is a standard Microsoft Excel Workbook (.xlsx), fully compatible with Microsoft Excel, Google Sheets, LibreOffice Calc, Apple Numbers, and other spreadsheet programs."
  }
];

export default function Home() {
  // Structured Data / JSON-LD definitions
  const softwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "CSV Tabs",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "Web Browser",
    "url": "https://csvtabs.vercel.app",
    "description": "Free browser-based utility tool to convert multiple CSV files into a single Excel workbook (.xlsx) with each CSV as a separate tab/sheet. No data uploads, 100% client-side security.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "Convert multiple CSV files to Excel",
      "Each CSV becomes a separate Excel sheet tab",
      "Up to 10 CSV files per conversion",
      "Up to 50MB total file size limit",
      "100% client-side processing — no data uploads",
      "Auto-sanitizes Excel sheet names for Excel compatibility",
      "Free to use with no sign-up required"
    ],
    "creator": {
      "@type": "Person",
      "name": "Cheng Zhen Tung",
      "url": "https://github.com/chengahtung"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  };

  const webApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "CSV Tabs",
    "url": "https://csvtabs.vercel.app",
    "applicationCategory": "Utility",
    "browserRequirements": "Requires JavaScript",
    "isAccessibleForFree": true,
    "description": "Convert multiple CSV files into one Excel workbook with separate tabs/sheets. Free, private, browser-based."
  };

  const steps = [
    {
      icon: CloudUpload,
      cell: 'A1 · upload',
      title: 'Add your CSV files',
      body: 'Drag and drop, or click to browse. Up to 10 files at once.',
    },
    {
      icon: PencilLine,
      cell: 'B1 · check',
      title: 'Check the tab names',
      body: 'Each file name becomes a clean, Excel-safe tab name. Then name your workbook.',
    },
    {
      icon: Download,
      cell: 'C1 · download',
      title: 'Download the workbook',
      body: 'Click Generate and get one .xlsx file, built right in your browser.',
    },
  ];

  const sectionLabel = 'font-mono text-[13px] text-green-700';
  const sectionTitle = 'mt-2.5 text-4xl md:text-[44px] leading-[1.1] font-semibold tracking-[-0.03em] text-stone-900';

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900">
      {/* Inject JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
      />

      {/* Hero: the whole thing is a workbook on a spreadsheet grid */}
      <div className="bg-sheet-grid border-b border-green-200">
        <Header />

        <main id="top" className="max-w-[1232px] mx-auto w-full px-4 sm:px-6 pt-2 pb-16 scroll-mt-4">
          <ConverterWindow>
            <p className="inline-block bg-white py-0.5 font-mono text-[13px] text-stone-600">
              Many CSVs in. One workbook out.
            </p>
            <h1 className="mt-5 text-[40px] sm:text-5xl xl:text-[56px] leading-[1.04] font-semibold tracking-[-0.035em] text-stone-900">
              Convert multiple<br />
              CSV files to<br />
              <span className="text-green-700">Excel tabs</span>
            </h1>
            <p className="mt-6 max-w-[470px] bg-white text-lg leading-relaxed text-stone-700">
              <strong className="font-semibold text-stone-900">CSV Tabs</strong> is a free online tool that combines multiple CSV files into one Excel workbook (.xlsx), with each CSV on its own sheet tab. Files are converted in your browser and never uploaded.
            </p>
            <dl className="mt-9 grid grid-cols-3 max-w-[440px] border border-stone-300 bg-white font-mono">
              <div className="px-3 py-2.5 border-r border-stone-200">
                <dt className="text-xs text-stone-600">uploads</dt>
                <dd className="mt-1 text-lg sm:text-xl xl:text-[22px] font-semibold text-stone-900 whitespace-nowrap">0</dd>
              </div>
              <div className="px-3 py-2.5 border-r border-stone-200">
                <dt className="text-xs text-stone-600">price</dt>
                <dd className="mt-1 text-lg sm:text-xl xl:text-[22px] font-semibold text-stone-900 whitespace-nowrap">free</dd>
              </div>
              <div className="px-3 py-2.5">
                <dt className="text-xs text-stone-600">limit</dt>
                <dd className="mt-1 text-lg sm:text-xl xl:text-[22px] font-semibold text-stone-900 whitespace-nowrap">10 files</dd>
              </div>
            </dl>
          </ConverterWindow>
        </main>
      </div>

      {/* How it works */}
      <section id="how-to" className="max-w-[1232px] mx-auto w-full px-4 sm:px-6 pt-24 scroll-mt-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={sectionLabel}>Sheet 2 · How it works</p>
            <h2 className={sectionTitle}>How to convert CSVs to Excel tabs</h2>
          </div>
          <p className="font-mono text-[13px] text-stone-600">=STEPS(upload, check, download)</p>
        </div>

        <div className="mt-8 border border-green-300 rounded-[10px] overflow-hidden bg-white">
          <div aria-hidden="true" className="hidden md:flex h-[26px] bg-stone-100 border-b border-stone-200 font-mono text-xs text-stone-600">
            <span className="w-11 flex-none border-r border-stone-200" />
            <span className="flex-1 flex items-center justify-center border-r border-stone-200">A</span>
            <span className="flex-1 flex items-center justify-center border-r border-stone-200">B</span>
            <span className="flex-1 flex items-center justify-center">C</span>
          </div>
          <div className="flex">
            <div aria-hidden="true" className="hidden md:flex w-11 flex-none justify-center pt-3.5 bg-stone-100 border-r border-stone-200 font-mono text-xs text-stone-600">1</div>
            <ol className="flex-1 min-w-0 grid md:grid-cols-3">
              {steps.map(({ icon: Icon, cell, title, body }, i) => {
                const isLast = i === steps.length - 1;
                return (
                  <li
                    key={title}
                    className={`relative p-7 border-b md:border-b-0 border-stone-200 ${
                      isLast
                        ? 'bg-green-50 outline-2 -outline-offset-2 outline-green-600 border-b-0'
                        : 'md:border-r'
                    }`}
                  >
                    {isLast && <span className="fill-handle !right-0 !bottom-0" aria-hidden="true" />}
                    <div className="flex items-center gap-3">
                      <span
                        className={`size-11 flex-none inline-flex items-center justify-center ${
                          isLast ? 'bg-green-600 text-white' : 'bg-green-50 border border-green-200 text-green-700'
                        }`}
                      >
                        <Icon className="size-[22px]" aria-hidden="true" />
                      </span>
                      <span className={`font-mono text-[13px] ${isLast ? 'text-green-900' : 'text-stone-600'}`}>{cell}</span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold">
                      <span className="sr-only">Step {i + 1}: </span>
                      {title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-stone-700">{body}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-[1232px] mx-auto w-full px-4 sm:px-6 pt-28 scroll-mt-6 flex flex-wrap items-start gap-14">
        <div className="flex-[1_1_440px] min-w-0">
          <p className={sectionLabel}>Sheet 3 · About</p>
          <h2 className={sectionTitle}>Tabs, not one giant list</h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-700">
            CSV Tabs is a free, browser-based utility that converts multiple CSV files into a single Excel workbook (.xlsx), where each CSV file is placed on its own separate sheet tab. Nothing is merged, mixed or uploaded.
          </p>
          <p className="mt-4 leading-[1.7] text-stone-600">
            Most &quot;CSV combiner&quot; tools merge your data vertically, stacking every file&apos;s rows into one long list. CSV Tabs imports each file into its own worksheet instead, which is ideal for monthly reports, data split by category, or distinct datasets you want together in one file.
          </p>
          <div id="privacy-note" className="relative mt-7 border border-green-300 bg-white px-5 py-4">
            <span aria-hidden="true" className="absolute -top-px -right-px size-0 border-t-[14px] border-l-[14px] border-t-green-600 border-l-transparent" />
            <p className="font-mono text-xs text-stone-600">Note · on cell A1</p>
            <h3 className="mt-2 text-lg font-semibold text-green-900">100% private and secure</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-stone-700">
              Your data is never uploaded to a server. Parsing the CSVs and generating the Excel file happen entirely in your browser, so it is fast and safe for sensitive or confidential data. <a href="/privacy" className="font-semibold text-green-700 underline underline-offset-2 hover:text-green-800">Read the privacy policy</a>
            </p>
          </div>
        </div>

        <div className="flex-[1_1_480px] min-w-0 grid sm:grid-cols-2 gap-5">
          <MiniWorkbook
            title="merged.xlsx"
            badge="✕ typical merge"
            caption="Every file's rows stacked in one sheet. Hard to tell them apart."
            rows={[
              ['01-03', '420', 'bg-sky-100'],
              ['01-04', '385', 'bg-sky-100'],
              ['02-01', '512', 'bg-amber-100'],
              ['02-02', '298', 'bg-amber-100'],
              ['03-02', '610', 'bg-violet-100'],
              ['03-05', '447', 'bg-violet-100'],
            ]}
            tabs={['Sheet1']}
          />
          <MiniWorkbook
            highlight
            title="Q1_sales.xlsx"
            badge="✓ csv tabs"
            caption="One sheet per file, all in one workbook. Clean and separate."
            rows={[
              ['01-03', '420'],
              ['01-04', '385'],
              ['01-07', '502'],
              ['01-09', '331'],
              ['', ''],
              ['', ''],
            ]}
            tabs={['jan', 'feb', 'mar']}
          />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-[1232px] mx-auto w-full px-4 sm:px-6 pt-28 scroll-mt-6 flex flex-wrap items-start gap-14">
        <div className="flex-[1_1_300px] min-w-0 max-w-[380px]">
          <p className={sectionLabel}>Sheet 4 · FAQ</p>
          <h2 className={sectionTitle}>Frequently asked questions</h2>
          <p className="mt-4 leading-relaxed text-stone-600">
            Everything you need to know about converting CSV files into Excel sheets.
          </p>
        </div>

        <div className="flex-[2_1_560px] min-w-0 border border-green-300 rounded-[10px] overflow-hidden bg-white">
          <div aria-hidden="true" className="flex h-[26px] bg-stone-100 border-b border-stone-200 font-mono text-xs text-stone-600">
            <span className="w-11 flex-none border-r border-stone-200" />
            <span className="flex-1 flex items-center pl-4">question</span>
          </div>
          {FAQ_ITEMS.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className={`group ${i < FAQ_ITEMS.length - 1 ? 'border-b border-stone-200' : ''}`}
            >
              <summary className="flex items-stretch hover:bg-stone-50 transition-colors duration-150">
                <span aria-hidden="true" className="w-11 flex-none flex items-center justify-center bg-stone-100 group-open:bg-green-100 border-r border-stone-200 font-mono text-xs text-stone-600 group-open:text-green-900">
                  {i + 1}
                </span>
                <span className="flex-1 flex items-center justify-between gap-4 px-4 py-[18px] text-[17px] font-semibold text-stone-900">
                  {item.q}
                  <span className="size-8 flex-none inline-flex items-center justify-center bg-stone-100 text-stone-600 group-open:rotate-180 group-open:bg-green-100 group-open:text-green-700 transition-transform duration-200">
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </summary>
              <p className="pl-[60px] pr-4 pb-5 leading-[1.7] text-stone-700">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function MiniWorkbook({
  title,
  badge,
  caption,
  rows,
  tabs,
  highlight = false,
}: {
  title: string;
  badge: string;
  caption: string;
  rows: string[][];
  tabs: string[];
  highlight?: boolean;
}) {
  return (
    <figure className={`overflow-hidden rounded-[10px] bg-white ${highlight ? 'border-2 border-green-600' : 'border border-stone-300'}`}>
      <figcaption
        className={`flex justify-between gap-3 px-3.5 py-2.5 font-mono text-[13px] border-b ${
          highlight ? 'bg-green-50 text-green-900 border-green-200' : 'bg-stone-50 text-stone-600 border-stone-200'
        }`}
      >
        <span>{title}</span>
        <span>{badge}</span>
      </figcaption>
      <div aria-hidden="true" className="font-mono text-xs text-stone-700">
        <div className="flex bg-stone-100 text-stone-600 border-b border-cell-line">
          <span className="w-7 py-1 border-r border-stone-200" />
          <span className="flex-1 px-2 py-1">date</span>
          <span className="flex-1 px-2 py-1">total</span>
        </div>
        {rows.map(([date, total, rowTint], i) => (
          <div key={i} className="flex border-b border-cell-line">
            <span className={`w-7 py-1 text-center border-r border-stone-200 ${rowTint ?? 'bg-stone-100'}`}>{i + 2}</span>
            <span className="flex-1 px-2 py-1">{date}&nbsp;</span>
            <span className="flex-1 px-2 py-1">{total}</span>
          </div>
        ))}
        <div className="flex bg-stone-100 px-2 border-t border-stone-200">
          {tabs.map((tab, i) => (
            <span
              key={tab}
              className={
                i === 0
                  ? `px-2.5 py-1 bg-white border border-t-0 border-stone-200 ${highlight ? 'text-green-700 font-semibold border-b-2 border-b-green-600' : ''}`
                  : 'px-2.5 py-1'
              }
            >
              {tab}
            </span>
          ))}
        </div>
      </div>
      <p className="px-3.5 py-3 text-sm leading-normal text-stone-700 border-t border-stone-200">{caption}</p>
    </figure>
  );
}
