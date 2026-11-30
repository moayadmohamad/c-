import React, { useState } from 'react';
import { Download, FileUp, X } from 'lucide-react';
import { DEFAULT_QUESTIONS } from '../data/questions';
import { ExamQuestion } from '../types/exam';
import { validateImportedQuestions } from '../utils/grading';

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportQuestions: (questions: ExamQuestion[]) => void;
  onRestoreDefault: () => void;
}

export const ImportModal: React.FC<ImportModalProps> = ({
  isOpen,
  onClose,
  onImportQuestions,
  onRestoreDefault,
}) => {
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const validated = validateImportedQuestions(parsed);
      onImportQuestions(validated);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not parse JSON file. Please check the structure against the template.'
      );
    }
  };

  const handleDownloadTemplate = () => {
    const sample = DEFAULT_QUESTIONS.slice(0, 4);
    const blob = new Blob([JSON.stringify(sample, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cpp-exam-questions-template.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <div className="w-full max-w-lg rounded-lg bg-white border border-slate-300 p-6 shadow-xl">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200">
          <h3 id="import-modal-title" className="text-lg font-bold text-slate-900">
            Import Question Bank
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          Load a custom <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">.json</code> question file using the four supported exam formats (drag-drop, short-answer, multiple-choice, code-write).
        </p>

        <div className="mt-4">
          <label className="flex flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100/80 p-6 cursor-pointer transition-colors">
            <FileUp className="w-6 h-6 text-slate-600" />
            <span className="text-sm font-medium text-slate-800">
              Choose a JSON file to upload
            </span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
        </div>

        {error && (
          <div className="mt-3 rounded-md border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
            {error}
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleDownloadTemplate}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:underline cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download template JSON</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onRestoreDefault();
              onClose();
            }}
            className="px-3.5 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
          >
            Restore default 20 questions
          </button>
        </div>
      </div>
    </div>
  );
};
