export function StatusPill({ children, tone = "default" }) {
  return <span className={`state-pill state-pill-${tone}`}>{children}</span>;
}
