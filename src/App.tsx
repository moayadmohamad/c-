import React, { useEffect, useMemo, useState } from 'react';
import { DEFAULT_QUESTIONS } from './data/questions';
import {
  ExamAnswer,
  ExamPhase,
  ExamQuestion,
  QuestionGradeResult,
  QuestionSection,
} from './types/exam';
import { gradeQuestion } from './utils/grading';
import { QuestionCard } from './components/QuestionCard';
import { QuizNavigation } from './components/QuizNavigation';
import { AttemptSummary } from './components/AttemptSummary';
import { ExamReview } from './components/ExamReview';
import { ImportModal } from './components/ImportModal';

const STORAGE_KEY = 'cpp_practice_exam_v2';

interface SavedState {
  currentIndex: number;
  answers: Record<string, ExamAnswer>;
  flaggedIds: string[];
  checkedIds: string[];
  phase: ExamPhase;
}

function loadSavedState(): SavedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return {
      currentIndex:
        typeof parsed.currentIndex === 'number'
          ? Math.min(Math.max(0, parsed.currentIndex), DEFAULT_QUESTIONS.length - 1)
          : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      checkedIds: Array.isArray(parsed.checkedIds) ? parsed.checkedIds : [],
      phase:
        parsed.phase === 'summary' || parsed.phase === 'review' ? parsed.phase : 'taking',
    };
  } catch {
    return null;
  }
}

