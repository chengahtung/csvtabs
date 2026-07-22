import type { Metadata } from 'next';
import './globals.css'; // Global styles
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  metadataBase: new URL('https://csvtabs.vercel.app'),

  title: 'CSV to Excel Tabs — Convert Multiple CSV Files into One Excel Workbook',
  description:
    'Free browser tool to convert multiple CSV files into one Excel workbook (.xlsx) with each CSV as its own tab/sheet. No upload, 100% private. Up to 10 files, 50MB total.',

  keywords: [
    'csv to excel tabs',
    'multiple csv to excel',
    'convert csv to excel sheets',
    'combine csv files into excel workbook',
    'csv to xlsx multiple sheets',
    'merge csv to excel tabs'
  ],

  alternates: {
    canonical: 'https://csvtabs.vercel.app',
  },

  authors: [{ name: 'Cheng Zhen Tung', url: 'https://github.com/chengahtung' }],
  creator: 'Cheng Zhen Tung',
  category: 'technology',

  openGraph: {
    title: 'CSV Tabs — Convert Multiple CSV Files to Excel Sheets',
    description:
      'Upload multiple CSV files and instantly convert them into one Excel workbook with separate tabs. 100% free and private.',
    url: 'https://csvtabs.vercel.app',
    siteName: 'CSV Tabs',
    type: 'website',
    images: [
      {
        url: '/preview.png',
        width: 1200,
        height: 630,
        alt: 'CSV Tabs tool preview',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'CSV Tabs — Convert Multiple CSVs to Excel Sheets',
    description:
      'Combine multiple CSV files into one Excel workbook with separate tabs instantly.',
    images: ['/preview.png'],
  },

  icons: {
    icon: '/csvtabs-logo.svg',
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}