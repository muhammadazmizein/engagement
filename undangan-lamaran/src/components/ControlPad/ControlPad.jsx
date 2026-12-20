import { useState } from 'react';
import './ControlPad.css';

/** Tombol sentuh yang aktif selama ditahan. */
function PadButton({ label, variant, onPress, onRelease, children }) {
  const [pressed, setPressed] = useState(false);

  const handleDown = (e) => {
    e.preventDefault();
    onPress();
    setPressed(true);
  };
  const handleUp = () => {
    onRelease?.();
    setPressed(false);
  };

  return (
    <button
      type="button"
      className={['pad__key', variant && `pad__key--${variant}`, pressed && 'is-pressed'].filter(Boolean).join(' ')}
      aria-label={label}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      onPointerLeave={handleUp}
      onPointerCancel={handleUp}
    >
      {children}
    </button>
  );
}

export default function ControlPad({ controls }) {
  return (
    <div className="pad">
      <div className="pad__group">
        <PadButton label="Jalan ke kiri" onPress={() => controls.press('left')} onRelease={() => controls.release('left')}>
          ◀
        </PadButton>
        <PadButton label="Jalan ke kanan" onPress={() => controls.press('right')} onRelease={() => controls.release('right')}>
          ▶
        </PadButton>
      </div>
      <div className="pad__group">
        <PadButton label="Lompat" variant="jump" onPress={controls.jump}>
          Lompat
        </PadButton>
      </div>
    </div>
  );
}
