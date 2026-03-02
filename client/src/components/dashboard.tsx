import type { ReactNode } from 'react'; //MAIN MC

export function DashboardLayout({
  children,
  topLogo,
  bottomCTA,
  onStart,
  onSettings,
  onLogout,
  logo
}: {
  children: ReactNode;
  topLogo?: boolean;
  bottomCTA?: boolean;
  onStart: () => void;
  onSettings: () => void;
  onLogout: () => void;
  logo: ReactNode;
}) {
  return (
    <div className="dashboard-layout">
      <div className="page-scroll">
        {topLogo ? logo : null}
        {children}
      </div>

      {bottomCTA ? (
        <div className="dashboard-footer">
          <div className="dashboard-footer-links">
            <button onClick={onLogout}>Log Out</button>
            <button onClick={onSettings}>Settings</button>
          </div>

          <button className="plus-cta" onClick={onStart} aria-label="Start New Session">
            <span>+</span>
          </button>

          <p>Start New Session</p>
        </div>
      ) : null}
    </div>
  );
}

export function TrendIndicator({
  title,
  icon,
  onClick,
  active
}: {
  title: string;
  icon: string;
  onClick?: () => void;
  active?: boolean;
}) {
  return <TrendIndicatorButton title={title} icon={icon} onClick={onClick} active={active} />;
}

export function TrendIndicatorButton({
  title,
  icon,
  onClick,
  active
}: {
  title: string;
  icon: string;
  onClick?: () => void;
  active?: boolean;
}) {
  const className = `trend-indicator ${active ? 'active' : ''}`;

  if (onClick) {
    return (
      <button className={className} onClick={onClick}>
        <span>{title}</span>
        <span className="trend-icon">{icon}</span>
      </button>
    );
  }

  return (
    <div className={className}>
      <span>{title}</span>
      <span className="trend-icon">{icon}</span>
    </div>
  );
}

export function SessionRow({
  date,
  focus,
  outcome,
  shaded,
  onClick
}: {
  date: string;
  focus: string;
  outcome: string;
  shaded?: boolean;
  onClick?: () => void;
}) {
  const row = (
    <>
      <span>{date}</span>
      <div>
        <p>Focus: {focus}</p>
        <p>Outcome: {outcome}</p>
      </div>
      <span>›</span>
    </>
  );

  if (onClick) {
    return (
      <button className={`session-row ${shaded ? 'shaded' : ''}`} onClick={onClick}>
        {row}
      </button>
    );
  }

  return (
    <div className={`session-row ${shaded ? 'shaded' : ''}`}>
      {row}
    </div>
  );
}
