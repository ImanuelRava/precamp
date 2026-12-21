import { Fragment, useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: 'text'; value: string }
  | { type: 'inline'; value: string }
  | { type: 'display'; value: string };

function findClosingDelimiter(input: string, delim: '$' | '$$', start: number): number {
  let j = start;
  while (j < input.length) {
    if (input[j] === '\\' && input[j + 1] === '$') {
      j += 2;
      continue;
    }
    if (delim === '$$' && input[j] === '$' && input[j + 1] === '$') {
      return j;
    }
    if (delim === '$' && input[j] === '$') {
      return j;
    }
    j += 1;
  }
  return -1;
}

/**
 * Splits a string containing $...$ (inline LaTeX) and $$...$$ (display LaTeX)
 * into typed segments. Handles escaped dollar signs (\$) both outside and inside math.
 */
function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf) {
      segments.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display math: $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = findClosingDelimiter(input, '$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ type: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math: $...$
    if (input[i] === '$') {
      const end = findClosingDelimiter(input, '$', i + 1);
      if (end !== -1) {
        flushText();
        segments.push({ type: 'inline', value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    textBuf += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

export function formatUnitLatex(unit: string): string {
  switch (unit) {
    case 'cm':
      return '$\\text{cm}$';
    case 'cm²':
      return '$\\text{cm}^2$';
    case 'm':
      return '$\\text{m}$';
    case 'm²':
      return '$\\text{m}^2$';
    case '°':
      return '$^\\circ$';
    case '%':
      return '$\\%$';
    case 'L':
      return '$\\text{L}$';
    case '$':
      return '$\\$$';
    default:
      return `$\\text{${unit}}$`;
  }
}

export function MathText({ text, className = '' }: MathTextProps) {
  const segments = useMemo(() => parseMathSegments(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <Fragment key={idx}>{seg.value}</Fragment>;
        }
        const html = katex.renderToString(seg.value, {
          displayMode: seg.type === 'display',
          throwOnError: false,
          strict: 'ignore',
          output: 'htmlAndMathml',
        });
        if (seg.type === 'display') {
          return (
            <span
              key={idx}
              className="math-display my-2.5 block max-w-full overflow-visible text-center"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span
            key={idx}
            className="math-inline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
}
