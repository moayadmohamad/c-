import { ExamAnswer, ExamQuestion, QuestionGradeResult } from '../types/exam';

export function isQuestionAnswered(
  question: ExamQuestion,
  answer: ExamAnswer | undefined
): boolean {
  if (!answer) return false;
  switch (question.type) {
    case 'drag-drop': {
      if (answer.type !== 'drag-drop') return false;
      return question.correctBlanks.every(
        (_, idx) => Boolean(answer.blanks[idx] && answer.blanks[idx].length > 0)
      );
    }
    case 'short-answer': {
      if (answer.type !== 'short-answer') return false;
      return answer.text.length > 0;
    }
    case 'multiple-choice': {
      if (answer.type !== 'multiple-choice') return false;
      return answer.optionId.length > 0;
    }
    case 'match-table': {
      if (answer.type !== 'match-table') return false;
      return question.rows.every((row) => Boolean(answer.matches[row.id]));
    }
    case 'classify': {
      if (answer.type !== 'classify') return false;
      return question.items.every((item) => Boolean(answer.placements[item]));
    }
    case 'order-lines': {
      if (answer.type !== 'order-lines') return false;
      const expectedLen = question.acceptedOrders[0]?.length ?? question.lines.length;
      for (let i = 0; i < expectedLen; i++) {
        if (!answer.order[i]) return false;
      }
      return true;
    }
  }
}

export function formatVisibleWhitespace(value: string): string {
  return value.replace(/ /g, '␣').replace(/\t/g, '⇥');
}

