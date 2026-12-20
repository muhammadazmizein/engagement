import { useCountdown } from '../../hooks/useCountdown';

const UNITS = [
  ['days', 'Hari'],
  ['hours', 'Jam'],
  ['minutes', 'Menit'],
  ['seconds', 'Detik'],
];

export default function Countdown({ target }) {
  const time = useCountdown(target);

  if (time.done) return <p className="countdown__done">Hari bahagia telah tiba. Terima kasih atas doanya!</p>;

  return (
    <div className="countdown" role="timer" aria-label="Hitung mundur menuju acara">
      {UNITS.map(([key, label]) => (
        <div key={key} className="countdown__cell">
          <strong>{String(time[key]).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
