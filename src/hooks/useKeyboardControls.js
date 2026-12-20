import { useEffect } from 'react';

const DIRECTION_KEYS = {
  ArrowLeft: 'left', a: 'left', A: 'left',
  ArrowRight: 'right', d: 'right', D: 'right',
};
const JUMP_KEYS = new Set([' ', 'ArrowUp', 'w', 'W']);

/** Panah/WASD untuk jalan, spasi/panah atas untuk lompat. */
export function useKeyboardControls(engineRef) {
  useEffect(() => {
    const onKeyDown = (e) => {
      const direction = DIRECTION_KEYS[e.key];
      if (direction) {
        engineRef.current?.setKey(direction, true);
        e.preventDefault();
      }
      if (JUMP_KEYS.has(e.key)) {
        if (!e.repeat) engineRef.current?.jump();
        e.preventDefault();
      }
    };
    const onKeyUp = (e) => {
      const direction = DIRECTION_KEYS[e.key];
      if (direction) engineRef.current?.setKey(direction, false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [engineRef]);
}
