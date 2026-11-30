import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Flag } from 'lucide-react';
import { ExamAnswer, ExamQuestion } from '../types/exam';
import { isQuestionAnswered } from '../utils/grading';

interface AttemptSummaryProps {
  questions: ExamQuestion[];
  answers: Record<string, ExamAnswer>;
  flaggedIds: Set<string>;
  onJumpToQuestion: (index: number) => void;
  onReturnToAttempt: () => void;
  onSubmitAll: () => void;
}

export const AttemptSummary: React.FC<AttemptSummaryProps> = ({
  questions,
  answers,
  flaggedIds,
  onJumpToQuestion,
  onReturnToAttempt,
  onSubmitAll,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const answeredCount = questions.filter((q) =>
    isQuestionAnswered(q, answers[q.id])
  ).length;
  const unansweredCount = questions.length - answeredCount;

  return (
    <div className="bg-white border border-slate-300 rounded-md p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Summary of attempt</h2>
          <p className="mt-1 text-sm text-slate-600">
            {answeredCount} of {questions.length} questions answered
            {unansweredCount > 0 ? ` · ${unansweredCount} remaining` : ' · All questions answered'}
          </p>
        </div>

        <button
          type="button"
          onClick={onReturnToAttempt}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to attempt</span>
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-600">
              <th className="py-2.5 px-3 font-semibold">Question</th>
              <th className="py-2.5 px-3 font-semibold">Topic</th>
              <th className="py-2.5 px-3 font-semibold">Status</th>
              <th className="py-2.5 px-3 font-semibold">Flag</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {questions.map((q, idx) => {
              const answered = isQuestionAnswered(q, answers[q.id]);
              const flagged = flaggedIds.has(q.id);
              return (
                <tr key={q.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3 tabular-nums">
                    <button
                      type="button"
                      onClick={() => onJumpToQuestion(idx)}
                      className="font-semibold text-orange-600 hover:underline cursor-pointer"
                    >
                      Question {idx + 1}
                    </button>
                  </td>
                  <td className="py-2.5 px-3 text-slate-700">{q.topic}</td>
                  <td className="py-2.5 px-3">
                    {answered ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Answer saved</span>
                      </span>
                    ) : (
                      <span className="text-slate-500">Not yet answered</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3">
                    {flagged ? (
                      <span className="inline-flex items-center gap-1 text-[#8b1e2b] font-medium">
                        <Flag className="w-3.5 h-3.5" fill="currentColor" />
                        <span>Flagged</span>
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onReturnToAttempt}
          className="px-4 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
        >
          Return to attempt
        </button>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="px-5 py-2.5 rounded-md bg-[#a6093d] hover:bg-[#880631] text-white text-sm font-semibold cursor-pointer"
        >
          Submit all and finish
        </button>
      </div>

      {/* Inline Confirmation Dialog */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-submit-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-lg bg-white border border-slate-300 p-6 shadow-xl">
            <h3 id="confirm-submit-title" className="text-lg font-bold text-slate-900">
              Submit all and finish?
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Once you submit, you will no longer be able to change your answers for this attempt.
              {unansweredCount > 0 && (
                <span className="block mt-1.5 font-medium text-amber-700">
                  Note: You still have {unansweredCount} unanswered{' '}
                  {unansweredCount === 1 ? 'question' : 'questions'}.
                </span>
              )}
            </p>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  onSubmitAll();
                }}
                className="px-4 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] text-white text-sm font-semibold cursor-pointer"
              >
                Submit all and finish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
