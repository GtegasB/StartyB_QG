export function ProgressBar({ label, value }) {
  return (
    <div className="progress-block" aria-label={label ?? "Progresso"}>
      {label ? (
        <div className="progress-copy">
          <span>{label}</span>
          <strong>{value}%</strong>
        </div>
      ) : null}
      <div className="progress-track" aria-hidden="true">
        <span className="progress-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
