import { ExpandIcon, GiftIcon, HouseIcon, MusicIcon, MusicOffIcon, ShrinkIcon } from '../Icons/Icons';
import './Hud.css';

export default function Hud({ giftCount, totalGifts, progress, musicOn, onToggleMusic, fullscreen, minimal = false }) {
  const percent = `${progress * 100}%`;

  return (
    <div className={`hud${minimal ? ' hud--minimal' : ''}`}>
      <div className="hud__glass hud__gifts" aria-label={`Seserahan ${giftCount} dari ${totalGifts}`}>
        <GiftIcon />
        <span>
          <b>{giftCount}</b>/{totalGifts}
        </span>
      </div>

      <div
        className="hud__glass hud__journey"
        role="progressbar"
        aria-label="Perjalanan ke rumah"
        aria-valuenow={Math.round(progress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span className="hud__path">
          <span className="hud__fill" style={{ width: percent }} />
          <span className="hud__walker" style={{ left: percent }} />
        </span>
        <HouseIcon />
      </div>

      <div className="hud__actions">
        {fullscreen.supported && (
          <button
            type="button"
            className="hud__glass hud__icon"
            onClick={fullscreen.toggle}
            aria-label={fullscreen.active ? 'Keluar layar penuh' : 'Layar penuh'}
          >
            {fullscreen.active ? <ShrinkIcon /> : <ExpandIcon />}
          </button>
        )}
        <button
          type="button"
          className="hud__glass hud__icon"
          onClick={onToggleMusic}
          aria-label={musicOn ? 'Matikan musik' : 'Nyalakan musik'}
          aria-pressed={!musicOn}
        >
          {musicOn ? <MusicIcon /> : <MusicOffIcon />}
        </button>
      </div>
    </div>
  );
}
