import { PAPER_MAP, getTopicAdvice } from '../data/papers';
import { QUESTION_BANK } from '../data/questions';
import type {
  DiagnosticReport,
  Question,
  RenderedQuestion,
  SavedSession,
  StudentRecord,
  TopicDiagnostic,
} from '../types';
import { isOpenEndedCorrect } from './answerCheck';

const SESSION_PREFIX = 'seamo_x_session_v19_';
const REPORT_PREFIX = 'seamo_x_report_v19_';

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** Simple deterministic string hash (FNV-1a 32-bit) */
export function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Deterministic PRNG (Mulberry32) */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates a short human-readable variant code uniquely tied to a student email + paper
 * (e.g., "C-48F2") so organizers can distinguish each student's question order.
 */
export function getVariantCode(student: StudentRecord): string {
  const seed = hashString(`${normalizeEmail(student.email)}:${student.paper}`);
  const hex = seed.toString(16).toUpperCase().padStart(8, '0').slice(0, 4);
  return `${student.paper}-${hex}`;
}

/**
 * Builds the student-specific open-ended worksheet for a given student record.
 * - Uses `customQuestionIds` if provided.
 * - Otherwise takes all questions for `student.paper` and deterministically shuffles
 *   question order within difficulty tiers using a seed derived from the student's email.
 */
export function buildStudentWorksheet(student: StudentRecord): RenderedQuestion[] {
  const normalized = normalizeEmail(student.email);
  const seed = hashString(`${normalized}:seamo-x:${student.paper}`);
  const rng = createRng(seed);

  let selectedQuestions: Question[];
  if (student.customQuestionIds && student.customQuestionIds.length > 0) {
    const lookup = new Map(QUESTION_BANK.map((q) => [q.id, q]));
    selectedQuestions = student.customQuestionIds
      .map((id) => lookup.get(id))
      .filter((q): q is Question => Boolean(q));
  } else {
    const pool = QUESTION_BANK.filter((q) => q.paper === student.paper);
    const foundation = deterministicShuffle(
      pool.filter((q) => q.difficulty === 'Foundation'),
      rng
    );
    const intermediate = deterministicShuffle(
      pool.filter((q) => q.difficulty === 'Intermediate'),
      rng
    );
    const challenge = deterministicShuffle(
      pool.filter((q) => q.difficulty === 'Challenge'),
      rng
    );
    selectedQuestions = [...foundation, ...intermediate, ...challenge];
  }

  return selectedQuestions.map((q) => ({
    id: q.id,
    paper: q.paper,
    topic: q.topic,
    difficulty: q.difficulty,
    prompt: q.prompt,
    answer: q.answer,
    acceptedAnswers: q.acceptedAnswers,
    unit: q.unit,
    answerHint: q.answerHint,
    solution: q.solution,
    diagramId: q.diagramId,
  }));
}

export function evaluateWorksheet(
  student: StudentRecord,
  questions: RenderedQuestion[],
  answers: Record<string, string>,
  flaggedIds: string[]
): DiagnosticReport {
  const paperMeta = PAPER_MAP[student.paper];
  const flaggedSet = new Set(flaggedIds);

  const topicStats = new Map<
    string,
    { correct: number; total: number; unanswered: number }
  >();

  for (const t of paperMeta.topics) {
    topicStats.set(t.name, { correct: 0, total: 0, unanswered: 0 });
  }

  let score = 0;
  let unansweredCount = 0;

  const reviewItems = questions.map((question, idx) => {
    const studentAnswer = (answers[question.id] ?? '').trim();
    const isBlank = studentAnswer.length === 0;
    const isCorrect = !isBlank && isOpenEndedCorrect(studentAnswer, question);

    if (isCorrect) score += 1;
    if (isBlank) unansweredCount += 1;

    const existing = topicStats.get(question.topic) ?? {
      correct: 0,
      total: 0,
      unanswered: 0,
    };
    existing.total += 1;
    if (isCorrect) existing.correct += 1;
    if (isBlank) existing.unanswered += 1;
    topicStats.set(question.topic, existing);

    return {
      number: idx + 1,
      question,
      studentAnswer,
      isCorrect,
      isFlagged: flaggedSet.has(question.id),
    };
  });

  const topicBreakdown: TopicDiagnostic[] = Array.from(topicStats.entries())
    .filter(([, stats]) => stats.total > 0)
    .map(([topic, stats]) => {
      const accuracy = Math.round((stats.correct / stats.total) * 100);
      let status: TopicDiagnostic['status'] = 'Mastered';
      if (accuracy < 60) {
        status = 'Needs Focus';
      } else if (accuracy < 85) {
        status = 'Developing';
      }
      return {
        topic,
        correct: stats.correct,
        total: stats.total,
        unanswered: stats.unanswered,
        accuracy,
        status,
        focusAdvice: getTopicAdvice(student.paper, topic),
      };
    });

  const weakestTopics = [...topicBreakdown]
    .sort((a, b) => a.accuracy - b.accuracy || b.total - b.correct - (a.total - a.correct))
    .filter((t) => t.accuracy < 100);

  const totalQuestions = questions.length;
  const accuracy =
    totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  return {
    attemptId: `${getVariantCode(student)}-${Date.now().toString(36).toUpperCase()}`,
    email: normalizeEmail(student.email),
    studentName: student.name,
    grade: student.grade,
    paper: student.paper,
    paperTitle: paperMeta.title,
    gradesBand: paperMeta.grades,
    submittedAt: new Date().toISOString(),
    score,
    totalQuestions,
    accuracy,
    unansweredCount,
    weakestTopics,
    topicBreakdown,
    reviewItems,
    variantCode: getVariantCode(student),
  };
}

/* ---------- Session & Report Local Persistence ---------- */

export function saveSession(session: SavedSession): void {
  try {
    window.localStorage.setItem(
      `${SESSION_PREFIX}${normalizeEmail(session.email)}`,
      JSON.stringify(session)
    );
  } catch {
    // Ignore storage quota issues
  }
}

export function loadSession(email: string): SavedSession | null {
  try {
    const raw = window.localStorage.getItem(
      `${SESSION_PREFIX}${normalizeEmail(email)}`
    );
    if (!raw) return null;
    return JSON.parse(raw) as SavedSession;
  } catch {
    return null;
  }
}

export function clearSession(email: string): void {
  try {
    window.localStorage.removeItem(
      `${SESSION_PREFIX}${normalizeEmail(email)}`
    );
  } catch {
    // Ignore
  }
}

export function saveReport(report: DiagnosticReport): void {
  try {
    window.localStorage.setItem(
      `${REPORT_PREFIX}${normalizeEmail(report.email)}`,
      JSON.stringify(report)
    );
  } catch {
    // Ignore
  }
}

export function loadReport(email: string): DiagnosticReport | null {
  try {
    const raw = window.localStorage.getItem(
      `${REPORT_PREFIX}${normalizeEmail(email)}`
    );
    if (!raw) return null;
    return JSON.parse(raw) as DiagnosticReport;
  } catch {
    return null;
  }
}
