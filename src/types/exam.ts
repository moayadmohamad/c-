export type QuestionType =
  | 'short-answer'
  | 'multiple-choice'
  | 'drag-drop'
  | 'match-table'
  | 'classify'
  | 'order-lines';

export type QuestionSection =
  | 'Trace (Output)'
  | 'True / False'
  | 'Choose the Code'
  | 'Drag & Drop';

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
  isCode?: boolean;
}

interface BaseQuestion {
  id: string;
  sourceLabel: string;
  type: QuestionType;
  section: QuestionSection;
  topic: string;
  prompt: string;
  hint: string;
  explanation: string;
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short-answer';
  code: string;
  correctAnswers: string[];
  multiline?: boolean;
  hasTab?: boolean;
  strictWhitespaceAndCase?: boolean;
  placeholder?: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  code?: string;
  expectedPreview?: string;
  options: QuestionOption[];
  correctOptionId: string;
}

export interface DragDropQuestion extends BaseQuestion {
  type: 'drag-drop';
  instruction: string;
  codeTemplate: string;
  options: QuestionOption[];
  correctBlanks: string[];
}

export interface MatchRow {
  id: string;
  expression: string;
  correctValue: string;
}

export interface MatchTableQuestion extends BaseQuestion {
  type: 'match-table';
  instruction: string;
  wordBank: string[];
  rows: MatchRow[];
}

export interface ClassifyQuestion extends BaseQuestion {
  type: 'classify';
  instruction: string;
  items: string[];
  buckets: {
    validLabel: string;
    invalidLabel: string;
  };
  correctValid: string[];
  correctInvalid: string[];
}

export interface OrderLineItem {
  id: string;
  code: string;
}

export interface OrderLinesQuestion extends BaseQuestion {
  type: 'order-lines';
  instruction: string;
  lines: OrderLineItem[];
  /** Each position accepts one or more valid line IDs (e.g. duplicate cin >> x lines) */
  acceptedOrders: string[][];
}

export type ExamQuestion =
  | ShortAnswerQuestion
  | MultipleChoiceQuestion
  | DragDropQuestion
  | MatchTableQuestion
  | ClassifyQuestion
  | OrderLinesQuestion;

export type ExamAnswer =
  | { type: 'short-answer'; text: string }
  | { type: 'multiple-choice'; optionId: string }
  | { type: 'drag-drop'; blanks: Record<number, string> }
  | { type: 'match-table'; matches: Record<string, string> }
  | { type: 'classify'; placements: Record<string, 'valid' | 'invalid'> }
  | { type: 'order-lines'; order: Record<number, string> };

export interface QuestionGradeResult {
  questionId: string;
  isAnswered: boolean;
  isCorrect: boolean;
  score: number;
  maxScore: number;
  feedback: string;
  expectedDisplay?: string;
}

export type ExamPhase = 'taking' | 'summary' | 'review';
