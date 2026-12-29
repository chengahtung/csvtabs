'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  CloudUpload,
  X,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  Download,
} from 'lucide-react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

const CONFIG = {
  maxFiles: 10,
  maxFileSizeMB: 10,
  maxTotalSizeMB: 50,
  maxSheetNameLength: 31,
  defaultExcelFilename: 'Combined_csvTabs',
  excelForbiddenCharsRegex: /[\\\/\?\*\[\]:]/g,
};

function trackEvent(eventName: string, properties: Record<string, any> = {}) {
  console.debug('[Analytics stub]', eventName, properties);
}

type FileStatus = 'Ready' | 'Parsing Error' | 'Empty';

interface FileEntry {
  id: string;
  file: File;
  originalName: string;
  resolvedTabName: string;
  size: number;
  status: FileStatus;
  parseError?: boolean;
  data?: any[];
}

export interface SelectedFile {
  name: string;
  size: number;
}

interface CSVCombinerToolProps {
  /** Called whenever the selected files change (used by the workbook window chrome). */
  onFilesChange?: (files: SelectedFile[]) => void;
}

/** 60 B, 214 KB, 9.8 MB */
const formatBytes = (bytes: number) => {
  if (!bytes) return '0 B';
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), sizes.length - 1);
  return `${parseFloat((bytes / 1024 ** i).toFixed(i >= 2 ? 1 : 0))} ${sizes[i]}`;
};

