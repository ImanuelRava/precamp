import type { RenderedQuestion } from '../types';

/**
 * Normalizes a student's open-ended response for fair, deterministic grading.
 */
function normalizeRaw(input: string, unit?: string): string {
  let s = input
    .trim()
    .toLowerCase()
    .replace(/\u2212|\u2013|\u2014/g, '-') // unicode minus / en-dash -> ASCII hyphen
    .replace(/,/g, '') // thousands separator (e.g. 1,700 -> 1700)
    .replace(/\$/g, '') // strip stray LaTeX delimiters
    .replace(/\\sqrt\{([^}]+)\}/g, 'sqrt($1)')
    .replace(/√\s*\(([^)]+)\)/g, 'sqrt($1)')
    .replace(/√\s*([a-z0-9]+)/g, 'sqrt($1)')
    .replace(/sqrt\s*([0-9]+(?:\.[0-9]+)?)/g, 'sqrt($1)')
    .replace(/°|deg(?:rees?)?/g, '')
    .replace(/cm\^2|cm²/g, 'cm2')
    .replace(/\s+/g, ' ');

  if (unit) {
    const unitNorm = unit.toLowerCase().replace(/cm²/g, 'cm2').replace(/°/g, '').trim();
    if (unitNorm && s.endsWith(` ${unitNorm}`)) {
      s = s.slice(0, -(unitNorm.length + 1)).trim();
    } else if (unitNorm && s.endsWith(unitNorm) && s.length > unitNorm.length) {
      const candidate = s.slice(0, -unitNorm.length).trim();
      if (/^[-+]?[\d./()\s]+$/.test(candidate)) {
        s = candidate;
      }
    }
  }

  return s.replace(/\s*\/\s*/g, '/').trim();
}

/**
 * Parses a numeric value including integers, decimals, fractions (a/b),
 * mixed numbers (a b/c), and simple square roots (sqrt(n)).
 */
function parseNumericValue(norm: string): number | null {
  if (!norm) return null;

  // Plain integer or decimal
  if (/^[-+]?\d+(?:\.\d+)?$/.test(norm)) {
    const n = Number(norm);
    return Number.isFinite(n) ? n : null;
  }

  // Simple fraction a/b
  const fracMatch = norm.match(/^([-+]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
  }

  // Mixed number "a b/c"
  const mixedMatch = norm.match(/^([-+]?)(\d+)\s+(\d+)\/(\d+)$/);
  if (mixedMatch) {
    const sign = mixedMatch[1] === '-' ? -1 : 1;
    const whole = Number(mixedMatch[2]);
    const num = Number(mixedMatch[3]);
    const den = Number(mixedMatch[4]);
    if (den !== 0) {
      return sign * (whole + num / den);
    }
  }

  // sqrt(n)
  const sqrtMatch = norm.match(/^([-+]?)sqrt\((\d+(?:\.\d+)?)\)$/);
  if (sqrtMatch) {
    const sign = sqrtMatch[1] === '-' ? -1 : 1;
    const inner = Number(sqrtMatch[2]);
    if (inner >= 0) return sign * Math.sqrt(inner);
  }

  return null;
}

export function isOpenEndedCorrect(
  rawStudentInput: string,
  question: Pick<RenderedQuestion, 'acceptedAnswers' | 'unit'>
): boolean {
  const trimmed = rawStudentInput.trim();
  if (!trimmed) return false;

  const studentNorm = normalizeRaw(trimmed, question.unit);
  const studentCompact = studentNorm.replace(/\s+/g, '');
  const studentNum = parseNumericValue(studentNorm);

  for (const accepted of question.acceptedAnswers) {
    const accNorm = normalizeRaw(accepted, question.unit);
    const accCompact = accNorm.replace(/\s+/g, '');

    // Direct normalized string match
    if (studentNorm === accNorm || studentCompact === accCompact) {
      return true;
    }

    // Numeric / fraction / decimal / sqrt equivalence
    const accNum = parseNumericValue(accNorm);
    if (studentNum !== null && accNum !== null) {
      if (Math.abs(studentNum - accNum) < 1e-6) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Converts simple plain-text student input into a clean LaTeX preview string
 * (only when the input uses math notation like fractions, negatives, or sqrt).
 */
export function toMathPreviewLatex(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Fraction preview: -7/3 or 9/10
  const fracMatch = trimmed.match(/^([-\u2212]?)(\d+)\s*\/\s*(\d+)$/);
  if (fracMatch) {
    const sign = fracMatch[1] ? '-' : '';
    return `${sign}\\dfrac{${fracMatch[2]}}{${fracMatch[3]}}`;
  }

  // Square root preview: sqrt(57) or √57
  const sqrtMatch = trimmed.match(/^(?:sqrt\s*\(\s*(\d+)\s*\)|√\s*(\d+))$/i);
  if (sqrtMatch) {
    const inner = sqrtMatch[1] || sqrtMatch[2];
    return `\\sqrt{${inner}}`;
  }

  return null;
}
