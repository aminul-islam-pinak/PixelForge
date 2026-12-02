import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

type ComparisonMode = 'ecommerce-retouch' | 'annotation-overlay';

export function BeforeAfterSlider() {
  const [comparison, setComparison] = useState<ComparisonMode>('ecommerce-retouch');
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section className="bg-[#F0EDE6]/60 py-20 lg:py-24 border-b border-[#E5E1D9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Visual Quality Comparison
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Compare Raw Source Against Finished Precision.
            </h2>
            <p className="mt-3 text-base text-[#777166] leading-relaxed">
              Drag the divider across the frame to evaluate hand-refined product cutouts, color
              calibration, and pixel-accurate vision labeling side by side.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Before and after comparison type"
            className="inline-flex items-center p-1 bg-[#FFFFFF] border border-[#E5E1D9] rounded-sm self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={comparison === 'ecommerce-retouch'}
              onClick={() => {
                setComparison('ecommerce-retouch');
                setPosition(52);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                comparison === 'ecommerce-retouch'
                  ? 'bg-[#292720] text-[#FAF9F6]'
                  : 'text-[#777166] hover:text-[#292720]'
              }`}
            >
              Product Image &amp; Background Removal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={comparison === 'annotation-overlay'}
              onClick={() => {
                setComparison('annotation-overlay');
                setPosition(52);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                comparison === 'annotation-overlay'
                  ? 'bg-[#292720] text-[#FAF9F6]'
                  : 'text-[#777166] hover:text-[#292720]'
              }`}
            >
              AI Image Annotation
            </button>
          </div>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-3 sm:p-4 rounded-sm">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="slider"
            aria-label="Before and after comparison slider"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(position)}
            className="relative overflow-hidden select-none touch-none cursor-ew-resize bg-[#FAF9F6] aspect-[4/3] sm:aspect-[16/9] max-h-[560px] w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B72]"
          >
            {comparison === 'ecommerce-retouch' ? (
              <>
                {/* AFTER Layer (full width underneath) */}
                <img
                  src="/src/assets/images/ecommerce_product_after_1796183711277.jpg"
                  alt="Retouched matte ceramic pour-over carafe isolated cleanly on warm ivory studio backdrop"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* BEFORE Layer (clipped by slider position) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <img
                    src="/src/assets/images/ecommerce_product_before_1796183710518.jpg"
                    alt="Original unedited tabletop photo of ceramic carafe before background removal"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </>
            ) : (
              <>
                {/* AFTER Layer: Raw Image + Annotated SVG Overlay */}
                <div className="absolute inset-0">
                  <img
                    src="/src/assets/images/annotation_street_scene_1796183710788.jpg"
                    alt="Annotated street scene demonstrating bounding boxes and semantic regions"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                  <svg
                    viewBox="0 0 1600 900"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <polygon
                      points="0,615 860,570 1150,900 0,900"
                      fill="#A9B8C6"
                      fillOpacity="0.28"
                      stroke="#A9B8C6"
                      strokeWidth="2"
                    />
                    <rect
                      x="454"
                      y="515"
                      width="320"
                      height="195"
                      fill="#A9B8C6"
                      fillOpacity="0.16"
                      stroke="#292720"
                      strokeWidth="3"
                    />
                    <rect
                      x="956"
                      y="488"
                      width="84"
                      height="232"
                      fill="#A9B4A1"
                      fillOpacity="0.24"
                      stroke="#292720"
                      strokeWidth="3"
                    />
                    <rect
                      x="1246"
                      y="486"
                      width="118"
                      height="276"
                      fill="#A58B72"
                      fillOpacity="0.22"
                      stroke="#292720"
                      strokeWidth="3"
                    />
                  </svg>
                </div>

                {/* BEFORE Layer: Unannotated Raw Photo */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <img
                    src="/src/assets/images/annotation_street_scene_1796183710788.jpg"
                    alt="Original unannotated street photograph"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </div>
              </>
            )}

            {/* Corner Labels */}
            <div className="pointer-events-none absolute top-4 left-4 bg-[#FFFFFF]/92 border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#292720] rounded-sm">
              Before · Raw Source
            </div>
            <div className="pointer-events-none absolute top-4 right-4 bg-[#292720]/90 border border-[#292720] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] rounded-sm">
              After · {comparison === 'ecommerce-retouch' ? 'Retouched & Isolated' : 'Annotated Ground Truth'}
            </div>

            {/* Divider Line & Handle */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#FAF9F6] shadow-sm"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#FFFFFF] border border-[#292720] rounded-full flex items-center justify-center shadow-md text-[#292720]">
                <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#777166]">
            <span>Drag handle horizontally or use Left/Right arrow keys to compare.</span>
            <span className="font-mono tabular-nums text-[#A58B72]">
              Comparison Split: {Math.round(position)}% / {Math.round(100 - position)}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
