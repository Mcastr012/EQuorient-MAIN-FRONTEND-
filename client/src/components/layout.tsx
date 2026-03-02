import type { ReactNode } from 'react';

export function PageContainer({ children, showLogo, showWordmark }: { children: ReactNode; showLogo?: boolean; showWordmark?: boolean }) {
  return (
    <div className="page-container">
      <div className="page-scroll">
        {showLogo ? <EQLogoSimple showWordmark={showWordmark} compact /> : null}
        {children}
      </div>
    </div>
  );
}

export function EQLogoSimple({ showWordmark = false, compact = false }: { showWordmark?: boolean; compact?: boolean }) {
  if (showWordmark) {
    return <img className={`eq-logo-wordmark ${compact ? 'compact' : ''}`} src="/assets/eq_logo_wordmark.png" alt="EQuorient" />;
  }

  return <img className={`eq-logo-mark ${compact ? 'compact' : ''}`} src="/assets/eq_logo_mark.png" alt="EQuorient" />;
}

export function ContextHeader({ mode, goal }: { mode: string; goal: string }) {
  return (
    <div className="context-header">
      <p>Mode: {mode}</p>
      <p>Goal: {goal}</p>
    </div>
  );
}

export function ProgressHeader({ step, total }: { step: number; total: number }) {
  const progress = Math.max(0, Math.min(1, step / Math.max(1, total)));
  return (
    <div className="progress-header">
      <p>EQuorient Onboarding Progress</p>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress * 100}%` }} />
      </div>
    </div>
  );
}

export function SoftCard({ children }: { children: ReactNode }) {
  return <div className="soft-card">{children}</div>;
}
