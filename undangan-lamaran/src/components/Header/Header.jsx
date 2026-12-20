import { INVITATION } from '../../data/invitation';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div>
        <p className="header__eyebrow">Undangan lamaran</p>
        <h1 className="header__title">
          {INVITATION.groom} <i>&amp;</i> {INVITATION.bride}
        </h1>
      </div>
      <p className="header__hint">Mainkan untuk membuka undangannya</p>
    </header>
  );
}
