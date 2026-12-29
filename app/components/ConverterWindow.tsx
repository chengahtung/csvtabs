'use client';

import React, { useState } from 'react';
import { CSVCombinerTool, type SelectedFile } from '@/app/components/CSVCombinerTool';

const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const SELECTED_COLUMNS = new Set(['E', 'F', 'G']);
// Enough rows to fill the tallest (stacked, mobile) layout; extras are clipped.
const ROW_COUNT = 60;

const SHEET_TABS = [
  { href: '#top', label: 'Convert', current: true },
  { href: '#how-to', label: 'How it works' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * The hero "workbook window": formula bar, column letters, row numbers,
 * the hero copy (children) and the converter as a selected cell range.
 */
export function ConverterWindow({ children }: { children: React.ReactNode }) {
  const [files, setFiles] = useState<SelectedFile[]>([]);

  const totalSize = files.reduce((sum, f) => sum + f.size, 0);
  const formulaArgs = files.length > 0
    ? files.map((f) => `"${f.name}"`)
    : ['"jan.csv"', '"feb.csv"', '"mar.csv"'];

  return (
    <div className="bg-white border border-green-300 rounded-[10px] overflow-hidden">
      {/* Formula bar */}
      <div className="flex items-stretch h-10 border-b border-stone-200 font-mono text-[13px]">
        <span className="w-[72px] flex-none flex items-center justify-center border-r border-stone-200 text-stone-600">B2</span>
        <span className="w-11 flex-none flex items-center justify-center border-r border-stone-200 text-stone-600 italic">fx</span>
        <p className="flex-1 min-w-0 flex items-center px-3.5 text-stone-900 whitespace-nowrap overflow-hidden text-ellipsis">
          <span className="truncate">
            =WORKBOOK(
            {formulaArgs.map((arg, i) => (
              <React.Fragment key={arg + i}>
                {i > 0 && ', '}
                <span className="text-green-700">{arg}</span>
              </React.Fragment>
            ))}
            )
          </span>
        </p>
      </div>

      {/* Column letters */}
      <div aria-hidden="true" className="flex h-[26px] bg-stone-100 border-b border-stone-200 font-mono text-xs text-stone-600">
        <span className="hidden sm:block w-11 flex-none border-r border-stone-200" />
        {COLUMNS.map((col, i) => (
          <span
            key={col}
            className={`flex-1 flex items-center justify-center ${i < COLUMNS.length - 1 ? 'border-r border-stone-200' : ''} ${
              SELECTED_COLUMNS.has(col) ? 'lg:bg-green-100 lg:text-green-900 lg:font-semibold' : ''
            }`}
          >
            {col}
          </span>
        ))}
      </div>

      <div className="flex">
        {/* Row numbers */}
        <div
          aria-hidden="true"
          className="hidden sm:block relative w-11 flex-none overflow-hidden bg-stone-100 border-r border-stone-200 font-mono text-xs text-stone-600 bg-row-lines"
        >
          <div className="absolute inset-x-0 top-0">
            {Array.from({ length: ROW_COUNT }, (_, i) => (
              <div key={i} className="h-9 flex items-center justify-center">{i + 1}</div>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-wrap gap-10 p-5 sm:px-10 sm:pt-9 sm:pb-10 bg-cell-grid">
          <div className="flex-[1.2_1_380px] min-w-0 pt-2">{children}</div>
          <div className="flex-[1_1_400px] min-w-0">
            <CSVCombinerTool onFilesChange={setFiles} />
          </div>
        </div>
      </div>

      {/* Sheet tabs */}
      <nav aria-label="Sections" className="flex items-end bg-stone-100 border-t border-stone-300 pl-0 sm:pl-11 text-[13px] overflow-x-auto">
        {SHEET_TABS.map((tab) =>
          tab.current ? (
            <a
              key={tab.label}
              href={tab.href}
              aria-current="page"
              className="-mt-px px-[18px] py-2 bg-white text-green-700 font-semibold border-r border-stone-300 border-b-[3px] border-b-green-600 whitespace-nowrap"
            >
              {tab.label}
            </a>
          ) : (
            <a
              key={tab.label}
              href={tab.href}
              className="px-[18px] pt-2 pb-[11px] text-stone-700 border-r border-stone-200 hover:bg-white/60 whitespace-nowrap"
            >
              {tab.label}
            </a>
          )
        )}
      </nav>

      {/* Status bar */}
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 px-3.5 py-1.5 bg-green-700 text-white font-mono text-xs" aria-live="polite">
        <span>Ready</span>
        <span>
          {files.length === 0
            ? 'No files yet · processed on this device'
            : `${files.length} file${files.length === 1 ? '' : 's'} · ${formatSize(totalSize)} · processed on this device`}
        </span>
      </div>
    </div>
  );
}
