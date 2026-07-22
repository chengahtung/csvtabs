import React from 'react';
import { 
  UploadCloud, 
  Settings, 
  Download,
  ChevronDown
} from 'lucide-react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { CSVCombinerTool } from '@/app/components/CSVCombinerTool';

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

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-blue-100">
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

      <Header />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 py-10 md:py-16">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Convert Multiple CSVs to Excel Tabs
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Instantly import multiple CSV files into separate tabs (sheets) inside a single Excel workbook. 100% free and private.
          </p>
        </div>

        {/* Client-Side Tool Container */}
        <CSVCombinerTool />

        {/* How To Section */}
        <section id="how-to" className="mt-16 pt-16 border-t border-slate-200 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-10 text-center text-slate-900">How to convert CSVs to Excel Tabs</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-blue-100">
                <UploadCloud className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">1. Upload CSV files</h3>
              <p className="text-slate-600 leading-relaxed">Drag and drop your CSV files into the upload area. You can add up to 10 files at once.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-blue-100">
                <Settings className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">2. Review & Rename</h3>
              <p className="text-slate-600 leading-relaxed">The tool automatically cleans filenames for valid Excel tabs. Enter a custom name for your final workbook.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-blue-100">
                <Download className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">3. Download Excel</h3>
              <p className="text-slate-600 leading-relaxed">Click generate and your new Excel file will download instantly. All processing happens securely in your browser.</p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mt-16 pt-16 border-t border-slate-200 max-w-3xl mx-auto text-center scroll-mt-24">
          <h2 className="text-3xl font-bold mb-6 text-slate-900">About this tool</h2>
          <div className="text-slate-600 leading-relaxed space-y-4 text-left">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-6 text-left">
              <p className="font-semibold text-slate-800">
                CSV Tabs is a free, browser-based utility that converts multiple CSV files 
                into a single Excel workbook (.xlsx) where each CSV file is placed on its own 
                separate sheet tab — without merging, mixing, or uploading your records.
              </p>
            </div>
            <p>
              There are many &quot;CSV Combiner&quot; tools on the internet, but most of them work by merging your data <em>vertically</em> stacking the rows of multiple CSV files into one giant list. 
            </p>
            <p>
              <strong>CSV Tabs</strong> is different. It takes your multiple CSV files and imports each one into its own separate worksheet (tab) within a single Excel (<code>.xlsx</code>) workbook. This is perfect for organizing monthly reports, separating data by category, or keeping distinct datasets together in one file without mixing the rows.
            </p>
            <h3 className="text-xl font-semibold text-slate-900 mt-8 mb-3">100% Private & Secure</h3>
            <p>
              Your data is never uploaded to a server. All processing—parsing the CSVs and generating the Excel file happens entirely within your web browser using JavaScript. This means it&apos;s incredibly fast and completely safe for sensitive, confidential, or proprietary data.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="mt-16 pt-16 border-t border-slate-200 max-w-3xl mx-auto scroll-mt-24">
          <h2 className="text-3xl font-bold mb-8 text-slate-900 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group bg-white border border-slate-200 rounded-xl p-5 cursor-pointer select-none">
                <summary className="font-semibold text-slate-900 flex justify-between items-center list-none outline-none">
                  <span>{item.q}</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform shrink-0 ml-4" />
                </summary>
                <div className="mt-3 text-slate-600 leading-relaxed text-sm">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
