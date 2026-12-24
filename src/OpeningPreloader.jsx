import React, { useEffect, useState } from 'react';

const STATUS_STEPS = [
  { max: 35, label: 'INITIALIZING CORE...' },
  { max: 75, label: 'LOADING MODULES...' },
  { max: 99, label: 'MOUNTING INTERFACE...' },
  { max: 100, label: 'SYSTEM READY' },
];

function getStatusLabel(progress) {
  return (STATUS_STEPS.find((step) => progress <= step.max) || STATUS_STEPS[STATUS_STEPS.length - 1]).label;
}

const DEFAULT_YEAR = new Date().getFullYear();

export default function OpeningPreloader({ year = DEFAULT_YEAR, onComplete }) {
  const [shouldRender, setShouldRender] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!shouldRender) {
      if (onComplete) onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = 1550; // ms from 0 -> 100
    const holdAtFull = 260; // brief pause at 100%
    const exitDuration = 620; // curtain lift duration

    let rafId = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    let startTime = 0;

    const finish = () => {
      setExiting(true);
      exitTimer = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        setShouldRender(false);
        if (onComplete) onComplete();
      }, exitDuration);
    };

    const tick = (now) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out so the counter climbs briskly then glides into 100%
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(finish, holdAtFull);
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(holdTimer);
        setProgress(100);
        finish();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldRender, onComplete]);

  if (!shouldRender) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio: ${progress}%`}
      className={`fixed inset-0 z-60 bg-[#080808] text-[#FAFAFA] flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8 select-none transition-all duration-[620ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Top status bar */}
      <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase">
        <span className="text-[#737373]">INITIALIZING SYSTEM</span>
        <span className="text-[#E5E5E5] font-semibold">PORTFOLIO {year}</span>
      </div>

      {/* Main typographic lockup + counter */}
      <div className="my-auto py-8 flex flex-col justify-between gap-10">
        <div className="space-y-4 sm:space-y-5">
          <div className="font-black uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3.2rem,12.5vw,9.2rem)]">
            <div className="text-white">HEMANT</div>
            <div className="text-[#52525B]">PRANJAL</div>
          </div>
          <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.26em] text-[#8A8A8A]">
            DATA ANALYST &middot; FULL-STACK DEVELOPER
          </p>
        </div>

        {/* Bottom-right giant percentage counter */}
        <div className="flex justify-end">
          <span className="tabular-nums font-black tracking-[-0.04em] leading-[0.85] text-white text-[clamp(3.6rem,11.5vw,8.4rem)]">
            {progress}%
          </span>
        </div>
      </div>

      {/* Bottom progress hairline + footer status */}
      <div className="space-y-3">
        <div className="relative h-px w-full bg-[#1C1C1C] overflow-hidden">
          <div
            className="h-full w-full bg-white origin-left shadow-[0_0_12px_rgba(255,255,255,0.7)]"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase text-[#737373]">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{getStatusLabel(progress)}</span>
          </span>
          <span>SECURE CONNECTION</span>
        </div>
      </div>
    </div>
  );
}
