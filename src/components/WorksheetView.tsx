import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Flag,
  Send,
  AlertTriangle,
} from 'lucide-react';
import { PAPER_MAP } from '../data/papers';
import { QuestionDiagram } from './QuestionDiagram';
import { MathText, formatUnitLatex } from './MathText';
import type { RenderedQuestion, StudentRecord } from '../types';
import { toMathPreviewLatex } from '../utils/answerCheck';
import { getVariantCode } from '../utils/personalization';

interface WorksheetViewProps {
  student: StudentRecord;
  questions: RenderedQuestion[];
  answers: Record<string, string>;
  flaggedIds: string[];
  currentIndex: number;
  onChangeAnswer: (questionId: string, value: string) => void;
  onClearAnswer: (questionId: string) => void;
  onToggleFlag: (questionId: string) => void;
  onChangeIndex: (index: number) => void;
  onSubmit: () => void;
  onExit: () => void;
}

export function WorksheetView({
  student,
  questions,
  answers,
  flaggedIds,
  currentIndex,
  onChangeAnswer,
  onClearAnswer,
  onToggleFlag,
  onChangeIndex,
  onSubmit,
  onExit,
}: WorksheetViewProps) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const paperMeta = PAPER_MAP[student.paper];
  const currentQuestion = questions[currentIndex];
  const currentValue = currentQuestion ? answers[currentQuestion.id] ?? '' : '';
  const hasAnswer = currentValue.trim().length > 0;
  const isFlagged = currentQuestion
    ? flaggedIds.includes(currentQuestion.id)
    : false;
  const answeredCount = questions.filter(
    (q) => (answers[q.id] ?? '').trim().length > 0
  ).length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedCount = flaggedIds.length;
  const flaggedSet = new Set(flaggedIds);

  const mathPreview = toMathPreviewLatex(currentValue);

  // Focus input smoothly when switching questions
  useEffect(() => {
    if (!showConfirmModal) {
      inputRef.current?.focus();
    }
  }, [currentIndex, showConfirmModal]);

  const handleInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (currentIndex < questions.length - 1) {
        onChangeIndex(currentIndex + 1);
      } else {
        setShowConfirmModal(true);
      }
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-8 md:px-10 md:py-10">
      {/* Slim Workspace Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Save & Exit
          </button>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span className="font-semibold text-slate-900">{student.name}</span>
          <span className="text-slate-500">
            {paperMeta.title} ({paperMeta.grades}) · Variant{' '}
            <span className="font-mono text-slate-700">
              {getVariantCode(student)}
            </span>
          </span>
        </div>

        <p className="text-xs font-medium text-slate-600 tabular-nums">
          Untimed · {answeredCount} of {questions.length} answered
        </p>
      </div>

      {/* Main Two-Zone Layout */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Question Stage */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            {/* Question Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-blue-700">{currentQuestion.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.difficulty}</span>
              </div>

              <button
                type="button"
                onClick={() => onToggleFlag(currentQuestion.id)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isFlagged
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <Flag
                  className="h-3.5 w-3.5"
                  fill={isFlagged ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {isFlagged ? 'Flagged' : 'Flag for review'}
              </button>
            </div>

            {/* Prompt */}
            <div className="mt-6 text-lg leading-relaxed font-medium text-slate-900 md:text-[19px]">
              <MathText text={currentQuestion.prompt} />
            </div>

            {/* Diagram when present */}
            {currentQuestion.diagramId && (
              <QuestionDiagram id={currentQuestion.diagramId} />
            )}

            {/* Open-Ended Answer Input */}
            <div className="mt-8 border-t border-slate-100 pt-6">
              <label
                htmlFor={`answer-input-${currentQuestion.id}`}
                className="block text-sm font-semibold text-slate-900"
              >
                Your final answer
              </label>

              <div className="mt-2.5 flex max-w-md items-stretch overflow-hidden rounded-xl border border-slate-300 bg-white transition-colors focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20">
                <input
                  ref={inputRef}
                  id={`answer-input-${currentQuestion.id}`}
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={currentQuestion.answerHint ?? 'Type your answer'}
                  value={currentValue}
                  onChange={(e) => onChangeAnswer(currentQuestion.id, e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  className="min-h-[52px] flex-1 bg-transparent px-4 font-mono text-lg text-slate-900 placeholder:font-sans placeholder:text-sm placeholder:text-slate-400 focus:outline-none"
                />
                {currentQuestion.unit && (
                  <span className="flex items-center border-l border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-600 shrink-0">
                    <MathText text={formatUnitLatex(currentQuestion.unit)} />
                  </span>
                )}
              </div>

              <div className="mt-2.5 flex min-h-[24px] flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {currentQuestion.answerHint ?? 'Enter your answer'} · Press Enter to continue
                </span>
                {mathPreview && (
                  <span className="inline-flex items-center gap-1.5 text-slate-700">
                    <span className="text-slate-400">Preview:</span>
                    <MathText text={`$${mathPreview}$`} className="text-sm font-medium" />
                  </span>
                )}
              </div>
            </div>

            {/* Stage Footer Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => onChangeIndex(currentIndex - 1)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                {hasAnswer && (
                  <button
                    type="button"
                    onClick={() => onClearAnswer(currentQuestion.id)}
                    className="text-xs font-medium text-slate-500 underline-offset-2 hover:text-slate-800 hover:underline whitespace-nowrap shrink-0"
                  >
                    Clear answer
                  </button>
                )}
              </div>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onChangeIndex(currentIndex + 1)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
                >
                  Next question
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(true)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Finish & Get Report
                </button>
              )}
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Fractions like <MathText text="$\dfrac{9}{10}$" /> (type <span className="font-mono">9/10</span>), decimals like <MathText text="$0.9$" />, and roots like <MathText text="$\sqrt{57}$" /> (type <span className="font-mono">sqrt(57)</span>) are graded automatically.
          </p>
        </div>

        {/* Right: Question Navigator & Submit Panel */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">
                Question navigator
              </h2>
              <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                {answeredCount}/{questions.length} answered
              </span>
            </div>

            {/* Subtle progress bar */}
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-blue-700 transition-transform duration-200 origin-left"
                style={{
                  transform: `scaleX(${
                    questions.length > 0 ? answeredCount / questions.length : 0
                  })`,
                }}
              />
            </div>

            {/* Grid of Question Numbers */}
            <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = (answers[q.id] ?? '').trim().length > 0;
                const qFlagged = flaggedSet.has(q.id);

                let styleClasses =
                  'border-slate-200 bg-white text-slate-700 hover:border-slate-400';
                if (isAnswered && qFlagged) {
                  styleClasses =
                    'border-amber-500 bg-amber-50 text-amber-900 font-semibold';
                } else if (isAnswered) {
                  styleClasses =
                    'border-slate-900 bg-slate-900 text-white font-semibold';
                } else if (qFlagged) {
                  styleClasses =
                    'border-amber-400 bg-amber-50 text-amber-800 font-semibold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-label={`Question ${idx + 1}${
                      isAnswered ? ', answered' : ', unanswered'
                    }${qFlagged ? ', flagged' : ''}`}
                    className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-xs tabular-nums transition-colors ${styleClasses} ${
                      isCurrent ? 'ring-2 ring-blue-600 ring-offset-2' : ''
                    }`}
                  >
                    {idx + 1}
                    {qFlagged && (
                      <Flag
                        className="absolute right-0.5 top-0.5 h-2.5 w-2.5 text-amber-600"
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explicit Legend */}
            <div className="mt-5 grid grid-cols-2 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-slate-900" aria-hidden="true" />
                <span>Answered ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded border border-slate-300 bg-white"
                  aria-hidden="true"
                />
                <span>Blank ({unansweredCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <Flag
                  className="h-3 w-3 text-amber-600"
                  fill="currentColor"
                  aria-hidden="true"
                />
                <span>Flagged ({flaggedCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded border border-blue-600 ring-1 ring-blue-600"
                  aria-hidden="true"
                />
                <span>Current (#{currentIndex + 1})</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit & View Report
            </button>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3
              id="submit-modal-title"
              className="text-lg font-bold text-slate-900"
            >
              Submit your worksheet?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your open-ended answers will be checked immediately and your topic-by-topic weak-area report will appear right away.
            </p>

            {(unansweredCount > 0 || flaggedCount > 0) && (
              <div className="mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
                {unansweredCount > 0 && (
                  <p className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      {unansweredCount} question{unansweredCount > 1 ? 's are' : ' is'}{' '}
                      still unanswered.
                    </span>
                  </p>
                )}
                {flaggedCount > 0 && (
                  <p className="flex items-center gap-2">
                    <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      {flaggedCount} question{flaggedCount > 1 ? 's are' : ' is'}{' '}
                      flagged for review.
                    </span>
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Keep working
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  onSubmit();
                }}
                className="min-h-[42px] rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Submit & Grade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
