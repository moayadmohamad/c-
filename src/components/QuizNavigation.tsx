import React from 'react';
import { RotateCcw, Upload } from 'lucide-react';
import { ExamAnswer, ExamQuestion, QuestionGradeResult } from '../types/exam';
import { isQuestionAnswered } from '../utils/grading';

interface QuizNavigationProps {
  questions: ExamQuestion[];
  currentIndex: number;
  answers: Record<string, ExamAnswer>;
  flaggedIds: Set<string>;
  checkedIds: Set<string>;
  results: Record<string, QuestionGradeResult>;
  onSelectQuestion: (index: number) => void;
  onFinishAttempt: () => void;
  onOpenImport: () => void;
  onResetExam: () => void;
}

export const QuizNavigation: React.FC<QuizNavigationProps> = ({
  questions,
  currentIndex,
  answers,
  flaggedIds,
  checkedIds,
  results,
  onSelectQuestion,
  onFinishAttempt,
  onOpenImport,
  onResetExam,
}) => {
  const answeredCount = questions.filter((q) =>
    isQuestionAnswered(q, answers[q.id])
  ).length;
  const correctCount = questions.filter(
    (q) => checkedIds.has(q.id) && results[q.id]?.isCorrect
  ).length;

  return (
    <aside
      aria-label="Quiz navigation"
      className="bg-white border border-slate-300 rounded-md p-4 lg:sticky lg:top-6"
    >
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-slate-200">
        <h2 className="text-[16px] font-semibold text-slate-900">
          Quiz navigation
        </h2>
        <span className="text-xs text-slate-500 tabular-nums">
          {answeredCount}/{questions.length}
          {checkedIds.size > 0 ? ` · ${correctCount} correct` : ''}
        </span>
      </div>

      {/* Question Number Grid (scrollable for 70 questions) */}
      <div className="grid grid-cols-5 gap-1.5 py-3.5 max-h-[340px] overflow-y-auto pr-1">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = isQuestionAnswered(q, answers[q.id]);
          const isChecked = checkedIds.has(q.id);
          const isCorrect = isChecked && results[q.id]?.isCorrect;
          const isFlagged = flaggedIds.has(q.id);

          let bottomBarClass = 'bg-slate-100 border-t border-slate-200';
          if (isChecked) {
            bottomBarClass = isCorrect ? 'bg-emerald-600' : 'bg-red-600';
          } else if (isAnswered) {
            bottomBarClass = 'bg-slate-600';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(idx)}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Question ${idx + 1}${
                isChecked
                  ? isCorrect
                    ? ', correct'
                    : ', incorrect'
                  : isAnswered
                  ? ', answered'
                  : ', unanswered'
              }${isFlagged ? ', flagged' : ''}`}
              className={`relative flex flex-col justify-between h-10 rounded border text-xs font-medium tabular-nums overflow-hidden cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isCurrent
                  ? 'border-slate-900 ring-2 ring-slate-900/25 font-bold text-slate-900 bg-white'
                  : 'border-slate-300 hover:border-slate-500 text-slate-800 bg-white'
              }`}
            >
              {isFlagged && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-0 h-0 border-t-[10px] border-t-[#a6093d] border-l-[10px] border-l-transparent"
                />
              )}

              <span className="flex-1 flex items-center justify-center leading-none pt-0.5">
                {idx + 1}
              </span>

              <span aria-hidden="true" className={`h-2 w-full ${bottomBarClass}`} />
            </button>
          );
        })}
      </div>

      {/* Compact Legend */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2.5 pb-4 border-t border-slate-200 text-[11px] text-slate-600">
        <div className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-xs border border-slate-300 overflow-hidden">
            <span className="block h-1.5 bg-white" />
            <span className="block h-1.5 bg-emerald-600" />
          </span>
          <span>Correct</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-xs border border-slate-300 overflow-hidden">
            <span className="block h-1.5 bg-white" />
            <span className="block h-1.5 bg-red-600" />
          </span>
          <span>Incorrect</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-xs border border-slate-300 overflow-hidden">
            <span className="block h-1.5 bg-white" />
            <span className="block h-1.5 bg-slate-600" />
          </span>
          <span>Saved</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="relative inline-block w-3 h-3 rounded-xs border border-slate-300 bg-white overflow-hidden">
            <span className="absolute top-0 right-0 w-0 h-0 border-t-[6px] border-t-[#a6093d] border-l-[6px] border-l-transparent" />
          </span>
          <span>Flagged</span>
        </div>
      </div>

      {/* Primary Action */}
      <button
        type="button"
        onClick={onFinishAttempt}
        className="w-full py-2.5 px-4 rounded-md bg-[#a6093d] hover:bg-[#880631] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
      >
        Finish attempt...
      </button>

      {/* Secondary File & Reset Utilities */}
      <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={onOpenImport}
          className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Import file</span>
        </button>

        <button
          type="button"
          onClick={onResetExam}
          className="inline-flex items-center gap-1.5 text-slate-600 hover:text-red-700 font-medium cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset all</span>
        </button>
      </div>
    </aside>
  );
};
