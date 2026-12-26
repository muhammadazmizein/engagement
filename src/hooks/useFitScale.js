import { useLayoutEffect, useState } from 'react';

/**
 * Skala (0.5–1) agar `content` muat di dalam `container` tanpa perlu di-scroll.
 * Ruang yang tersedia = tinggi container dikurangi padding atas & bawahnya.
 */
export function useFitScale(containerRef, contentRef) {
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    const update = () => {
      const style = getComputedStyle(container);
      const available = container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      const natural = content.offsetHeight; // tidak terpengaruh oleh `scale`
      const next = natural > available ? Math.max(0.5, available / natural) : 1;
      setScale((prev) => (Math.abs(prev - next) > 0.005 ? next : prev));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(content);
    return () => observer.disconnect();
  }, [containerRef, contentRef]);

  return scale;
}
