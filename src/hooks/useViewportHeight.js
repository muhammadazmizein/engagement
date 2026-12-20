import { useEffect } from 'react';

/**
 * Menyimpan tinggi layar yang benar-benar terlihat ke CSS var --app-height.
 * Beberapa browser HP (toolbar di bawah, mode layar penuh) tidak konsisten dengan 100dvh,
 * sehingga tombol di bawah bisa tertutup.
 */
export function useViewportHeight() {
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const h = window.visualViewport?.height ?? window.innerHeight;
      root.style.setProperty('--app-height', `${Math.round(h)}px`);
    };
    update();
    window.visualViewport?.addEventListener('resize', update);
    window.addEventListener('resize', update);
    document.addEventListener('fullscreenchange', update);
    return () => {
      window.visualViewport?.removeEventListener('resize', update);
      window.removeEventListener('resize', update);
      document.removeEventListener('fullscreenchange', update);
    };
  }, []);
}