export function CSVCombinerTool({ onFilesChange }: CSVCombinerToolProps) {
  const [files, setFiles] = useState<FileEntry[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [filename, setFilename] = useState(CONFIG.defaultExcelFilename);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'error' | 'success'>('error');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isFull = files.length >= CONFIG.maxFiles;
  const canGenerate = files.length > 0 && !!filename.trim() && !isGenerating;

  useEffect(() => {
    trackEvent('page_view');
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    onFilesChange?.(files.map((f) => ({ name: f.originalName, size: f.size })));
  }, [files, onFilesChange]);

  const showToast = (msg: string, type: 'error' | 'success' = 'error') => {
    setToastMessage(msg);
    setToastType(type);
    if (type === 'error') trackEvent('validation_error', { reason: msg });
    // Restart the timer so an older toast's timeout can't close a newer one early.
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 5000);
  };

  const resolveTabName = (originalName: string, existingNames: string[], index: number): string | null => {
    let name = originalName.replace(/\.csv$/i, '');
    name = name.replace(CONFIG.excelForbiddenCharsRegex, '');
    if (name.length > CONFIG.maxSheetNameLength) {
      name = name.substring(0, CONFIG.maxSheetNameLength);
    }
    if (name.trim() === '') {
      name = `Sheet_${index + 1}`;
    }
    const isDuplicate = existingNames.some(existing => existing.toLowerCase() === name.toLowerCase());
    if (isDuplicate) {
      return null;
    }
    return name;
  };

  const handleFiles = (newFiles: File[]) => {
    if (files.length >= CONFIG.maxFiles) {
      showToast(`You've reached the maximum of ${CONFIG.maxFiles} files. Remove a file to add more.`);
      return;
    }

    let currentTotalSize = files.reduce((sum, f) => sum + f.size, 0);
    const existingNames = files.map(f => f.resolvedTabName);
    const existingOriginalNames = files.map(f => f.originalName.toLowerCase());

    const validEntries: FileEntry[] = [];

    for (let i = 0; i < newFiles.length; i++) {
      const file = newFiles[i];

      if (files.length + validEntries.length >= CONFIG.maxFiles) {
        showToast(`You've reached the maximum of ${CONFIG.maxFiles} files. Remove a file to add more.`);
        break;
      }

      if (!file.name.toLowerCase().endsWith('.csv')) {
        showToast(`"${file.name}" is not a CSV file. Only .csv files are accepted.`);
        continue;
      }

      const fileSizeMB = file.size / (1024 * 1024);
      if (fileSizeMB > CONFIG.maxFileSizeMB) {
        showToast(`"${file.name}" exceeds the ${CONFIG.maxFileSizeMB} MB file size limit and was not added.`);
        continue;
      }

      if (currentTotalSize + file.size > CONFIG.maxTotalSizeMB * 1024 * 1024) {
        showToast(`Adding "${file.name}" would exceed the ${CONFIG.maxTotalSizeMB} MB total limit. Remove some files first.`);
        continue;
      }

      if (existingOriginalNames.includes(file.name.toLowerCase())) {
        showToast(`"${file.name}" is already in the list. Duplicate filenames are not allowed.`);
        continue;
      }

      const resolvedName = resolveTabName(file.name, existingNames, files.length + validEntries.length);
      if (!resolvedName) {
        showToast(`"${file.name}" produces a tab name that conflicts with an existing file. Please rename the file before uploading.`);
        continue;
      }

      currentTotalSize += file.size;
      existingNames.push(resolvedName);
      existingOriginalNames.push(file.name.toLowerCase());

      validEntries.push({
        id: Math.random().toString(36).substring(7),
        file,
        originalName: file.name,
        resolvedTabName: resolvedName,
        size: file.size,
        status: 'Ready'
      });
    }

    if (validEntries.length > 0) {
      setFiles(prev => [...prev, ...validEntries]);
      trackEvent('files_uploaded', { count: validEntries.length });
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isFull) setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    // Ignore leaves into child elements; only reset when the pointer exits the converter.
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (isFull) return;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const generateExcel = async () => {
    if (files.length === 0) return;

    setIsGenerating(true);

    try {
      const parsedFiles = await Promise.all(files.map(fileEntry => {
        return new Promise<FileEntry>((resolve) => {
          Papa.parse(fileEntry.file, {
            header: true,
            dynamicTyping: false,
            skipEmptyLines: true,
            encoding: 'UTF-8',
            complete: (results) => {
              if (results.data.length === 0) {
                resolve({ ...fileEntry, status: 'Empty', data: results.meta.fields ? [results.meta.fields] : [] });
              } else {
                resolve({ ...fileEntry, status: 'Ready', data: results.data });
              }
            },
            error: (error) => {
              console.error("Parse error:", error);
              resolve({ ...fileEntry, status: 'Parsing Error', parseError: true });
            }
          });
        });
      }));

      const wb = XLSX.utils.book_new();

      parsedFiles.forEach((fileEntry) => {
        let ws;
        if (fileEntry.parseError) {
          ws = XLSX.utils.aoa_to_sheet([
            ["Error: This file could not be parsed. It may be corrupted or in an unsupported format."]
          ]);
        } else if (fileEntry.status === 'Empty' && (!fileEntry.data || fileEntry.data.length === 0)) {
          ws = XLSX.utils.aoa_to_sheet([[]]);
        } else {
          ws = XLSX.utils.json_to_sheet(fileEntry.data || []);
        }
        XLSX.utils.book_append_sheet(wb, ws, fileEntry.resolvedTabName);
      });

      const finalFilename = (filename.trim() || CONFIG.defaultExcelFilename).replace(CONFIG.excelForbiddenCharsRegex, '');
      XLSX.writeFile(wb, `${finalFilename}.xlsx`);

      showToast(`${finalFilename}.xlsx downloaded`, 'success');
      trackEvent('excel_downloaded', {
        fileCount: files.length,
        totalSizeMB: files.reduce((sum, f) => sum + f.size, 0) / (1024 * 1024)
      });

      setFiles(parsedFiles.map(f => ({...f, data: undefined})));

    } catch (error) {
      console.error(error);
      showToast('Something went wrong while creating your Excel file. Please try again. If the problem persists, try with fewer files.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      {/* Toast Notification */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[min(28rem,calc(100%-2rem))]" aria-live="polite">
        {toastMessage && (
          <div
            role={toastType === 'error' ? 'alert' : 'status'}
            className={`flex items-center gap-3 px-4 py-3 border shadow-lg animate-in fade-in slide-in-from-top-4 duration-300 ${
              toastType === 'success'
                ? 'bg-green-50 text-green-900 border-green-300'
                : 'bg-red-50 text-red-900 border-red-200'
            }`}
          >
            {toastType === 'success'
              ? <CircleCheck className="size-5 text-green-700 shrink-0" aria-hidden="true" />
              : <CircleAlert className="size-5 text-red-600 shrink-0" aria-hidden="true" />}
            <p className="text-sm font-medium">{toastMessage}</p>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label="Dismiss message"
              className="ml-auto -mr-2 size-9 shrink-0 inline-flex items-center justify-center text-stone-500 hover:text-stone-800 cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* The converter, drawn as a selected cell range. The whole range accepts
          dropped files: a disabled button gets no drag events, and an unhandled
          drop would make the browser open the file and leave the page. */}
      <div
        className="relative border-2 border-green-600 bg-white"
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <span className="fill-handle" aria-hidden="true" />

        <input
          id="csv-file-input"
          type="file"
          multiple
          accept=".csv"
          className="sr-only"
          tabIndex={-1}
          ref={fileInputRef}
          onChange={onFileInputChange}
          disabled={isFull}
        />

        {/* Drop zone */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isFull}
          className={`w-full flex items-center gap-4 p-5 text-left border-b border-dashed transition-colors duration-150 ${
            isFull
              ? 'bg-stone-50 border-stone-300 cursor-not-allowed'
              : isDragging
                ? 'bg-green-100 border-green-500 cursor-copy'
                : 'bg-green-50 border-green-300 hover:bg-green-100/70 cursor-pointer'
          }`}
        >
          <span
            className={`size-11 flex-none inline-flex items-center justify-center border bg-white ${
              isFull ? 'border-stone-200 text-stone-500' : 'border-green-200 text-green-700'
            }`}
          >
            {isFull ? <CircleAlert className="size-[22px]" aria-hidden="true" /> : <CloudUpload className="size-[22px]" aria-hidden="true" />}
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-base font-semibold text-stone-900">
              {isFull
                ? 'Maximum of 10 files reached'
                : isDragging
                  ? 'Drop to add your CSV files'
                  : <>Drop CSV files here, or <span className="text-green-700 underline underline-offset-[3px]">browse</span></>}
            </span>
            <span className="block mt-0.5 text-[13px] text-stone-600">
              {isFull
                ? 'Remove a file to add more.'
                : `${files.length} / ${CONFIG.maxFiles} files · ${CONFIG.maxFileSizeMB} MB each · ${CONFIG.maxTotalSizeMB} MB total`}
            </span>
          </span>
        </button>

        {/* File table */}
        <table className="w-full table-fixed border-collapse text-sm">
          <caption className="sr-only">Selected CSV files and the sheet tab each one becomes</caption>
          <thead>
            <tr className="bg-stone-50 text-left font-mono text-xs text-stone-600">
              <th scope="col" className="w-[38%] px-3.5 py-2 font-medium border-b border-stone-200">file</th>
              <th scope="col" className="w-[68px] px-3.5 py-2 font-medium border-b border-stone-200 hidden sm:table-cell">size</th>
              <th scope="col" className="px-3.5 py-2 font-medium border-b border-stone-200">→ sheet tab</th>
              <th scope="col" className="w-11 border-b border-stone-200"><span className="sr-only">Remove</span></th>
            </tr>
          </thead>
          <tbody>
            {files.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-3.5 h-[52px] border-b border-stone-200 text-[13px] text-stone-600">
                  No files yet. Each CSV you add becomes its own sheet tab.
                </td>
              </tr>
            ) : (
              files.map((file) => (
                <tr key={file.id} className="group hover:bg-stone-50 transition-colors duration-150">
                  <td className="px-3.5 h-11 border-b border-cell-line font-medium text-stone-900">
                    <span className="block truncate" title={file.originalName}>{file.originalName}</span>
                  </td>
                  <td className="px-3.5 border-b border-cell-line font-mono text-[13px] text-stone-600 whitespace-nowrap hidden sm:table-cell">
                    {formatBytes(file.size)}
                  </td>
                  <td className="px-3.5 border-b border-cell-line font-mono text-[13px] text-green-700">
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="truncate" title={file.resolvedTabName}>{file.resolvedTabName}</span>
                      {file.status === 'Parsing Error' && (
                        <span className="shrink-0 px-1.5 py-px text-[11px] font-sans font-semibold bg-red-100 text-red-800">parse error</span>
                      )}
                      {file.status === 'Empty' && (
                        <span className="shrink-0 px-1.5 py-px text-[11px] font-sans font-semibold bg-amber-100 text-amber-900">empty</span>
                      )}
                    </span>
                  </td>
                  <td className="border-b border-cell-line">
                    <button
                      type="button"
                      onClick={() => removeFile(file.id)}
                      aria-label={`Remove ${file.originalName}`}
                      className="size-11 inline-flex items-center justify-center text-stone-500 hover:text-red-700 hover:bg-red-50 transition-colors duration-150 cursor-pointer"
                    >
                      <X className="size-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Workbook name + generate */}
        <div className="flex flex-wrap items-end gap-2.5 px-3.5 py-4">
          <div className="flex-[1_1_200px] min-w-0">
            <label htmlFor="filename" className="block mb-1.5 font-mono text-xs text-stone-600">
              workbook name
            </label>
            <div className="flex items-center h-11 border border-stone-400 bg-white focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-600/25">
              <input
                type="text"
                id="filename"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder={CONFIG.defaultExcelFilename}
                className="flex-1 min-w-0 h-full px-3 bg-transparent text-[15px] font-medium text-stone-900 outline-none"
              />
              <span className="pr-3 font-mono text-[13px] text-stone-600">.xlsx</span>
            </div>
          </div>

          <button
            type="button"
            onClick={generateExcel}
            disabled={!canGenerate}
            className={`h-11 flex-none inline-flex items-center gap-2 px-5 text-[15px] font-semibold transition-colors duration-150 ${
              canGenerate
                ? 'bg-green-700 text-white hover:bg-green-800 active:translate-y-px cursor-pointer'
                : isGenerating
                  ? 'bg-green-700 text-white opacity-80 cursor-wait'
                  : 'bg-stone-200 text-stone-500 cursor-not-allowed'
            }`}
          >
            {isGenerating ? (
              <>
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                Generating…
              </>
            ) : (
              <>
                <Download className="size-4" aria-hidden="true" />
                Generate Excel
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
