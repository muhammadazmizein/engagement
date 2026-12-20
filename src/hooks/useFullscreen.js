import { useCallback, useEffect, useState } from 'react';

const doc = typeof document !== 'undefined' ? document : null;
const element = () => doc?.documentElement;
const current = () => doc?.fullscreenElement ?? doc?.webkitFullscreenElement ?? null;

/** Fullscreen API (Android & desktop). iPhone tidak mendukungnya untuk halaman web. */
export function useFullscreen() {
  const supported = Boolean(doc && (doc.fullscreenEnabled || doc.webkitFullscreenEnabled));
  const [active, setActive] = useState(() => Boolean(current()));

  useEffect(() => {
    const onChange = () => setActive(Boolean(current()));
    doc?.addEventListener('fullscreenchange', onChange);
    doc?.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      doc?.removeEventListener('fullscreenchange', onChange);
      doc?.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, []);

  const enter = useCallback(async () => {
    const el = element();
    try {
      await (el.requestFullscreen?.({ navigationUI: 'hide' }) ?? el.webkitRequestFullscreen?.());
    } catch {
      /* ditolak browser — tidak apa-apa */
    }
  }, []);

  const exit = useCallback(async () => {
    try {
      await (doc.exitFullscreen?.() ?? doc.webkitExitFullscreen?.());
    } catch {
      /* abaikan */
    }
  }, []);

  const toggle = useCallback(() => (current() ? exit() : enter()), [enter, exit]);

  return { supported, active, enter, toggle };
}
