import { useCallback, useEffect, useState } from 'react';
import { BriefingView } from './components/BriefingView';
import { PortalView } from './components/PortalView';
import { ReportView } from './components/ReportView';
import { WorksheetView } from './components/WorksheetView';
import { EMBEDDED_ROSTER } from './data/roster';
import type {
  AppView,
  DiagnosticReport,
  RenderedQuestion,
  SavedSession,
  StudentRecord,
} from './types';
import {
  buildStudentWorksheet,
  clearSession,
  evaluateWorksheet,
  loadReport,
  loadSession,
  normalizeEmail,
  saveReport,
  saveSession,
} from './utils/personalization';

export default function App() {
  const [view, setView] = useState<AppView>('portal');
  const [activeStudent, setActiveStudent] = useState<StudentRecord | null>(null);
  const [questions, setQuestions] = useState<RenderedQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [startedAt, setStartedAt] = useState<string>('');
  const [savedSession, setSavedSession] = useState<SavedSession | null>(null);
  const [activeReport, setActiveReport] = useState<DiagnosticReport | null>(null);

  // Persist active worksheet progress whenever state changes
  useEffect(() => {
    if (view !== 'worksheet' || !activeStudent || questions.length === 0) return;
    const session: SavedSession = {
      email: normalizeEmail(activeStudent.email),
      paper: activeStudent.paper,
      questionIds: questions.map((q) => q.id),
      answers,
      flaggedIds,
      currentIndex,
      startedAt: startedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveSession(session);
  }, [
    view,
    activeStudent,
    questions,
    answers,
    flaggedIds,
    currentIndex,
    startedAt,
  ]);

  const handleAccessEmail = useCallback(
    (rawEmail: string): { ok: boolean; error?: string } => {
      const normalized = normalizeEmail(rawEmail);
      const match = EMBEDDED_ROSTER.find(
        (s) => normalizeEmail(s.email) === normalized
      );
      if (!match) {
        return {
          ok: false,
          error: `Email "${rawEmail.trim()}" is not registered for SEAMO X Pre Camp.`,
        };
      }

      const built = buildStudentWorksheet(match);
      const existingSession = loadSession(match.email);
      const validSession =
        existingSession &&
        existingSession.paper === match.paper &&
        existingSession.questionIds.length === built.length
          ? existingSession
          : null;
      const existingReport = loadReport(match.email);

      setActiveStudent(match);
      setQuestions(built);
      setSavedSession(validSession);
      setActiveReport(existingReport);
      setView('briefing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return { ok: true };
    },
    []
  );

  const handleStartFresh = useCallback(() => {
    if (!activeStudent) return;
    clearSession(activeStudent.email);
    const built = buildStudentWorksheet(activeStudent);
    setQuestions(built);
    setAnswers({});
    setFlaggedIds([]);
    setCurrentIndex(0);
    setStartedAt(new Date().toISOString());
    setSavedSession(null);
    setView('worksheet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeStudent]);

  const handleResume = useCallback(() => {
    if (!savedSession || !activeStudent) return;
    setAnswers(savedSession.answers);
    setFlaggedIds(savedSession.flaggedIds);
    setCurrentIndex(
      Math.min(
        Math.max(0, savedSession.currentIndex),
        Math.max(0, questions.length - 1)
      )
    );
    setStartedAt(savedSession.startedAt);
    setView('worksheet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeStudent, questions.length, savedSession]);

  const handleChangeAnswer = useCallback(
    (questionId: string, value: string) => {
      setAnswers((prev) => ({ ...prev, [questionId]: value }));
    },
    []
  );

  const handleClearAnswer = useCallback((questionId: string) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  }, []);

  const handleSubmitWorksheet = useCallback(() => {
    if (!activeStudent) return;
    const report = evaluateWorksheet(
      activeStudent,
      questions,
      answers,
      flaggedIds
    );
    saveReport(report);
    clearSession(activeStudent.email);
    setSavedSession(null);
    setActiveReport(report);
    setView('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeStudent, answers, flaggedIds, questions]);

  const handleExitWorksheet = useCallback(() => {
    if (activeStudent) {
      setSavedSession(loadSession(activeStudent.email));
    }
    setView('briefing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeStudent]);

  const handleSwitchStudent = useCallback(() => {
    setActiveStudent(null);
    setQuestions([]);
    setAnswers({});
    setFlaggedIds([]);
    setSavedSession(null);
    setActiveReport(null);
    setView('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goToPortalSection = (sectionId?: string) => {
    if (view !== 'portal') {
      handleSwitchStudent();
    }
    window.setTimeout(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 30);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F7F9] text-slate-900">
      {/* Exact 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => goToPortalSection()}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            SEAMO X Pre Camp
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
            aria-label="Primary"
          >
            <button
              type="button"
              onClick={() => goToPortalSection()}
              className={`transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 ${
                view === 'portal' ? 'text-slate-900' : ''
              }`}
            >
              Portal
            </button>
            <button
              type="button"
              onClick={() => goToPortalSection('papers')}
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Papers
            </button>
            <button
              type="button"
              onClick={() => goToPortalSection('how-it-works')}
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              How It Works
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                goToPortalSection();
                window.setTimeout(() => {
                  document.getElementById('student-email-input')?.focus();
                }, 120);
              }}
              className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              Access Worksheet
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'portal' && (
          <PortalView onAccessEmail={handleAccessEmail} />
        )}

        {view === 'briefing' && activeStudent && (
          <BriefingView
            student={activeStudent}
            questionCount={questions.length}
            savedSession={savedSession}
            previousReport={activeReport}
            onStartFresh={handleStartFresh}
            onResume={handleResume}
            onViewReport={() => {
              setView('report');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSwitchStudent={handleSwitchStudent}
          />
        )}

        {view === 'worksheet' && activeStudent && (
          <WorksheetView
            student={activeStudent}
            questions={questions}
            answers={answers}
            flaggedIds={flaggedIds}
            currentIndex={currentIndex}
            onChangeAnswer={handleChangeAnswer}
            onClearAnswer={handleClearAnswer}
            onToggleFlag={handleToggleFlag}
            onChangeIndex={setCurrentIndex}
            onSubmit={handleSubmitWorksheet}
            onExit={handleExitWorksheet}
          />
        )}

        {view === 'report' && activeReport && (
          <ReportView
            report={activeReport}
            onRetake={handleStartFresh}
            onSwitchStudent={handleSwitchStudent}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-slate-500 md:px-10">
          <p>SEAMO X Pre Camp · Online Diagnostic Worksheets (Papers A–F)</p>
          <p>Authorized student email required for access</p>
        </div>
      </footer>
    </div>
  );
}
