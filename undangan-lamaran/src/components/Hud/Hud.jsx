import './Hud.css';

export default function Hud({ giftCount, totalGifts, progress, musicOn, onToggleMusic }) {
  const percent = `${progress * 100}%`;

  return (
    <div className="hud">
      <span className="hud__pill">
        Seserahan {giftCount}/{totalGifts}
      </span>

      <span className="hud__pill hud__track">
        <span className="hud__bar" role="progressbar" aria-label="Jarak ke rumah" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <span className="hud__fill" style={{ width: percent }} />
          <span className="hud__dot" style={{ left: percent }} />
        </span>
        <span>Rumah</span>
      </span>

      <button
        type="button"
        className="hud__pill hud__mute"
        onClick={onToggleMusic}
        aria-label="Musik nyala/mati"
        aria-pressed={!musicOn}
      >
        {musicOn ? '♪' : '×'}
      </button>
    </div>
  );
}