export function gradeQuestion(
  question: ExamQuestion,
  answer: ExamAnswer | undefined
): QuestionGradeResult {
  const answered = isQuestionAnswered(question, answer);

  if (!answered || !answer) {
    return {
      questionId: question.id,
      isAnswered: false,
      isCorrect: false,
      score: 0,
      maxScore: 1,
      feedback: 'Not answered.',
    };
  }

  switch (question.type) {
    case 'short-answer': {
      if (answer.type !== 'short-answer') {
        return {
          questionId: question.id,
          isAnswered: false,
          isCorrect: false,
          score: 0,
          maxScore: 1,
          feedback: 'Invalid answer format.',
        };
      }
      const normalizedNewlines = answer.text.replace(/\r\n/g, '\n');

      let isCorrect = false;
      if (question.strictWhitespaceAndCase === false) {
        const cleanUser = normalizedNewlines
          .toLowerCase()
          .replace(/,/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        isCorrect = question.correctAnswers.some(
          (valid) =>
            valid.toLowerCase().replace(/,/g, ' ').replace(/\s+/g, ' ').trim() ===
            cleanUser
        );
      } else {
        // Strict exact match: case-sensitive, space-sensitive, tab-sensitive, newline-sensitive
        isCorrect = question.correctAnswers.some(
          (valid) => valid.replace(/\r\n/g, '\n') === normalizedNewlines
        );
      }

      return {
        questionId: question.id,
        isAnswered: true,
        isCorrect,
        score: isCorrect ? 1 : 0,
        maxScore: 1,
        feedback: isCorrect
          ? 'Exact match (spaces, tabs, and capitalization all match).'
          : 'Output does not match exactly. Check spaces (␣), tabs (⇥), newlines, and letter case.',
        expectedDisplay: question.correctAnswers[0],
      };
    }

    case 'multiple-choice': {
      if (answer.type !== 'multiple-choice') {
        return {
          questionId: question.id,
          isAnswered: false,
          isCorrect: false,
          score: 0,
          maxScore: 1,
          feedback: 'Invalid answer format.',
        };
      }
      const isCorrect = answer.optionId === question.correctOptionId;
      const correctOpt = question.options.find(
        (o) => o.id === question.correctOptionId
      );
      return {
        questionId: question.id,
        isAnswered: true,
        isCorrect,
        score: isCorrect ? 1 : 0,
        maxScore: 1,
        feedback: isCorrect
          ? 'Correct choice selected.'
          : `Incorrect. Correct option is ${correctOpt ? `${correctOpt.label} ${correctOpt.isCode ? '' : correctOpt.value}` : question.correctOptionId}.`,
        expectedDisplay: correctOpt
          ? `${correctOpt.label} ${correctOpt.value}`
          : question.correctOptionId,
      };
    }

    case 'drag-drop': {
      if (answer.type !== 'drag-drop') {
        return {
          questionId: question.id,
          isAnswered: false,
          isCorrect: false,
          score: 0,
          maxScore: 1,
          feedback: 'Invalid answer format.',
        };
      }
      const allCorrect = question.correctBlanks.every(
        (expected, idx) => (answer.blanks[idx] ?? '') === expected
      );
      return {
        questionId: question.id,
        isAnswered: true,
        isCorrect: allCorrect,
        score: allCorrect ? 1 : 0,
        maxScore: 1,
        feedback: allCorrect
          ? 'All blanks matched the expected C++ code.'
          : 'One or more blanks do not match.',
        expectedDisplay: question.correctBlanks
          .map((val, i) => `[${i + 1}] ${val}`)
          .join('  '),
      };
    }

    case 'match-table': {
      if (answer.type !== 'match-table') {
        return {
          questionId: question.id,
          isAnswered: false,
          isCorrect: false,
          score: 0,
          maxScore: 1,
          feedback: 'Invalid answer format.',
        };
      }
      const correctCount = question.rows.filter(
        (row) => answer.matches[row.id] === row.correctValue
      ).length;
      const allCorrect = correctCount === question.rows.length;
      return {
        questionId: question.id,
        isAnswered: true,
        isCorrect: allCorrect,
        score: allCorrect ? 1 : 0,
        maxScore: 1,
        feedback: allCorrect
          ? 'All rows matched correctly.'
          : `${correctCount} of ${question.rows.length} rows matched correctly.`,
        expectedDisplay: question.rows
          .map((r) => `${r.expression} → ${r.correctValue}`)
          .join('\n'),
      };
    }

    case 'classify': {
      if (answer.type !== 'classify') {
        return {
          questionId: question.id,
          isAnswered: false,
          isCorrect: false,
          score: 0,
          maxScore: 1,
          feedback: 'Invalid answer format.',
        };
      }
      const validSet = new Set(question.correctValid);
      const invalidSet = new Set(question.correctInvalid);
      const correctCount = question.items.filter((item) => {
        const p = answer.placements[item];
        return (p === 'valid' && validSet.has(item)) || (p === 'invalid' && invalidSet.has(item));
      }).length;
      const allCorrect = correctCount === question.items.length;
      return {
        questionId: question.id,
        isAnswered: true,
        isCorrect: allCorrect,
        score: allCorrect ? 1 : 0,
        maxScore: 1,
        feedback: allCorrect
          ? 'All identifiers classified correctly.'
          : `${correctCount} of ${question.items.length} identifiers classified correctly.`,
        expectedDisplay: `Valid: ${question.correctValid.join(', ')}\nInvalid: ${question.correctInvalid.join(', ')}`,
      };
    }

    case 'order-lines': {
      if (answer.type !== 'order-lines') {
        return {
          questionId: question.id,
          isAnswered: false,
          isCorrect: false,
          score: 0,
          maxScore: 1,
          feedback: 'Invalid answer format.',
        };
      }
      const userSeq = question.lines.map((_, idx) => answer.order[idx] ?? '');
      const allCorrect = question.acceptedOrders.some(
        (accepted) =>
          accepted.length === userSeq.length &&
          accepted.every((id, idx) => id === userSeq[idx])
      );
      return {
        questionId: question.id,
        isAnswered: true,
        isCorrect: allCorrect,
        score: allCorrect ? 1 : 0,
        maxScore: 1,
        feedback: allCorrect
          ? 'Program lines are in the exact right order.'
          : 'The line sequence is not quite right.',
        expectedDisplay: question.acceptedOrders[0].join(' → '),
      };
    }
  }
}

export function validateImportedQuestions(raw: unknown): ExamQuestion[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error('The JSON file must contain a non-empty array of questions.');
  }
  return raw as ExamQuestion[];
}
