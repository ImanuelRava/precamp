import { useState, type FormEvent } from 'react';
import { ArrowRight, AlertCircle, BookOpen } from 'lucide-react';
import { PAPER_LIST } from '../data/papers';
import { PaperMotif } from './PaperMotif';

const HERO_IMAGE = '/src/assets/images/hero_olympiad_geometry_1797754777277.jpg';

interface PortalViewProps {
  onAccessEmail: (email: string) => { ok: boolean; error?: string };
}

export function PortalView({ onAccessEmail }: PortalViewProps) {
  const [emailInput, setEmailInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = emailInput.trim();
    if (!cleaned) {
      setError('Please enter your registered student email address.');
      return;
    }
    const result = onAccessEmail(cleaned);
    if (!result.ok) {
      setError(
        result.error ??
          'We could not find that email in the SEAMO X Pre Camp list. Please check your spelling or contact your instructor.'
      );
    } else {
      setError(null);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-20 pt-10 md:px-10 md:pt-14">
      {/* Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-medium text-blue-700">
            SEAMO X Pre Camp · Diagnostic Platform
          </p>
          <h1 className="mt-3 text-balance text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[44px]">
            Personalized math worksheets built for each student.
          </h1>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-slate-600">
            Enter your registered email address to open your single assigned worksheet. After finishing, you will immediately receive a detailed report identifying the topics you should review before camp.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            noValidate
          >
            <label
              htmlFor="student-email-input"
              className="block text-sm font-semibold text-slate-900"
            >
              Student email address
            </label>
            <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
              <input
                id="student-email-input"
                type="email"
                autoComplete="email"
                placeholder="name@school.edu"
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  if (error) setError(null);
                }}
                className="min-h-[44px] flex-1 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Open Worksheet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <p className="mt-3.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
              Access is restricted strictly to the paper assigned to your email address.
            </p>
          </form>
        </div>

        {/* Visual Anchor */}
        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:min-h-[380px]">
            {!imgFailed ? (
              <img
                src={HERO_IMAGE}
                alt="Drafting compass, crystal triangular prism, and clean navy geometry construction lines on archival paper"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-slate-50 p-8 text-center">
                <BookOpen className="h-10 w-10 text-slate-400" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  SEAMO X Pre Camp Mathematics
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Non-interactive Paper A–F Reference */}
      <section id="papers" className="mt-20 border-t border-slate-200 pt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Paper tiers overview
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
              Each registered email unlocks only the single competition tier assigned to that student.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
            4–5 diagnostic topics per paper
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PAPER_LIST.map((paper) => (
            <div
              key={paper.code}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {paper.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500 tabular-nums">
                      {paper.grades} · {paper.questionCount} questions · Untimed
                    </p>
                  </div>
                  <PaperMotif paper={paper.code} />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {paper.description}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-xs text-slate-500">
                  {paper.topics.map((t) => t.name).join(' · ')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mt-20 border-t border-slate-200 pt-14">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          How Pre Camp diagnostics work
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
              01
            </p>
            <h3 className="mt-2 text-base font-semibold text-slate-900">
              Email-locked assignment
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Enter your registered email address to open your specific worksheet directly. Students cannot browse or switch into other papers.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
              02
            </p>
            <h3 className="mt-2 text-base font-semibold text-slate-900">
              Unique per-student ordering
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your email generates a unique variant code that arranges your open-ended questions independently within each difficulty tier.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
              03
            </p>
            <h3 className="mt-2 text-base font-semibold text-slate-900">
              Instant weak-area report
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Upon submission, you immediately see topic accuracy, priority weak areas ranked first, worked LaTeX solutions, and a printable PDF summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
