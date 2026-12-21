import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  Flag,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QuestionDiagram } from './QuestionDiagram';
import { MathText, formatUnitLatex } from './MathText';
import { toMathPreviewLatex } from '../utils/answerCheck';
import type { DiagnosticReport } from '../types';

type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'flagged';

interface ReportViewProps {
  report: DiagnosticReport;
  onRetake: () => void;
  onSwitchStudent: () => void;
}

export function ReportView({
  report,
  onRetake,
  onSwitchStudent,
}: ReportViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [copied, setCopied] = useState(false);

  const primaryWeakTopics = useMemo(
    () => report.topicBreakdown.filter((t) => t.status === 'Needs Focus'),
    [report.topicBreakdown]
  );

  const lowestTopic = report.weakestTopics[0] ?? null;

  const filteredItems = useMemo(() => {
    return report.reviewItems.filter((item) => {
      if (filter === 'incorrect') return !item.isCorrect;
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'flagged') return item.isFlagged;
      return true;
    });
  }, [filter, report.reviewItems]);

  const handleCopySummary = async () => {
    const lines = [
      `SEAMO X Pre Camp — Diagnostic Report`,
      `Student: ${report.studentName} (${report.email})`,
      `Level: ${report.paperTitle} (${report.gradesBand}) · ${report.grade}`,
      `Variant: ${report.variantCode}`,
      `Score: ${report.score}/${report.totalQuestions} (${report.accuracy}%)`,
      ``,
      `Topic Breakdown:`,
      ...report.topicBreakdown.map(
        (t) => `- ${t.topic}: ${t.correct}/${t.total} (${t.accuracy}%) [${t.status}]`
      ),
      ``,
      lowestTopic
        ? `Priority Area to Review: ${lowestTopic.topic} — ${lowestTopic.focusAdvice}`
        : `Result: All diagnostic topics mastered at 100%.`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const formattedDate = new Date(report.submittedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const incorrectCount = report.totalQuestions - report.score;
  const flaggedCount = report.reviewItems.filter((i) => i.isFlagged).length;

  return (
    <div className="mx-auto max-w-[1040px] px-6 py-10 md:px-10 md:py-12">
      {/* Top Actions Bar */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onSwitchStudent}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to portal
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Summary
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print / Save PDF
          </button>
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Retake Paper
          </button>
        </div>
      </div>

      {/* Report Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 print-break-inside-avoid">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <p className="text-xs font-medium text-blue-700">
              SEAMO X Pre Camp · Diagnostic Report
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {report.studentName}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {report.email} · {report.grade} · {report.paperTitle} (
              {report.gradesBand}) · Variant{' '}
              <span className="font-mono text-slate-800">{report.variantCode}</span>
            </p>
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            Completed {formattedDate}
          </p>
        </div>

        {/* 3-Column Summary Strip */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Total score</p>
            <p className="mt-1 font-mono text-3xl font-semibold text-slate-900 tabular-nums">
              {report.score}
              <span className="text-lg font-normal text-slate-400">
                /{report.totalQuestions}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Overall accuracy</p>
            <p className="mt-1 font-mono text-3xl font-semibold text-slate-900 tabular-nums">
              {report.accuracy}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Primary focus area</p>
            <p
              className={`mt-1.5 text-base font-semibold leading-snug ${
                lowestTopic ? 'text-red-700' : 'text-emerald-700'
              }`}
            >
              {lowestTopic
                ? `${lowestTopic.topic} (${lowestTopic.accuracy}%)`
                : 'No weak areas detected'}
            </p>
          </div>
        </div>
      </section>

      {/* Weak Area Diagnosis Spotlight */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 print-break-inside-avoid">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          Where to focus before camp
        </h2>

        {report.weakestTopics.length === 0 ? (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">Strong performance across every topic</p>
              <p className="mt-1 text-emerald-800">
                You answered every question correctly on {report.paperTitle}. Keep your speed sharp with timed mixed sets before SEAMO X Pre Camp begins.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <p className="text-sm text-slate-600">
              {primaryWeakTopics.length > 0
                ? `You have ${primaryWeakTopics.length} priority weak area${
                    primaryWeakTopics.length > 1 ? 's' : ''
                  } below 60% accuracy. Start your Pre Camp revision with the topics listed first.`
                : 'You have no critical weak areas below 60%. Review the missed questions below to close the remaining gaps toward mastery.'}
            </p>

            <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
              {report.weakestTopics.map((topic, idx) => {
                const isWeak = topic.status === 'Needs Focus';
                return (
                  <div key={topic.topic} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          {idx + 1}.
                        </span>
                        <h3 className="text-base font-semibold text-slate-900">
                          {topic.topic}
                        </h3>
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium ${
                            isWeak ? 'text-red-700' : 'text-amber-700'
                          }`}
                        >
                          {isWeak ? (
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {topic.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {topic.focusAdvice}
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {topic.correct}/{topic.total} correct
                      </p>
                      <p className="font-mono text-xs text-slate-500 tabular-nums">
                        {topic.accuracy}% accuracy
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Topic-by-Topic Breakdown Chart + Table */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 print-break-inside-avoid">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          Topic-by-topic breakdown
        </h2>

        <div className="mt-5 space-y-5">
          {report.topicBreakdown.map((topic) => {
            const barColor =
              topic.status === 'Mastered'
                ? 'bg-emerald-600'
                : topic.status === 'Developing'
                ? 'bg-amber-500'
                : 'bg-red-600';

            const statusColor =
              topic.status === 'Mastered'
                ? 'text-emerald-700'
                : topic.status === 'Developing'
                ? 'text-amber-700'
                : 'text-red-700';

            return (
              <div key={topic.topic}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">
                      {topic.topic}
                    </span>
                    <span className={`inline-flex items-center gap-1 text-xs font-medium ${statusColor}`}>
                      {topic.status === 'Mastered' && (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {topic.status === 'Developing' && (
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {topic.status === 'Needs Focus' && (
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {topic.status}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                    {topic.correct}/{topic.total} ({topic.accuracy}%)
                    {topic.unanswered > 0 ? ` · ${topic.unanswered} blank` : ''}
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${barColor} transition-all duration-300`}
                    style={{ width: `${Math.max(topic.accuracy, 2)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Question-by-Question Review */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Worked solutions & item review
          </h2>

          {/* Interactive Filter Segmented Control */}
          <div className="no-print flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'all', label: `All (${report.totalQuestions})` },
                { id: 'incorrect', label: `Incorrect (${incorrectCount})` },
                { id: 'correct', label: `Correct (${report.score})` },
                { id: 'flagged', label: `Flagged (${flaggedCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-2 divide-y divide-slate-200">
          {filteredItems.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No questions match this filter.
            </p>
          ) : (
            filteredItems.map((item) => {
              const hasStudentAnswer = item.studentAnswer.trim().length > 0;

              return (
                <article
                  key={item.question.id}
                  className="py-6 print-break-inside-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 text-slate-500">
                      <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        Q{item.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.question.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.question.difficulty}</span>
                      {item.isFlagged && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                            <Flag className="h-3 w-3" fill="currentColor" aria-hidden="true" />
                            Flagged
                          </span>
                        </>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 font-medium ${
                        item.isCorrect ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {item.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Correct
                        </>
                      ) : hasStudentAnswer ? (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          Incorrect
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                          Unanswered
                        </>
                      )}
                    </span>
                  </div>

                  <div className="mt-3 text-base font-medium leading-relaxed text-slate-900">
                    <MathText text={item.question.prompt} />
                  </div>

                  {item.question.diagramId && (
                    <QuestionDiagram id={item.question.diagramId} />
                  )}

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm">
                    <div className="rounded-lg bg-slate-50 px-3.5 py-2.5">
                      <span className="text-xs text-slate-500">Your answer: </span>
                      <span
                        className={`font-mono font-medium ${
                          item.isCorrect
                            ? 'text-emerald-800'
                            : hasStudentAnswer
                            ? 'text-red-800'
                            : 'font-sans text-slate-600'
                        }`}
                      >
                        {hasStudentAnswer ? (
                          (() => {
                            const preview = toMathPreviewLatex(item.studentAnswer);
                            const numericMatch = /^-?\d+(?:\.\d+)?$/.test(item.studentAnswer.trim());
                            const mathDisplay = preview
                              ? preview
                              : numericMatch
                              ? item.studentAnswer.trim()
                              : null;
                            return (
                              <>
                                {mathDisplay ? (
                                  <MathText text={`$${mathDisplay}$`} />
                                ) : (
                                  item.studentAnswer
                                )}
                                {item.question.unit ? (
                                  <>
                                    {' '}
                                    <MathText text={formatUnitLatex(item.question.unit)} />
                                  </>
                                ) : null}
                              </>
                            );
                          })()
                        ) : (
                          'No answer entered'
                        )}
                      </span>
                    </div>
                    <div className="rounded-lg bg-emerald-50/70 px-3.5 py-2.5">
                      <span className="text-xs text-emerald-700">Correct answer: </span>
                      <span className="font-semibold text-emerald-900">
                        <MathText text={item.question.answer} />
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 text-sm leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-800">Solution: </span>
                    <MathText text={item.question.solution} />
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
