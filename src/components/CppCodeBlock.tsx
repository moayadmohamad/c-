import React from 'react';

interface CppCodeBlockProps {
  code: string;
  blanks?: Record<number, string>;
  activeOption?: string | null;
  readOnly?: boolean;
  correctBlanks?: string[];
  showReview?: boolean;
  onDropBlank?: (blankIndex: number, value: string) => void;
  onBlankClick?: (blankIndex: number) => void;
}

const CPP_KEYWORDS = new Set([
  'using',
  'namespace',
  'int',
  'double',
  'float',
  'char',
  'bool',
  'void',
  'string',
  'if',
  'else',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'for',
  'while',
  'do',
  'return',
  'true',
  'false',
  'const',
]);

function renderHighlightedSegment(text: string, keyPrefix: string): React.ReactNode[] {
  const tokenRegex =
    /(#include\b|<[a-zA-Z0-9_.]+>|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\/.*$|\b(?:using|namespace|int|double|float|char|bool|void|string|if|else|switch|case|default|break|continue|for|while|do|return|true|false|const)\b)/gm;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenCounter = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    let className = 'text-slate-900';

    if (token === '#include') {
      className = 'text-blue-700 font-medium';
    } else if (token.startsWith('<') && token.endsWith('>')) {
      className = 'text-red-700';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      className = 'text-red-700';
    } else if (token.startsWith('//')) {
      className = 'text-slate-500 italic';
    } else if (CPP_KEYWORDS.has(token)) {
      className = 'text-blue-700 font-medium';
    }

    nodes.push(
      <span key={`${keyPrefix}-${tokenCounter++}`} className={className}>
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export const CppCodeBlock: React.FC<CppCodeBlockProps> = ({
  code,
  blanks = {},
  activeOption = null,
  readOnly = false,
  correctBlanks = [],
  showReview = false,
  onDropBlank,
  onBlankClick,
}) => {
  const [dragOverIdx, setDragOverIdx] = React.useState<number | null>(null);
  const lines = code.split('\n');

  const renderLine = (line: string, lineIdx: number) => {
    const blankRegex = /___BLANK_(\d+)___/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = blankRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          ...renderHighlightedSegment(
            line.slice(lastIndex, match.index),
            `l${lineIdx}-s${lastIndex}`
          )
        );
      }

      const blankIdx = Number(match[1]);
      const filledValue = blanks[blankIdx];
      const expectedValue = correctBlanks[blankIdx];
      const isDragOver = dragOverIdx === blankIdx;

      let blankStyle =
        'border-2 border-dashed border-slate-300 bg-slate-100/90 text-slate-400 shadow-inner';
      if (filledValue) {
        if (showReview && expectedValue !== undefined) {
          const isMatch = filledValue.trim() === expectedValue.trim();
          blankStyle = isMatch
            ? 'border border-emerald-600 bg-emerald-50 text-emerald-900 font-medium shadow-xs'
            : 'border border-red-600 bg-red-50 text-red-900 font-medium shadow-xs';
        } else {
          blankStyle =
            'border border-slate-400 bg-white text-slate-900 font-medium shadow-xs';
        }
      } else if (isDragOver) {
        blankStyle =
          'border-2 border-dashed border-blue-600 bg-blue-50 text-blue-700';
      } else if (activeOption && !readOnly) {
        blankStyle =
          'border-2 border-dashed border-orange-500 bg-orange-50/70 text-orange-700';
      }

      parts.push(
        <span
          key={`blank-${lineIdx}-${blankIdx}`}
          role={readOnly ? undefined : 'button'}
          tabIndex={readOnly ? undefined : 0}
          aria-label={
            filledValue
              ? `Blank ${blankIdx + 1}: ${filledValue}${readOnly ? '' : '. Click to clear'}`
              : `Blank ${blankIdx + 1}: empty drop zone`
          }
          draggable={Boolean(!readOnly && filledValue)}
          onDragStart={(e) => {
            if (readOnly || !filledValue) return;
            e.dataTransfer.setData('text/plain', filledValue);
            e.dataTransfer.setData('application/x-source-blank', String(blankIdx));
            e.dataTransfer.effectAllowed = 'move';
          }}
          onDragOver={(e) => {
            if (readOnly) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (dragOverIdx !== blankIdx) {
              setDragOverIdx(blankIdx);
            }
          }}
          onDragLeave={() => {
            if (dragOverIdx === blankIdx) {
              setDragOverIdx(null);
            }
          }}
          onDrop={(e) => {
            if (readOnly) return;
            e.preventDefault();
            setDragOverIdx(null);
            const droppedValue = e.dataTransfer.getData('text/plain');
            if (droppedValue && onDropBlank) {
              onDropBlank(blankIdx, droppedValue);
            }
          }}
          onClick={() => {
            if (!readOnly && onBlankClick) {
              onBlankClick(blankIdx);
            }
          }}
          onKeyDown={(e) => {
            if (!readOnly && onBlankClick && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onBlankClick(blankIdx);
            }
          }}
          className={`inline-flex min-w-[128px] min-h-[32px] items-center justify-center rounded-md px-3 py-0.5 mx-1 align-middle text-[14px] leading-6 transition-colors select-none ${
            readOnly ? 'cursor-default' : 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'
          } ${blankStyle}`}
        >
          {filledValue || (isDragOver ? 'Drop here' : '')}
        </span>
      );

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < line.length) {
      parts.push(
        ...renderHighlightedSegment(line.slice(lastIndex), `l${lineIdx}-end`)
      );
    }

    return parts.length > 0 ? parts : ' ';
  };

  return (
    <div className="rounded-md border border-slate-300 bg-slate-50 px-5 py-4 overflow-x-auto">
      <pre className="font-mono text-[14.5px] leading-[1.75] text-slate-900 whitespace-pre">
        {lines.map((line, idx) => (
          <div key={idx} className="min-h-[25px]">
            {renderLine(line, idx)}
          </div>
        ))}
      </pre>
    </div>
  );
};
