import { useEffect, useRef, Component } from 'react';

/**
 * Comet-streak cursor (Canvas 2D, no WebGL).
 * A smoothed pointer trail drawn as a tapering ribbon: thick + bright at the head,
 * hairline + transparent at the tail, with a small glowing head and a curved halo arc.
 * Wrapped defensively so it can never take the page down.
 */
const MAX_POINTS = 46;     // trail length (points)
const LIFE_MS = 520;       // how long a point lives
const HEAD_WIDTH = 3.2;    // ribbon width at the head (px)
const FOLLOW = 0.34;       // head smoothing toward the pointer (0-1)

function GlowCursorInner() {
  const ref = useRef(null);

  useEffect(() => {
    let cleanup = () => {};
    try { cleanup = init() || cleanup; } catch (e) { console.warn('[GlowCursor] disabled:', e); }
    return () => { try { cleanup(); } catch (e) { /* noop */ } };

    function init() {
      if (!window.matchMedia('(pointer: fine)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const canvas = ref.current;
      const ctx = canvas && canvas.getContext('2d');
      if (!ctx) return;

      let w = 0, h = 0, dpr = 1, raf = 0;
      const pts = [];                    // {x, y, t}
      const head = { x: -999, y: -999, vx: 0, vy: 0, on: false, last: 0 };
      const target = { x: -999, y: -999 };

      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth; h = window.innerHeight;
        canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const onMove = (e) => {
        target.x = e.clientX; target.y = e.clientY;
        if (!head.on) { head.x = e.clientX; head.y = e.clientY; head.on = true; }
        head.last = performance.now();
      };
      const onLeave = () => { head.on = false; };

      const frame = (now) => {
        try {
          ctx.clearRect(0, 0, w, h);

          if (head.on) {
            const px = head.x, py = head.y;
            head.x += (target.x - head.x) * FOLLOW;
            head.y += (target.y - head.y) * FOLLOW;
            head.vx += ((head.x - px) - head.vx) * 0.25;
            head.vy += ((head.y - py) - head.vy) * 0.25;
            const moved = Math.hypot(head.x - px, head.y - py);
            if (moved > 0.15) pts.push({ x: head.x, y: head.y, t: now });
          }
          while (pts.length && (now - pts[0].t > LIFE_MS || pts.length > MAX_POINTS)) pts.shift();

          ctx.globalCompositeOperation = 'lighter';
          ctx.lineCap = 'round'; ctx.lineJoin = 'round';

          const n = pts.length;
          if (n > 2) {
            // pass 1: soft wide bloom, pass 2: crisp core. Both taper toward the tail.
            const passes = [
              { wMul: 5.5, aMul: 0.10, color: [34, 211, 238] },
              { wMul: 2.2, aMul: 0.28, color: [60, 190, 250] },
              { wMul: 1.0, aMul: 0.95, color: [165, 243, 252] },
            ];
            for (const ps of passes) {
              for (let i = 1; i < n; i++) {
                const a = pts[i - 1], b = pts[i];
                const age = Math.min(1, (now - b.t) / LIFE_MS);          // 0 new -> 1 old
                const pos = i / n;                                         // 0 tail -> 1 head
                const taper = Math.pow(pos, 1.7);                          // hairline tail
                const alpha = (1 - age) * taper * ps.aMul;
                if (alpha < 0.004) continue;
                ctx.strokeStyle = `rgba(${ps.color[0]},${ps.color[1]},${ps.color[2]},${alpha})`;
                ctx.lineWidth = Math.max(0.3, HEAD_WIDTH * ps.wMul * taper);
                ctx.beginPath(); ctx.moveTo(a.x, a.y);
                // quadratic midpoint smoothing
                const m = pts[i + 1] ? { x: (b.x + pts[i + 1].x) / 2, y: (b.y + pts[i + 1].y) / 2 } : b;
                ctx.quadraticCurveTo(b.x, b.y, m.x, m.y);
                ctx.stroke();
              }
            }
          }

          if (head.on) {
            const speed = Math.hypot(head.vx, head.vy);
            const k = Math.min(1, speed / 14);              // 0 idle -> 1 fast
            const ang = Math.atan2(head.vy, head.vx);
            // glowing head
            const R = 26 + 10 * k;
            const g = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, R);
            g.addColorStop(0, `rgba(190,248,255,${0.55 + 0.3 * k})`);
            g.addColorStop(0.18, 'rgba(34,211,238,0.35)');
            g.addColorStop(1, 'rgba(34,211,238,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(head.x, head.y, R, 0, Math.PI * 2); ctx.fill();
            // curved halo arc, trailing behind the direction of travel (only when moving)
            if (k > 0.05) {
              const ringR = 13 + 7 * k;
              for (let r = 0; r < 4; r++) {
                ctx.strokeStyle = `rgba(150,225,255,${(0.34 - r * 0.07) * k})`;
                ctx.lineWidth = 1.1 - r * 0.2;
                ctx.beginPath();
                ctx.arc(head.x - Math.cos(ang) * (4 + r * 1.6), head.y - Math.sin(ang) * (4 + r * 1.6),
                        ringR - r * 1.5, ang + Math.PI * 0.62, ang + Math.PI * 1.38);
                ctx.stroke();
              }
            }
            // idle fade-out: stop drawing the head once the pointer has rested a while
            if (now - head.last > 2200) head.on = false;
          }
          ctx.globalCompositeOperation = 'source-over';
        } catch (err) {
          console.warn('[GlowCursor] stopped:', err);
          return;
        }
        raf = requestAnimationFrame(frame);
      };

      const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };

      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      document.addEventListener('visibilitychange', onVis);
      raf = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerleave', onLeave);
        document.removeEventListener('visibilitychange', onVis);
      };
    }
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 z-[60] w-screen h-screen pointer-events-none" />;
}

class Boundary extends Component {
  constructor(p) { super(p); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e) { console.warn('[GlowCursor] boundary:', e); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function GlowCursor() {
  return <Boundary><GlowCursorInner /></Boundary>;
}
