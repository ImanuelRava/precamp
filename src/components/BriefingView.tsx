import { ArrowLeft, ArrowRight, FileCheck2, RotateCcw } from 'lucide-react';
import { PAPER_MAP } from '../data/papers';
import { PaperMotif } from './PaperMotif';
import type { DiagnosticReport, SavedSession, StudentRecord } from '../types';
import { getVariantCode } from '../utils/personalization';

interface BriefingViewProps {
  student: StudentRecord;
  questionCount: number;
  savedSession: SavedSession | null;
  previousReport: DiagnosticReport | null;
  onStartFresh: () => void;
  onResume: () => void;
  onViewReport: () => void;
  onSwitchStudent: () => void;
}

export function BriefingView({
  student,
  questionCount,
  savedSession,
  previousReport,
  onStartFresh,
  onResume,
  onViewReport,
  onSwitchStudent,
}: BriefingViewProps) {
  const paperMeta = PAPER_MAP[student.paper];
  const variantCode = getVariantCode(student);
  const answeredInSession = savedSession
    ? Object.values(savedSession.answers).filter((v) => v.trim().length > 0).length
    : 0;

  return (
    <div className="mx-auto max-w-[820px] px-6 py-12 md:px-10 md:py-16">
      <button
        type="button"
        onClick={onSwitchStudent}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Use another email
      </button>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-7 md:p-9">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-slate-200 pb-6">
          <div>
            <p className="text-xs font-medium text-blue-700">
              Assigned worksheet confirmed
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome, {student.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {student.email} · {student.grade}
              {student.cohort ? ` · ${student.cohort}` : ''}
            </p>
          </div>
          <PaperMotif paper={student.paper} />
        </div>

        {/* Assignment Specifications */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Assigned paper</p>
            <p className="mt-1 text-base font-semibold text-slate-900">
              {paperMeta.title} ({paperMeta.grades})
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Questions</p>
            <p className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
              {questionCount} items · Untimed
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Student variant</p>
            <p className="mt-1 font-mono text-base font-semibold text-blue-700 tabular-nums">
              {variantCode}
            </p>
          </div>
        </div>

        {/* Topics Assessed */}
        <div className="mt-7 border-t border-slate-100 pt-6">
          <h2 className="text-sm font-semibold text-slate-900">
            Diagnostic areas covered in your report
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {paperMeta.topics.map((topic, idx) => (
              <div
                key={topic.name}
                className="flex items-baseline gap-2.5 text-sm text-slate-700"
              >
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{topic.name}</span>
              </div>
            ))}
          </div>
        </div>

        {student.note && (
          <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <span className="font-semibold text-slate-900">Instructor note: </span>
            {student.note}
          </div>
        )}

        {/* Progress / Previous Report Banners */}
        {savedSession && answeredInSession > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-900">
            <span className="tabular-nums">
              Saved progress: {answeredInSession} of {questionCount} answered
            </span>
          </div>
        )}

        {previousReport && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-900">
            <div className="inline-flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                Last completed attempt: {previousReport.score}/{previousReport.totalQuestions} (
                {previousReport.accuracy}%)
              </span>
            </div>
            <button
              type="button"
              onClick={onViewReport}
              className="font-semibold text-emerald-800 underline-offset-2 hover:underline whitespace-nowrap shrink-0"
            >
              View Diagnostic Report
            </button>
          </div>
        )}

        {/* Primary Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
          {savedSession ? (
            <>
              <button
                type="button"
                onClick={onResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                Resume Worksheet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onStartFresh}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Restart From Beginning
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onStartFresh}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              {previousReport ? 'Retake Worksheet' : 'Start Worksheet'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-slate-500">
        Your answers save automatically in this browser as you work.
      </p>
    </div>
  );
}
