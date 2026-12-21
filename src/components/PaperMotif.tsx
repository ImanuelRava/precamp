import type { PaperCode } from '../types';

interface PaperMotifProps {
  paper: PaperCode;
}

/** Minimal geometric vector emblems distinguishing Papers A through F */
export function PaperMotif({ paper }: PaperMotifProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-8 w-8 shrink-0 text-slate-700"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      {paper === 'A' && (
        <>
          <circle cx="18" cy="11" r="2.2" />
          <circle cx="12.5" cy="20" r="2.2" />
          <circle cx="23.5" cy="20" r="2.2" />
          <circle cx="7" cy="29" r="2.2" />
          <circle cx="18" cy="29" r="2.2" />
          <circle cx="29" cy="29" r="2.2" />
        </>
      )}
      {paper === 'B' && (
        <>
          <rect x="6" y="6" width="24" height="24" rx="2" />
          <line x1="18" y1="6" x2="18" y2="30" />
          <line x1="6" y1="18" x2="30" y2="18" />
        </>
      )}
      {paper === 'C' && (
        <>
          <rect x="6" y="6" width="24" height="24" rx="2" />
          <polygon points="6,30 18,6 30,18" strokeOpacity="0.85" />
        </>
      )}
      {paper === 'D' && (
        <>
          <circle cx="18" cy="18" r="12" />
          <polygon points="18,6 28.4,24 7.6,24" />
        </>
      )}
      {paper === 'E' && (
        <>
          <circle cx="18" cy="18" r="12" />
          <rect x="9.5" y="9.5" width="17" height="17" />
          <line x1="9.5" y1="26.5" x2="26.5" y2="9.5" strokeDasharray="2 2" />
        </>
      )}
      {paper === 'F' && (
        <>
          <polygon points="18,5 29.5,11.5 29.5,24.5 18,31 6.5,24.5 6.5,11.5" />
          <line x1="18" y1="5" x2="18" y2="31" strokeOpacity="0.5" />
          <line x1="6.5" y1="11.5" x2="29.5" y2="24.5" strokeOpacity="0.5" />
          <line x1="29.5" y1="11.5" x2="6.5" y2="24.5" strokeOpacity="0.5" />
        </>
      )}
    </svg>
  );
}
