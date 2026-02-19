interface ProgressBarProps {
  value: number;
}

export default function ProgressBar({value}: ProgressBarProps) {
  return (
    <div className="progress" aria-label={`Progression ${value}%`}>
      <div className="fill" style={{ width: `${value}%` }} />
    </div>
  );
}

