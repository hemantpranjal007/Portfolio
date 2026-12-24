import { useEffect, useRef, Component } from 'react';

/**
 * Minimal custom pointer: a small dot that snaps to the cursor and a larger
 * ring that lags slightly behind it, expanding over interactive elements.
 * Hides the native OS cursor on fine-pointer devices (see index.css).
 * Wrapped defensively so it can never take the page down.
 */
function CursorDotInner() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let cleanup = () => {};
    try { cleanup = init() || cleanup; } catch (error) { console.warn('[CursorDot] disabled:', error); }
    return () => { try { cleanup(); } catch { /* noop */ } };

    function init() {
      if (!window.matchMedia('(pointer: fine)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const dot = dotRef.current, ring = ringRef.current;
      if (!dot || !ring) return;

      let mx = -100, my = -100;
      let rx = -100, ry = -100;
      let raf = 0;
      let seeded = false;

      const onMove = (e) => {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
        if (!seeded) { rx = mx; ry = my; seeded = true; }
        dot.style.opacity = '1'; ring.style.opacity = '1';
      };

      const onOver = (e) => {
        const hit = e.target.closest && e.target.closest('a, button, [role="button"], .card-lift, .spot');
        ring.classList.toggle('cursor-ring-hover', !!hit);
      };
      const onDown = () => ring.classList.add('cursor-ring-active');
      const onUp = () => ring.classList.remove('cursor-ring-active');
      const onLeaveDoc = () => { dot.style.opacity = '0'; ring.style.opacity = '0'; };

      const frame = () => {
        rx += (mx - rx) * 0.2;
        ry += (my - ry) * 0.2;
        ring.style.transform = `translate(${rx - 14}px, ${ry - 14}px)`;
        raf = requestAnimationFrame(frame);
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerover', onOver, { passive: true });
      window.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
      document.addEventListener('mouseleave', onLeaveDoc);
      raf = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerover', onOver);
        window.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        document.removeEventListener('mouseleave', onLeaveDoc);
      };
    }
  }, []);

  return (
    <>
      <div ref={dotRef} aria-hidden="true" className="cursor-dot" />
      <div ref={ringRef} aria-hidden="true" className="cursor-ring" />
    </>
  );
}

class Boundary extends Component {
  constructor(p) { super(p); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e) { console.warn('[CursorDot] boundary:', e); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function CursorDot() {
  return <Boundary><CursorDotInner /></Boundary>;
}
