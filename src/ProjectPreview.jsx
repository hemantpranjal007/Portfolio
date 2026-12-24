import React, { useEffect, useRef, useState } from 'react';

function StockroomPreview() {
  return (
    <div className="w-[74%] max-w-[240px] rounded-xl bg-[#0D0D0D] border border-white/10 p-3 shadow-2xl space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-white text-[#080808] font-black text-[9px] flex items-center justify-center">
            S
          </span>
          <span className="text-[10px] font-bold text-white">Stockroom</span>
        </div>
        <span className="text-[8px] font-mono text-[#737373]">LOADING LIVE...</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { k: 'SKUs', v: '148' },
          { k: 'TXNS', v: '75+' },
          { k: 'LOCK', v: 'ACID' },
        ].map((m) => (
          <div key={m.k} className="rounded bg-[#080808] border border-white/[0.06] px-1.5 py-1">
            <div className="text-[7px] font-mono text-[#636363]">{m.k}</div>
            <div className="text-[10px] font-bold text-white">{m.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FireGuardPreview() {
  return (
    <div className="w-[82%] max-w-[270px] rounded-xl bg-[#0D0D0D] border border-white/10 p-2.5 shadow-2xl space-y-2">
      <div className="flex items-center justify-between text-[8px] font-mono text-[#737373]">
        <span>CAM_01 // YOLO11n</span>
        <span className="text-white">mAP50 0.59</span>
      </div>
      <div className="relative h-16 rounded-lg bg-[#080808] border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <div className="w-24 h-10 border border-white/80 rounded-sm relative">
          <span className="absolute -top-3 left-0 bg-white text-[#080808] text-[7px] font-mono font-bold px-1">
            FIRE 0.89
          </span>
        </div>
        <div className="w-14 h-8 border border-white/35 border-dashed rounded-sm ml-2 relative">
          <span className="absolute -top-3 left-0 bg-[#262626] text-white text-[7px] font-mono px-1">
            SMOKE 0.74
          </span>
        </div>
      </div>
    </div>
  );
}

function AegisShieldPreview() {
  return (
    <div className="w-[82%] max-w-[270px] rounded-xl bg-[#0D0D0D] border border-white/10 p-3 shadow-2xl space-y-2">
      <div className="flex items-center justify-between text-[8px] font-mono text-[#737373]">
        <span>SAP FIORI // UI5</span>
        <span className="text-white">FINALIST</span>
      </div>
      <div className="space-y-1.5">
        {[
          { label: 'Supplier Risk', pct: '82%' },
          { label: 'Route Recovery', pct: '94%' },
          { label: 'Compliance', pct: '98%' },
        ].map((row) => (
          <div key={row.label} className="space-y-0.5">
            <div className="flex justify-between text-[8px] font-mono text-[#A3A3A3]">
              <span>{row.label}</span>
              <span className="text-white">{row.pct}</span>
            </div>
            <div className="h-1 rounded-full bg-[#1C1C1C] overflow-hidden">
              <div className="h-full bg-white/80 rounded-full" style={{ width: row.pct }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const FALLBACK_MAP = {
  stockroom: StockroomPreview,
  fireguard: FireGuardPreview,
  aegisshield: AegisShieldPreview,
};

function LiveUrlFrame({ url, title }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.36);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const width = el.clientWidth;
      if (width > 0) setScale(width / 1280);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <iframe
        src={url}
        title={`${title} live preview`}
        loading="lazy"
        tabIndex={-1}
        sandbox="allow-scripts allow-same-origin"
        onLoad={() => setLoaded(true)}
        style={{
          width: '1280px',
          height: '800px',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className={`border-0 pointer-events-none transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Subtle dark vignette so the preview blends cleanly into the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#060606]/55 via-transparent to-transparent"
      />
    </div>
  );
}

function ImageSlideshow({ images, title }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % images.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [images.length]);

  return (
    <div className="absolute inset-0">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${title} screenshot ${i + 1}`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 group-hover:scale-[1.03] ${
            i === idx ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#060606]/50 via-transparent to-transparent"
      />
      {images.length > 1 && (
        <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1 px-2 py-1 rounded-full bg-[#0A0A0A]/75 border border-white/10 backdrop-blur-sm">
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === idx ? 'w-3 bg-white' : 'w-1 bg-white/35'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectPreview({ project }) {
  const FallbackScene = FALLBACK_MAP[project.id];
  const hasImages = Array.isArray(project.previewImages) && project.previewImages.length > 0;

  const inner = (
    <div className="relative mx-4 rounded-xl bg-[#060606] border border-white/[0.07] h-40 sm:h-44 overflow-hidden flex items-center justify-center group-hover:border-white/20 transition-colors">
      {/* Subtle dot grid fallback backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Top-right status pill */}
      <div className="absolute top-2.5 right-2.5 z-20 px-2 py-0.5 rounded-full bg-[#0A0A0A]/85 border border-white/15 backdrop-blur-sm flex items-center gap-1.5 text-[9px] font-mono text-[#E5E5E5]">
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            project.demoUrl ? 'bg-emerald-400' : 'bg-white/60'
          }`}
        />
        <span>{project.demoUrl ? 'LIVE' : project.badge}</span>
      </div>

      {/* Preview priority: real image gallery -> live URL iframe -> tailored fallback scene */}
      {hasImages ? (
        <div className="absolute inset-0 z-10">
          <ImageSlideshow images={project.previewImages} title={project.title} />
        </div>
      ) : (
        <>
          <div className="relative z-0 w-full flex items-center justify-center px-3">
            {FallbackScene ? (
              <FallbackScene />
            ) : (
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#525252]">
                {project.demoUrl ? 'Loading preview...' : project.badge}
              </span>
            )}
          </div>

          {project.demoUrl && (
            <div className="absolute inset-0 z-10">
              <LiveUrlFrame url={project.demoUrl} title={project.title} />
            </div>
          )}
        </>
      )}
    </div>
  );

  if (project.demoUrl) {
    return (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title} live demo`}
        className="block"
      >
        {inner}
      </a>
    );
  }

  return inner;
}
