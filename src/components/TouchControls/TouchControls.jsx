import { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, JumpIcon } from '../Icons/Icons';
import './TouchControls.css';

/** Tombol yang aktif selama ditahan. */
function HoldButton({ label, className, onPress, onRelease, children }) {
  const [pressed, setPressed] = useState(false);

  const down = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    onPress();
    setPressed(true);
  };
  const up = () => {
    onRelease?.();
    setPressed(false);
  };

  return (
    <button
      type="button"
      className={`touch__btn ${className ?? ''}${pressed ? ' is-pressed' : ''}`}
      aria-label={label}
      onPointerDown={down}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </button>
  );
}

/** Kontrol sentuh melayang di atas game (hanya tampil di perangkat sentuh). */
export default function TouchControls({ controls }) {
  return (
    <div className="touch">
      <div className="touch__group">
        <HoldButton label="Jalan ke kiri" onPress={() => controls.press('left')} onRelease={() => controls.release('left')}>
          <ArrowLeftIcon />
        </HoldButton>
        <HoldButton label="Jalan ke kanan" onPress={() => controls.press('right')} onRelease={() => controls.release('right')}>
          <ArrowRightIcon />
        </HoldButton>
      </div>
      <HoldButton label="Lompat" className="touch__btn--jump" onPress={controls.jump}>
        <JumpIcon />
      </HoldButton>
    </div>
  );
}
