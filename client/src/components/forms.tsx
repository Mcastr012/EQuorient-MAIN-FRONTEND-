export function PrimaryButton({ title, disabled, onClick }: { title: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button className="btn btn-primary" disabled={disabled} onClick={onClick}>
      {title}
    </button>
  );
}

export function SecondaryButton({ title, disabled, onClick }: { title: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button className="btn btn-secondary" disabled={disabled} onClick={onClick}>
      {title}
    </button>
  );
}

export function OptionCard({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button className={`option-card ${selected ? 'selected' : ''}`} onClick={onClick}>
      {label}
    </button>
  );
}

export function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="select-field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function RatingSelector({ title, value, onChange }: { title: string; value: number; onChange: (value: number) => void }) {
  return (
    <div className="rating-selector">
      <p>{title}</p>
      <div className="rating-row">
        {[1, 2, 3, 4, 5].map((score) => (
          <button key={score} className={`rating-dot ${value === score ? 'selected' : ''}`} onClick={() => onChange(score)}>
            {score}
          </button>
        ))}
      </div>
    </div>
  );
}
