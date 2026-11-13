import { useEffect, useState } from 'react';

const clamp = (n) => Math.max(-1, Math.min(1, n));

// Returns {x, y} in the range -1..1 = where the cursor is relative to the element.
// (-1,-1) = far top-left, (1,1) = far bottom-right.
export function useCursorLook(ref) {
  const [look, setLook] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let last = null;

    const onMove = (e) => {
      last = e;
      if (raf) return; // at most once per frame
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = ref.current;
        if (!el || !last) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.55;
        setLook({
          x: clamp((last.clientX - cx) / (window.innerWidth * 0.3)),
          y: clamp((last.clientY - cy) / (window.innerHeight * 0.4)),
        });
      });
    };

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref]);

  return look;
}