export default function App() {
  const initial = useMemo(() => loadSavedState(), []);

  const [questions, setQuestions] = useState<ExamQuestion[]>(DEFAULT_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState<number>(
    initial?.currentIndex ?? 0
  );
  const [answers, setAnswers] = useState<Record<string, ExamAnswer>>(
    initial?.answers ?? {}
  );
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(
    () => new Set(initial?.flaggedIds ?? [])
  );
  const [checkedIds, setCheckedIds] = useState<Set<string>>(
    () => new Set(initial?.checkedIds ?? [])
  );
  const [phase, setPhase] = useState<ExamPhase>(initial?.phase ?? 'taking');
  const [importOpen, setImportOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  useEffect(() => {
    try {
      const payload: SavedState = {
        currentIndex,
        answers,
        flaggedIds: Array.from(flaggedIds),
        checkedIds: Array.from(checkedIds),
        phase,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [currentIndex, answers, flaggedIds, checkedIds, phase]);

  const currentQuestion = questions[currentIndex] ?? questions[0];

  const results = useMemo<Record<string, QuestionGradeResult>>(() => {
    const map: Record<string, QuestionGradeResult> = {};
    for (const q of questions) {
      map[q.id] = gradeQuestion(q, answers[q.id]);
    }
    return map;
  }, [questions, answers]);

  const handleToggleFlag = (questionId: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  };

  const handleChangeAnswer = (questionId: string, answer: ExamAnswer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleCheckAnswer = (questionId: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      next.add(questionId);
      return next;
    });
  };

  const handleRetryQuestion = (questionId: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      next.delete(questionId);
      return next;
    });
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleSelectQuestion = (index: number) => {
    setCurrentIndex(index);
    setPhase('taking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSection = (section: QuestionSection | 'all') => {
    if (section === 'all') {
      handleSelectQuestion(0);
      return;
    }
    const idx = questions.findIndex((q) => q.section === section);
    if (idx !== -1) {
      handleSelectQuestion(idx);
    }
  };

  const handleNextPage = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setPhase('summary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetAttempt = () => {
    setAnswers({});
    setFlaggedIds(new Set());
    setCheckedIds(new Set());
    setCurrentIndex(0);
    setPhase('taking');
    setResetConfirmOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImportQuestions = (imported: ExamQuestion[]) => {
    setQuestions(imported);
    setAnswers({});
    setFlaggedIds(new Set());
    setCheckedIds(new Set());
    setCurrentIndex(0);
    setPhase('taking');
  };

  const handleRestoreDefault = () => {
    setQuestions(DEFAULT_QUESTIONS);
    setAnswers({});
    setFlaggedIds(new Set());
    setCheckedIds(new Set());
    setCurrentIndex(0);
    setPhase('taking');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* 3-Zone Top Navigation Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleSelectQuestion(0);
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            C++ Practice Exam
          </a>

          <nav
            aria-label="Exam sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => handleJumpToSection('all')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All ({questions.length})
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('Trace (Output)')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trace
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('True / False')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              True / False
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('Choose the Code')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Choose Code
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('Drag & Drop')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Drag & Drop
            </button>
          </nav>

          <div className="shrink-0">
            {phase === 'review' ? (
              <button
                type="button"
                onClick={handleResetAttempt}
                className="px-4 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                New attempt
              </button>
            ) : phase === 'summary' ? (
              <button
                type="button"
                onClick={() => setPhase('taking')}
                className="px-4 py-2 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Back to exam
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPhase('summary');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Finish attempt
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main id="top" className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6">
        {phase === 'taking' && currentQuestion && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">
            {/* Primary Exam Stage */}
            <div className="min-w-0">
              <QuestionCard
                key={currentQuestion.id}
                question={currentQuestion}
                questionNumber={currentIndex + 1}
                answer={answers[currentQuestion.id]}
                isFlagged={flaggedIds.has(currentQuestion.id)}
                isChecked={checkedIds.has(currentQuestion.id)}
                gradeResult={results[currentQuestion.id]}
                onToggleFlag={handleToggleFlag}
                onChangeAnswer={handleChangeAnswer}
                onCheckAnswer={handleCheckAnswer}
                onRetryQuestion={handleRetryQuestion}
              />

              {/* Bottom Navigation Buttons */}
              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  {currentIndex > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentIndex((i) => Math.max(0, i - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-5 py-2.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Previous page
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleNextPage}
                  className="px-6 py-2.5 rounded-md bg-[#a6093d] hover:bg-[#880631] text-white text-[15px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {currentIndex === questions.length - 1
                    ? 'Finish attempt'
                    : 'Next page'}
                </button>
              </div>
            </div>

            {/* Side Quiz Navigation Box */}
            <QuizNavigation
              questions={questions}
              currentIndex={currentIndex}
              answers={answers}
              flaggedIds={flaggedIds}
              checkedIds={checkedIds}
              results={results}
              onSelectQuestion={handleSelectQuestion}
              onFinishAttempt={() => {
                setPhase('summary');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenImport={() => setImportOpen(true)}
              onResetExam={() => setResetConfirmOpen(true)}
            />
          </div>
        )}

        {phase === 'summary' && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">
            <AttemptSummary
              questions={questions}
              answers={answers}
              flaggedIds={flaggedIds}
              onJumpToQuestion={handleSelectQuestion}
              onReturnToAttempt={() => setPhase('taking')}
              onSubmitAll={() => {
                setPhase('review');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <QuizNavigation
              questions={questions}
              currentIndex={currentIndex}
              answers={answers}
              flaggedIds={flaggedIds}
              checkedIds={checkedIds}
              results={results}
              onSelectQuestion={handleSelectQuestion}
              onFinishAttempt={() => setPhase('summary')}
              onOpenImport={() => setImportOpen(true)}
              onResetExam={() => setResetConfirmOpen(true)}
            />
          </div>
        )}

        {phase === 'review' && (
          <ExamReview
            questions={questions}
            answers={answers}
            flaggedIds={flaggedIds}
            results={results}
            onToggleFlag={handleToggleFlag}
            onStartNewAttempt={handleResetAttempt}
          />
        )}
      </main>

      <ImportModal
        isOpen={importOpen}
        onClose={() => setImportOpen(false)}
        onImportQuestions={handleImportQuestions}
        onRestoreDefault={handleRestoreDefault}
      />

      {resetConfirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-lg bg-white border border-slate-300 p-6 shadow-xl">
            <h3 id="reset-confirm-title" className="text-lg font-bold text-slate-900">
              Reset current attempt?
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              This will clear all saved answers, checked results, and question flags and return you to Question 1.
            </p>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleResetAttempt}
                className="px-4 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] text-white text-sm font-semibold cursor-pointer"
              >
                Reset attempt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
