import { ExamQuestion } from '../types/exam';
import { PDF1_QUESTIONS } from './pdf1Questions';
import { PDF2_QUESTIONS } from './pdf2Questions';

export const DEFAULT_QUESTIONS: ExamQuestion[] = [
  ...PDF1_QUESTIONS,
  ...PDF2_QUESTIONS,
];
