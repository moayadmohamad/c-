import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  CornerDownLeft,
  Flag,
  Lightbulb,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  ExamAnswer,
  ExamQuestion,
  QuestionGradeResult,
} from '../types/exam';
import { formatVisibleWhitespace, isQuestionAnswered } from '../utils/grading';
import { CppCodeBlock } from './CppCodeBlock';

interface QuestionCardProps {
  question: ExamQuestion;
  questionNumber: number;
  answer: ExamAnswer | undefined;
  isFlagged: boolean;
  isChecked: boolean;
  gradeResult: QuestionGradeResult;
  onToggleFlag: (questionId: string) => void;
  onChangeAnswer: (questionId: string, answer: ExamAnswer) => void;
  onCheckAnswer: (questionId: string) => void;
  onRetryQuestion: (questionId: string) => void;
  readOnlyReview?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  answer,
  isFlagged,
  isChecked,
  gradeResult,
  onToggleFlag,
  onChangeAnswer,
  onCheckAnswer,
  onRetryQuestion,
  readOnlyReview = false,
}) => {
  const [showHint, setShowHint] = useState(false);
  const [selectedTile, setSelectedTile] = useState<string | null>(null);
  const [dragOverTarget, setDragOverTarget] = useState<string | null>(null);

  const locked = isChecked || readOnlyReview;
  const answered = isQuestionAnswered(question, answer);

  const handleAssignBlank = (blankIndex: number, rawValue: string) => {
    if (locked || question.type !== 'drag-drop') return;
    const prevBlanks = answer?.type === 'drag-drop' ? answer.blanks : {};
    const nextBlanks = { ...prevBlanks, [blankIndex]: rawValue };
    onChangeAnswer(question.id, { type: 'drag-drop', blanks: nextBlanks });
    setSelectedTile(null);
  };

  const handleBlankClick = (blankIndex: number) => {
    if (locked || question.type !== 'drag-drop') return;
    const prevBlanks = answer?.type === 'drag-drop' ? answer.blanks : {};
    if (selectedTile) {
      handleAssignBlank(blankIndex, selectedTile);
      return;
    }
    if (prevBlanks[blankIndex]) {
      const nextBlanks = { ...prevBlanks };
      delete nextBlanks[blankIndex];
      onChangeAnswer(question.id, { type: 'drag-drop', blanks: nextBlanks });
    }
  };

  const handleShortAnswerKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const value = target.value;
      const updated = `${value.substring(0, start)}\t${value.substring(end)}`;
      onChangeAnswer(question.id, { type: 'short-answer', text: updated });
      requestAnimationFrame(() => {
        target.selectionStart = start + 1;
        target.selectionEnd = start + 1;
      });
    } else if (
      e.key === 'Enter' &&
      question.type === 'short-answer' &&
      !question.multiline &&
      !e.shiftKey
    ) {
      e.preventDefault();
      if (answered && !locked) {
        onCheckAnswer(question.id);
      }
    }
  };

  const insertTabChar = () => {
    if (locked || question.type !== 'short-answer') return;
    const current = answer?.type === 'short-answer' ? answer.text : '';
    onChangeAnswer(question.id, {
      type: 'short-answer',
      text: `${current}\t`,
    });
  };

  const handleMatchAssign = (rowId: string, value: string) => {
    if (locked || question.type !== 'match-table') return;
    const prev = answer?.type === 'match-table' ? answer.matches : {};
    onChangeAnswer(question.id, {
      type: 'match-table',
      matches: { ...prev, [rowId]: value },
    });
    setSelectedTile(null);
  };

  const handleClassifyAssign = (item: string, bucket: 'valid' | 'invalid') => {
    if (locked || question.type !== 'classify') return;
    const prev = answer?.type === 'classify' ? answer.placements : {};
    onChangeAnswer(question.id, {
      type: 'classify',
      placements: { ...prev, [item]: bucket },
    });
    setSelectedTile(null);
  };

  const handleOrderAssign = (slotIdx: number, lineId: string) => {
    if (locked || question.type !== 'order-lines') return;
    const prev = answer?.type === 'order-lines' ? answer.order : {};
    const next = { ...prev };
    for (const [k, v] of Object.entries(next)) {
      if (v === lineId && Number(k) !== slotIdx) {
        delete next[Number(k)];
      }
    }
    next[slotIdx] = lineId;
    onChangeAnswer(question.id, { type: 'order-lines', order: next });
    setSelectedTile(null);
  };

  const handleOrderPlaceNext = (lineId: string) => {
    if (locked || question.type !== 'order-lines') return;
    const prev = answer?.type === 'order-lines' ? answer.order : {};
    // Check if already placed
    const existingEntry = Object.entries(prev).find(([, v]) => v === lineId);
    if (existingEntry) {
      const next = { ...prev };
      delete next[Number(existingEntry[0])];
      onChangeAnswer(question.id, { type: 'order-lines', order: next });
      return;
    }
    const total = question.lines.length;
    for (let i = 0; i < total; i++) {
      if (!prev[i]) {
        handleOrderAssign(i, lineId);
        return;
      }
    }
  };

  return (
    <section aria-labelledby={`q-heading-${question.id}`} className="space-y-3.5">
      {/* Question Header Card */}
      <div className="bg-white border border-slate-300 rounded-md px-5 py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id={`q-heading-${question.id}`}
            className="text-[19px] font-medium text-orange-500 tracking-tight"
          >
            Question{' '}
            <span className="text-[24px] font-bold text-orange-500 tabular-nums">
              {questionNumber}
            </span>
          </h2>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{question.sourceLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{question.topic}</span>
          </div>
        </div>

        <p className="mt-2 text-[16px] leading-relaxed text-slate-900">
          {question.prompt}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onToggleFlag(question.id)}
              aria-pressed={isFlagged}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#8b1e2b] hover:text-[#6f1420] cursor-pointer transition-colors"
            >
              <Flag
                className="w-4 h-4"
                fill={isFlagged ? 'currentColor' : 'none'}
                strokeWidth={2}
              />
              <span>{isFlagged ? 'Remove flag' : 'Flag question'}</span>
            </button>

            {!readOnlyReview && (answered || isChecked) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTile(null);
                  onRetryQuestion(question.id);
                }}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-slate-700 hover:text-slate-950 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry question (إعادة السؤال)</span>
              </button>
            )}
          </div>

          {locked && (
            <div
              className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                gradeResult.isCorrect ? 'text-emerald-700' : 'text-red-700'
              }`}
            >
              {gradeResult.isCorrect ? (
                <Check className="w-4 h-4" strokeWidth={2.5} />
              ) : (
                <X className="w-4 h-4" strokeWidth={2.5} />
              )}
              <span>
                {gradeResult.isCorrect ? 'Correct' : 'Incorrect'} ({gradeResult.score} /{' '}
                {gradeResult.maxScore})
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Ice-Blue Question Body */}
      <div className="bg-[#eaf4fa] rounded-lg p-5">
        {/* 1. SHORT ANSWER (TRACE / OUTPUT) */}
        {question.type === 'short-answer' && (
          <div>
            <CppCodeBlock code={question.code} readOnly />

            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label
                  htmlFor={`short-answer-${question.id}`}
                  className="text-[15px] font-bold text-slate-900"
                >
                  Your answer:
                </label>

                <div className="flex items-center gap-2">
                  {!locked && (
                    <button
                      type="button"
                      onClick={insertTabChar}
                      className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white hover:bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 cursor-pointer"
                    >
                      <span>Insert Tab (⇥)</span>
                    </button>
                  )}
                </div>
              </div>

              <textarea
                id={`short-answer-${question.id}`}
                readOnly={locked}
                rows={question.multiline ? 4 : 2}
                value={answer?.type === 'short-answer' ? answer.text : ''}
                onChange={(e) =>
                  onChangeAnswer(question.id, {
                    type: 'short-answer',
                    text: e.target.value,
                  })
                }
                onKeyDown={handleShortAnswerKeyDown}
                placeholder={question.placeholder ?? 'Enter the exact output...'}
                autoComplete="off"
                spellCheck={false}
                className={`w-full rounded-md border px-3.5 py-2.5 font-mono text-[14.5px] leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                  locked
                    ? gradeResult.isCorrect
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-red-50 border-red-400 text-red-950'
                    : 'bg-white border-slate-300 text-slate-900 placeholder:font-sans placeholder:text-slate-400'
                }`}
              />

              {/* Strictness & live whitespace preview */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>
                  {question.strictWhitespaceAndCase !== false
                    ? 'Strict grading: exact spaces, tabs, newlines, and upper/lowercase.'
                    : 'Enter line numbers separated by space or comma.'}
                </span>

                {answer?.type === 'short-answer' && answer.text.length > 0 && (
                  <span className="font-mono text-slate-700 bg-white/80 border border-slate-200 rounded px-2 py-0.5">
                    Preview: {formatVisibleWhitespace(answer.text).replace(/\n/g, '↵ ')}
                  </span>
                )}
              </div>

              {!locked && (
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    disabled={!answered}
                    onClick={() => onCheckAnswer(question.id)}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] disabled:bg-slate-300 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <CornerDownLeft className="w-4 h-4" />
                    <span>Check Answer</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. MULTIPLE CHOICE (TRUE/FALSE & CHOOSE CODE) */}
        {question.type === 'multiple-choice' && (
          <div>
            {question.code && <CppCodeBlock code={question.code} readOnly />}

            {question.expectedPreview && (
              <div className="rounded-md border border-emerald-200 bg-[#f1f8f4] px-5 py-3.5 overflow-x-auto">
                <p className="text-xs font-semibold text-emerald-800 mb-1.5">
                  Expected Output (␣ = space):
                </p>
                <pre className="font-mono text-[14.5px] leading-relaxed text-slate-900 whitespace-pre">
                  {question.expectedPreview}
                </pre>
              </div>
            )}

            <div className="mt-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <p className="text-[15.5px] font-medium text-orange-500">
                  Select one:
                </p>
                {!locked &&
                  answer?.type === 'multiple-choice' &&
                  answer.optionId && (
                    <button
                      type="button"
                      onClick={() =>
                        onChangeAnswer(question.id, {
                          type: 'multiple-choice',
                          optionId: '',
                        })
                      }
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
                    >
                      Clear my choice
                    </button>
                  )}
              </div>

              <div role="radiogroup" aria-label="Answer options" className="space-y-2">
                {question.options.map((option) => {
                  const selectedId =
                    answer?.type === 'multiple-choice' ? answer.optionId : '';
                  const isSelected = selectedId === option.id;
                  const isCorrectOption = option.id === question.correctOptionId;

                  let rowStyle =
                    'border-slate-200/80 bg-white/60 hover:bg-white text-slate-900';
                  if (locked) {
                    if (isCorrectOption) {
                      rowStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                    } else if (isSelected && !isCorrectOption) {
                      rowStyle = 'bg-red-50 border-red-400 text-red-950';
                    } else {
                      rowStyle = 'border-slate-200/60 bg-white/40 text-slate-600';
                    }
                  } else if (isSelected) {
                    rowStyle = 'bg-white border-slate-400 shadow-xs text-slate-900';
                  }

                  return (
                    <label
                      key={option.id}
                      className={`flex items-start gap-3 rounded-md border px-3.5 py-2.5 text-[15px] transition-colors ${
                        locked ? 'cursor-default' : 'cursor-pointer'
                      } ${rowStyle}`}
                    >
                      <input
                        type="radio"
                        name={`mcq-${question.id}`}
                        value={option.id}
                        checked={isSelected}
                        disabled={locked}
                        onChange={() => {
                          onChangeAnswer(question.id, {
                            type: 'multiple-choice',
                            optionId: option.id,
                          });
                          onCheckAnswer(question.id);
                        }}
                        className="mt-1 h-4 w-4 accent-[#a6093d] cursor-pointer shrink-0"
                      />
                      <span className="font-semibold text-slate-800 pt-0.5 shrink-0">
                        {option.label}
                      </span>
                      {option.isCode ? (
                        <div className="flex-1 min-w-0">
                          <CppCodeBlock code={option.value} readOnly />
                        </div>
                      ) : (
                        <span className="font-mono text-[14.5px] pt-0.5">
                          {option.value}
                        </span>
                      )}
                      {locked && isCorrectOption && (
                        <Check
                          className="w-4 h-4 text-emerald-700 ml-auto mt-1 shrink-0"
                          strokeWidth={2.5}
                        />
                      )}
                      {locked && isSelected && !isCorrectOption && (
                        <X
                          className="w-4 h-4 text-red-700 ml-auto mt-1 shrink-0"
                          strokeWidth={2.5}
                        />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 3. DRAG & DROP INLINE BLANKS */}
        {question.type === 'drag-drop' && (
          <div>
            <p className="text-[15.5px] font-bold text-slate-900 mb-3.5 leading-snug">
              {question.instruction}
            </p>

            <CppCodeBlock
              code={question.codeTemplate}
              blanks={answer?.type === 'drag-drop' ? answer.blanks : {}}
              activeOption={selectedTile}
              readOnly={locked}
              correctBlanks={question.correctBlanks}
              showReview={locked}
              onDropBlank={handleAssignBlank}
              onBlankClick={handleBlankClick}
            />

            <div className="mt-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <p className="text-[15px] font-bold text-slate-900">Word Bank:</p>
                {!locked && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTile(null);
                      onChangeAnswer(question.id, { type: 'drag-drop', blanks: {} });
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear blanks</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {question.options.map((option) => {
                  const isSelected = selectedTile === option.value;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={locked}
                      draggable={!locked}
                      onDragStart={(e) => {
                        if (locked) return;
                        e.dataTransfer.setData('text/plain', option.value);
                        e.dataTransfer.effectAllowed = 'move';
                        setSelectedTile(option.value);
                      }}
                      onClick={() => {
                        if (locked) return;
                        setSelectedTile(isSelected ? null : option.value);
                      }}
                      className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-[14.5px] font-mono transition-all select-none ${
                        locked
                          ? 'bg-white/70 border-slate-300 text-slate-600 cursor-default'
                          : isSelected
                          ? 'bg-orange-50 border-orange-500 text-slate-900 ring-2 ring-orange-400/50 cursor-grab'
                          : 'bg-white border-slate-300 text-slate-900 shadow-xs hover:border-slate-400 hover:bg-slate-50 cursor-grab active:cursor-grabbing'
                      }`}
                    >
                      <span>{option.value}</span>
                    </button>
                  );
                })}
              </div>

              {!locked && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-600">
                    Drag an item into a blank, or click an item then click a blank. Click a filled blank to clear it.
                  </p>
                  <button
                    type="button"
                    disabled={!answered}
                    onClick={() => onCheckAnswer(question.id)}
                    className="px-5 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] disabled:bg-slate-300 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    Check Answer
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. MATCH TABLE (Q47 & Q48) */}
        {question.type === 'match-table' && (
          <div>
            <p className="text-[15.5px] font-bold text-slate-900 mb-3">
              {question.instruction}
            </p>

            {/* Word Bank */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Word Bank (drag or click to assign):
              </p>
              <div className="flex flex-wrap gap-2">
                {question.wordBank.map((item) => {
                  const isSelected = selectedTile === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      disabled={locked}
                      draggable={!locked}
                      onDragStart={(e) => {
                        if (locked) return;
                        e.dataTransfer.setData('text/plain', item);
                        setSelectedTile(item);
                      }}
                      onClick={() => {
                        if (locked) return;
                        setSelectedTile(isSelected ? null : item);
                      }}
                      className={`rounded-md border px-3.5 py-1.5 font-mono text-sm transition-all ${
                        locked
                          ? 'bg-white/70 border-slate-300 text-slate-600 cursor-default'
                          : isSelected
                          ? 'bg-orange-50 border-orange-500 ring-2 ring-orange-400/50 text-slate-900 cursor-grab'
                          : 'bg-white border-slate-300 hover:border-slate-400 text-slate-900 shadow-xs cursor-grab'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Table */}
            <div className="rounded-md border border-slate-300 bg-white overflow-hidden">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="py-2.5 px-4 font-semibold">Code</th>
                    <th className="py-2.5 px-4 font-semibold">Output / Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {question.rows.map((row) => {
                    const userVal =
                      answer?.type === 'match-table' ? answer.matches[row.id] : undefined;
                    const isRowCorrect = userVal === row.correctValue;

                    return (
                      <tr key={row.id} className="hover:bg-slate-50/60">
                        <td className="py-2.5 px-4 font-mono text-slate-900">
                          {row.expression}
                        </td>
                        <td className="py-2 px-4">
                          <div
                            role={locked ? undefined : 'button'}
                            tabIndex={locked ? undefined : 0}
                            onDragOver={(e) => {
                              if (locked) return;
                              e.preventDefault();
                              setDragOverTarget(row.id);
                            }}
                            onDragLeave={() => setDragOverTarget(null)}
                            onDrop={(e) => {
                              if (locked) return;
                              e.preventDefault();
                              setDragOverTarget(null);
                              const val = e.dataTransfer.getData('text/plain');
                              if (val) handleMatchAssign(row.id, val);
                            }}
                            onClick={() => {
                              if (locked) return;
                              if (selectedTile) {
                                handleMatchAssign(row.id, selectedTile);
                              } else if (userVal) {
                                const prev =
                                  answer?.type === 'match-table' ? answer.matches : {};
                                const next = { ...prev };
                                delete next[row.id];
                                onChangeAnswer(question.id, {
                                  type: 'match-table',
                                  matches: next,
                                });
                              }
                            }}
                            className={`min-h-[36px] rounded border px-3 py-1.5 font-mono text-sm flex items-center justify-between transition-colors ${
                              locked
                                ? isRowCorrect
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                                  : 'bg-red-50 border-red-400 text-red-900'
                                : dragOverTarget === row.id
                                ? 'border-2 border-dashed border-blue-600 bg-blue-50'
                                : userVal
                                ? 'bg-slate-50 border-slate-400 text-slate-900 cursor-pointer'
                                : selectedTile
                                ? 'border-2 border-dashed border-orange-500 bg-orange-50/50 text-orange-700 cursor-pointer'
                                : 'border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400 cursor-pointer'
                            }`}
                          >
                            <span>{userVal ?? 'Drop or click here'}</span>
                            {locked && !isRowCorrect && (
                              <span className="text-xs font-sans text-emerald-700 font-semibold">
                                Ans: {row.correctValue}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {!locked && (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  disabled={!answered}
                  onClick={() => onCheckAnswer(question.id)}
                  className="px-5 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] disabled:bg-slate-300 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Check Answer
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. CLASSIFY BUCKETS (Q49 VALID / INVALID IDENTIFIERS) */}
        {question.type === 'classify' && (
          <div>
            <p className="text-[15.5px] font-bold text-slate-900 mb-3">
              {question.instruction}
            </p>

            {/* Unplaced Word Bank */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Identifiers (drag into Valid / Invalid, or click an item then click a column):
              </p>
              <div className="flex flex-wrap gap-2">
                {question.items.map((item) => {
                  const placed =
                    answer?.type === 'classify' ? answer.placements[item] : undefined;
                  const isSelected = selectedTile === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      disabled={locked}
                      draggable={!locked}
                      onDragStart={(e) => {
                        if (locked) return;
                        e.dataTransfer.setData('text/plain', item);
                        setSelectedTile(item);
                      }}
                      onClick={() => {
                        if (locked) return;
                        setSelectedTile(isSelected ? null : item);
                      }}
                      className={`rounded-md border px-3 py-1.5 font-mono text-sm transition-all ${
                        locked
                          ? 'bg-white/70 border-slate-300 text-slate-500 cursor-default'
                          : isSelected
                          ? 'bg-orange-50 border-orange-500 ring-2 ring-orange-400/50 text-slate-900 cursor-grab'
                          : placed
                          ? 'bg-slate-200/70 border-slate-300 text-slate-500 cursor-grab'
                          : 'bg-white border-slate-300 hover:border-slate-400 text-slate-900 shadow-xs cursor-grab'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Two Buckets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(['valid', 'invalid'] as const).map((bucketKey) => {
                const isValidBucket = bucketKey === 'valid';
                const placedItems = question.items.filter(
                  (item) =>
                    answer?.type === 'classify' &&
                    answer.placements[item] === bucketKey
                );
                const correctSet = new Set(
                  isValidBucket ? question.correctValid : question.correctInvalid
                );

                return (
                  <div
                    key={bucketKey}
                    onDragOver={(e) => {
                      if (locked) return;
                      e.preventDefault();
                      setDragOverTarget(bucketKey);
                    }}
                    onDragLeave={() => setDragOverTarget(null)}
                    onDrop={(e) => {
                      if (locked) return;
                      e.preventDefault();
                      setDragOverTarget(null);
                      const val = e.dataTransfer.getData('text/plain');
                      if (val) handleClassifyAssign(val, bucketKey);
                    }}
                    onClick={() => {
                      if (!locked && selectedTile) {
                        handleClassifyAssign(selectedTile, bucketKey);
                      }
                    }}
                    className={`rounded-md border bg-white overflow-hidden transition-colors ${
                      dragOverTarget === bucketKey
                        ? 'border-blue-600 ring-2 ring-blue-200'
                        : 'border-slate-300'
                    }`}
                  >
                    <div
                      className={`px-4 py-2.5 text-sm font-bold text-white ${
                        isValidBucket ? 'bg-emerald-700' : 'bg-[#9f1239]'
                      }`}
                    >
                      {isValidBucket
                        ? question.buckets.validLabel
                        : question.buckets.invalidLabel}
                    </div>
                    <div className="p-3 min-h-[120px] flex flex-wrap content-start gap-2">
                      {placedItems.length === 0 ? (
                        <span className="text-xs text-slate-400 m-auto">
                          {selectedTile && !locked
                            ? 'Click here to place'
                            : 'Drop items here'}
                        </span>
                      ) : (
                        placedItems.map((item) => {
                          const ok = correctSet.has(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              disabled={locked}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (locked) return;
                                const prev =
                                  answer?.type === 'classify' ? answer.placements : {};
                                const next = { ...prev };
                                delete next[item];
                                onChangeAnswer(question.id, {
                                  type: 'classify',
                                  placements: next,
                                });
                              }}
                              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-xs ${
                                locked
                                  ? ok
                                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                                    : 'bg-red-50 border-red-400 text-red-900'
                                  : 'bg-slate-50 border-slate-300 text-slate-900 hover:bg-red-50 cursor-pointer'
                              }`}
                            >
                              <span>{item}</span>
                              {locked && !ok && <X className="w-3 h-3 text-red-700" />}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {!locked && (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  disabled={!answered}
                  onClick={() => onCheckAnswer(question.id)}
                  className="px-5 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] disabled:bg-slate-300 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Check Answer
                </button>
              </div>
            )}
          </div>
        )}

        {/* 6. ORDER LINES (Q50 & V2 Q46) */}
        {question.type === 'order-lines' && (
          <div>
            <p className="text-[15.5px] font-bold text-slate-900 mb-3">
              {question.instruction}
            </p>

            {/* Available Code Lines */}
            <div className="space-y-1.5 mb-4">
              {question.lines.map((line) => {
                const currentOrder =
                  answer?.type === 'order-lines' ? answer.order : {};
                const placedSlot = Object.entries(currentOrder).find(
                  ([, v]) => v === line.id
                )?.[0];
                const isSelected = selectedTile === line.id;

                return (
                  <button
                    key={line.id}
                    type="button"
                    disabled={locked}
                    draggable={!locked}
                    onDragStart={(e) => {
                      if (locked) return;
                      e.dataTransfer.setData('text/plain', line.id);
                      setSelectedTile(line.id);
                    }}
                    onClick={() => handleOrderPlaceNext(line.id)}
                    className={`w-full text-left flex items-center gap-3 rounded-md border px-3.5 py-2 font-mono text-[13.5px] transition-all ${
                      locked
                        ? 'bg-white/70 border-slate-300 text-slate-600 cursor-default'
                        : isSelected
                        ? 'bg-orange-50 border-orange-500 ring-2 ring-orange-400/40 text-slate-900 cursor-pointer'
                        : placedSlot !== undefined
                        ? 'bg-slate-100 border-slate-300 text-slate-400 cursor-pointer'
                        : 'bg-white border-slate-300 hover:border-slate-400 text-slate-900 shadow-2xs cursor-pointer'
                    }`}
                  >
                    <span className="font-bold text-orange-600 shrink-0">
                      ({line.id})
                    </span>
                    <span className="flex-1 truncate">{line.code}</span>
                    {placedSlot !== undefined && (
                      <span className="text-xs font-sans font-semibold text-slate-600 shrink-0">
                        Slot {Number(placedSlot) + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Ordered Program Slots */}
            <div className="rounded-md border border-slate-300 bg-white p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-200">
                <span className="text-xs font-semibold text-slate-600">
                  Correct Order (1 → {question.lines.length}):
                </span>
                {!locked && (
                  <button
                    type="button"
                    onClick={() =>
                      onChangeAnswer(question.id, { type: 'order-lines', order: {} })
                    }
                    className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Clear order
                  </button>
                )}
              </div>

              {question.lines.map((_, slotIdx) => {
                const currentOrder =
                  answer?.type === 'order-lines' ? answer.order : {};
                const placedLineId = currentOrder[slotIdx];
                const placedLine = question.lines.find((l) => l.id === placedLineId);

                return (
                  <div
                    key={slotIdx}
                    onDragOver={(e) => {
                      if (locked) return;
                      e.preventDefault();
                      setDragOverTarget(`slot-${slotIdx}`);
                    }}
                    onDragLeave={() => setDragOverTarget(null)}
                    onDrop={(e) => {
                      if (locked) return;
                      e.preventDefault();
                      setDragOverTarget(null);
                      const id = e.dataTransfer.getData('text/plain');
                      if (id) handleOrderAssign(slotIdx, id);
                    }}
                    onClick={() => {
                      if (locked) return;
                      if (selectedTile) {
                        handleOrderAssign(slotIdx, selectedTile);
                      } else if (placedLineId) {
                        const next = { ...currentOrder };
                        delete next[slotIdx];
                        onChangeAnswer(question.id, {
                          type: 'order-lines',
                          order: next,
                        });
                      }
                    }}
                    className={`flex items-center gap-3 rounded border px-3 py-1.5 font-mono text-[13.5px] min-h-[38px] ${
                      dragOverTarget === `slot-${slotIdx}`
                        ? 'border-blue-600 bg-blue-50'
                        : placedLine
                        ? 'border-slate-300 bg-slate-50 text-slate-900 cursor-pointer'
                        : 'border-dashed border-slate-300 bg-white text-slate-400 cursor-pointer'
                    }`}
                  >
                    <span className="font-sans text-xs font-bold text-slate-500 w-5 tabular-nums">
                      {slotIdx + 1}.
                    </span>
                    {placedLine ? (
                      <>
                        <span className="font-bold text-orange-600">
                          ({placedLine.id})
                        </span>
                        <span className="truncate">{placedLine.code}</span>
                      </>
                    ) : (
                      <span className="font-sans text-xs">
                        Click a line above or drop here
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {!locked && (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  disabled={!answered}
                  onClick={() => onCheckAnswer(question.id)}
                  className="px-5 py-2 rounded-md bg-[#a6093d] hover:bg-[#880631] disabled:bg-slate-300 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Check Answer
                </button>
              </div>
            )}
          </div>
        )}

        {/* IMMEDIATE FEEDBACK & EXPLANATION PANEL */}
        {locked && (
          <div
            className={`mt-4 rounded-md border p-4 space-y-2.5 ${
              gradeResult.isCorrect
                ? 'bg-emerald-50/90 border-emerald-300'
                : 'bg-white border-red-300'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                  gradeResult.isCorrect ? 'text-emerald-800' : 'text-red-800'
                }`}
              >
                {gradeResult.isCorrect ? (
                  <Check className="w-4 h-4" strokeWidth={2.5} />
                ) : (
                  <X className="w-4 h-4" strokeWidth={2.5} />
                )}
                <span>{gradeResult.feedback}</span>
              </div>

              {!readOnlyReview && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTile(null);
                    onRetryQuestion(question.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-800 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Again (إعادة)</span>
                </button>
              )}
            </div>

            {!gradeResult.isCorrect && gradeResult.expectedDisplay && (
              <div className="rounded border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <div className="text-xs font-semibold text-slate-600 mb-1">
                  Correct Answer (␣ = space, ⇥ = Tab):
                </div>
                <pre className="font-mono text-[13.5px] text-emerald-900 whitespace-pre-wrap">
                  {formatVisibleWhitespace(gradeResult.expectedDisplay)}
                </pre>
              </div>
            )}

            <p
              dir="rtl"
              className="text-sm text-slate-800 leading-relaxed pt-2 border-t border-slate-200/80 text-right"
            >
              <span className="font-bold text-slate-900">الشرح: </span>
              {question.explanation}
            </p>
          </div>
        )}

        {/* HINT SECTION BELOW ("وحط تحت تلميح") */}
        <div className="mt-4 pt-3 border-t border-slate-300/60">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            aria-expanded={showHint}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 cursor-pointer transition-colors"
          >
            <Lightbulb className="w-4 h-4 text-amber-600" />
            <span>{showHint ? 'Hide Hint · إخفاء التلميح' : 'Show Hint · عرض تلميح'}</span>
            {showHint ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {showHint && (
            <div
              dir="rtl"
              className="mt-2.5 rounded-md border border-amber-200 bg-amber-50/90 px-4 py-3 text-sm text-slate-800 leading-relaxed text-right"
            >
              <span className="font-bold text-amber-900">تلميح: </span>
              {question.hint}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
