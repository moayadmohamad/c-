import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  ExamAnswer,
  ExamQuestion,
  QuestionGradeResult,
} from '../types/exam';
import { QuestionCard } from './QuestionCard';

interface ExamReviewProps {
  questions: ExamQuestion[];
  answers: Record<string, ExamAnswer>;
  flaggedIds: Set<string>;
  results: Record<string, QuestionGradeResult>;
  onToggleFlag: (questionId: string) => void;
  onStartNewAttempt: () => void;
}

type ReviewFilter = 'all' | 'incorrect' | 'flagged';

export const ExamReview: React.FC<ExamReviewProps> = ({
  questions,
  answers,
  flaggedIds,
  results,
  onToggleFlag,
  onStartNewAttempt,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const summary = useMemo(() => {
    let earned = 0;
    const total = questions.length;
    let correctCount = 0;

    const bySection: Record<string, { earned: number; total: number }> = {};

    for (const q of questions) {
      const r = results[q.id];
      if (!bySection[q.section]) {
        bySection[q.section] = { earned: 0, total: 0 };
      }
      bySection[q.section].total += 1;
      if (r) {
        earned += r.score;
        bySection[q.section].earned += r.score;
        if (r.isCorrect) correctCount += 1;
      }
    }

    const percentage = total > 0 ? Math.round((earned / total) * 100) : 0;
    return {
      earned: Number(earned.toFixed(2)),
      total,
      correctCount,
      percentage,
      bySection,
    };
  }, [questions, results]);

  const filteredItems = useMemo(() => {
    return questions
      .map((q, idx) => ({ question: q, number: idx + 1 }))
      .filter(({ question }) => {
        if (filter === 'incorrect') {
          return !results[question.id]?.isCorrect;
        }
        if (filter === 'flagged') {
          return flaggedIds.has(question.id);
        }
        return true;
      });
  }, [questions, results, flaggedIds, filter]);

  return (
    <div className="space-y-6">
      {/* Overall Score & Breakdown */}
      <div className="bg-white border border-slate-300 rounded-md p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Exam Review</h2>
            <p className="mt-1 text-sm text-slate-600">
              Completed C++ Practice Assessment · {summary.correctCount} of{' '}
              {summary.total} correct
            </p>
          </div>

          <button
            type="button"
            onClick={onStartNewAttempt}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Start new attempt</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <div className="text-xs font-medium text-slate-500">Total Score</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {summary.earned} / {summary.total}
            </div>
            <div className="mt-0.5 text-sm font-semibold text-orange-600 tabular-nums">
              {summary.percentage}%
            </div>
          </div>

          {Object.entries(summary.bySection).map(([section, stats]) => {
            const pct =
              stats.total > 0 ? Math.round((stats.earned / stats.total) * 100) : 0;
            return (
              <div
                key={section}
                className="rounded-md border border-slate-200 bg-slate-50 p-4"
              >
                <div className="text-xs font-medium text-slate-500 truncate">
                  {section}
                </div>
                <div className="mt-1 text-xl font-bold text-slate-900 tabular-nums">
                  {Number(stats.earned.toFixed(2))} / {stats.total}
                </div>
                <div className="mt-0.5 text-xs text-slate-600 tabular-nums">
                  {pct}% accuracy
                </div>
              </div>
            );
          })}
        </div>

        {/* Review Filters */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All questions ({questions.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('incorrect')}
            className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              filter === 'incorrect'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Needs review (
            {questions.filter((q) => !results[q.id]?.isCorrect).length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('flagged')}
            className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              filter === 'flagged'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Flagged ({flaggedIds.size})
          </button>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white border border-slate-300 rounded-md p-8 text-center text-sm text-slate-600">
          No questions match the selected filter.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredItems.map(({ question, number }) => (
            <QuestionCard
              key={question.id}
              question={question}
              questionNumber={number}
              answer={answers[question.id]}
              isFlagged={flaggedIds.has(question.id)}
              isChecked={true}
              gradeResult={results[question.id]}
              onToggleFlag={onToggleFlag}
              onChangeAnswer={() => {}}
              onCheckAnswer={() => {}}
              onRetryQuestion={() => {}}
              readOnlyReview
            />
          ))}
        </div>
      )}
    </div>
  );
};
