import { INVITATION } from '../../data/invitation';
import './TitleScreen.css';

/** Layar pembuka di atas pemandangan yang sudah bergerak. */
export default function TitleScreen({ onStart }) {
  return (
    <div className="title">
      <div className="title__content">
        <p className="title__eyebrow">Undangan Lamaran</p>
        <h1 className="title__names">
          {INVITATION.groom}
          <span className="title__amp">&amp;</span>
          {INVITATION.bride}
        </h1>
        <p className="title__date">{INVITATION.day}</p>
      </div>

      <div className="title__bottom">
        <button type="button" className="btn title__start" onClick={onStart} autoFocus>
          Mulai perjalanan
        </button>
        <p className="title__hint">
          <span className="title__hint--touch">Tahan ◀ ▶ untuk berjalan, tombol lompat di kanan bawah</span>
          <span className="title__hint--keys">Panah kiri/kanan untuk berjalan, spasi untuk melompat</span>
        </p>
      </div>
    </div>
  );
}
