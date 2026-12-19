import { useEffect, useRef, useState } from 'react';
import { Check, Pause, Play } from 'lucide-react';
import { HERO_PROCESS_CLIP } from '../data/content';
import { calculateCallOutFee, formatZar } from '../utils/pricing';
import { useReveal } from '../hooks/useReveal';

interface MobileProcessSectionProps {
  distanceKm: number;
  onDistanceChange: (km: number) => void;
}

export function MobileProcessSection({
  distanceKm,
  onDistanceChange,
}: MobileProcessSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const callOutFee = calculateCallOutFee(distanceKm);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrow = window.innerWidth < 768;

    if (prefersReduced || isNarrow) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="mobile"
      ref={ref}
      className="border-b border-[#1E262D] bg-[#0E1215] py-[72px] md:py-[120px]"
    >
      <div
        className={`mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-16 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Left: Portrait real process clip */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
          <div className="relative w-full max-w-[380px] overflow-hidden rounded-[4px] border border-[#1E262D] bg-[#050607]">
            <div className="aspect-[3/4] w-full">
              <video
                ref={videoRef}
                src={HERO_PROCESS_CLIP.src}
                poster={HERO_PROCESS_CLIP.poster}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Wheel barrel and spoke snow-foam brush agitation on site"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#1E262D] bg-[#050607] px-4 py-3">
              <span className="text-[13px] text-[#9AA5B4]">
                {HERO_PROCESS_CLIP.caption}
              </span>
              <button
                type="button"
                onClick={togglePlayback}
                className="ml-3 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#1E262D] text-white hover:border-[#2EC4F1] hover:text-[#2EC4F1] transition-colors"
                aria-label={isPlaying ? 'Pause wheel cleaning clip' : 'Play wheel cleaning clip'}
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Mobile convenience + interactive call-out estimator */}
        <div className="lg:col-span-7">
          <div className="mb-4 h-[2px] w-16 spec-rule" aria-hidden="true" />
          <p className="font-accent text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#2EC4F1]">
            We Come To You
          </p>
          <h2 className="mt-4 font-display text-[36px] md:text-[52px] font-bold uppercase leading-[1.0] tracking-[0.01em] text-white text-balance">
            Workshop standards, no drop-off required.
          </h2>
          <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-[#9AA5B4]">
            We operate across Alberton and surrounding Gauteng suburbs directly at your home or workplace. Check your travel estimate below before you book.
          </p>

          {/* Clean animated radius visualizer + live slider */}
          {(() => {
            const maxRadius = 86;
            const ringKmSteps = [10, 20, 30, 40, 50] as const;
            const ringRadii: Record<number, number> = {
              10: 26,
              20: 41,
              30: 56,
              40: 71,
              50: maxRadius,
            };
            const clampedKm = Math.max(0, Math.min(50, distanceKm));
            const activeRadius =
              clampedKm <= 10
                ? 10 + (clampedKm / 10) * (ringRadii[10] - 10)
                : ringRadii[10] + ((clampedKm - 10) / 40) * (maxRadius - ringRadii[10]);
            const scale = activeRadius / maxRadius;
            const isFree = clampedKm <= 10;
            const extraBlocks = isFree ? 0 : Math.ceil((clampedKm - 10) / 10);
            const accentStroke = isFree ? '#2EC4F1' : '#6BE3EA';
            const fillPercent = (clampedKm / 50) * 100;
            const freeCutoffPercent = (10 / 50) * 100;

            return (
              <div className="mt-8 border-t border-b border-[#1E262D] py-7">
                <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  {/* Live animated SVG call-out radius diagram */}
                  <div className="sm:col-span-5 flex flex-col items-center sm:items-start">
                    <svg
                      viewBox="0 0 200 200"
                      className="h-auto w-full max-w-[208px] overflow-visible"
                      role="img"
                      aria-label={`Mobile call-out radius set to ${clampedKm} km: ${
                        isFree
                          ? 'within the free 0 to 10 km zone'
                          : `${extraBlocks} extra 10 km block${extraBlocks === 1 ? '' : 's'} at R70 each`
                      }`}
                    >
                      <g transform="translate(100 100)">
                        {/* Expanding coverage disk (GPU-composited scale) */}
                        <circle
                          cx="0"
                          cy="0"
                          r={maxRadius}
                          fill={isFree ? 'rgba(46, 196, 241, 0.14)' : 'rgba(31, 95, 214, 0.16)'}
                          stroke={accentStroke}
                          strokeOpacity="0.65"
                          strokeWidth="1.5"
                          vectorEffect="non-scaling-stroke"
                          style={{
                            transform: `scale(${scale})`,
                            transformOrigin: '0 0',
                            transition:
                              'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), fill 220ms ease, stroke 220ms ease',
                          }}
                        />

                        {/* Radar pulse ring matched to current selected radius */}
                        <g
                          style={{
                            transform: `scale(${scale})`,
                            transformOrigin: '0 0',
                            transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        >
                          <circle
                            cx="0"
                            cy="0"
                            r={maxRadius}
                            fill="none"
                            stroke="#2EC4F1"
                            strokeWidth="1.5"
                            vectorEffect="non-scaling-stroke"
                            className="radius-pulse-ring"
                          />
                        </g>

                        {/* Concentric 10 km tier rings */}
                        {ringKmSteps.map((step) => {
                          const r = ringRadii[step];
                          const reached = clampedKm >= step;
                          const isFreeRing = step === 10;
                          return (
                            <circle
                              key={step}
                              cx="0"
                              cy="0"
                              r={r}
                              fill="none"
                              stroke={
                                isFreeRing
                                  ? '#2EC4F1'
                                  : reached
                                    ? '#1F5FD6'
                                    : '#263038'
                              }
                              strokeOpacity={isFreeRing ? (isFree ? 0.95 : 0.7) : reached ? 0.9 : 0.75}
                              strokeWidth={isFreeRing ? '1.75' : '1.25'}
                              strokeDasharray={isFreeRing ? undefined : '3 3'}
                              style={{
                                transition: 'stroke 220ms ease, stroke-opacity 220ms ease',
                              }}
                            />
                          );
                        })}

                        {/* Subtle crosshair axes */}
                        <line x1={-maxRadius} y1="0" x2={maxRadius} y2="0" stroke="#1E262D" strokeWidth="1" />
                        <line x1="0" y1={-maxRadius} x2="0" y2={maxRadius} stroke="#1E262D" strokeWidth="1" />

                        {/* Animated distance arm + moving destination pin */}
                        <g transform="rotate(-32)">
                          <line
                            x1="0"
                            y1="0"
                            x2={maxRadius}
                            y2="0"
                            stroke="#6BE3EA"
                            strokeWidth="2"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            style={{
                              transform: `scaleX(${scale})`,
                              transformOrigin: '0 0',
                              transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                            }}
                          />
                          <g
                            style={{
                              transform: `translateX(${activeRadius}px)`,
                              transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                            }}
                          >
                            <circle
                              cx="0"
                              cy="0"
                              r="5"
                              fill="none"
                              stroke="#6BE3EA"
                              strokeWidth="1.5"
                              className="pin-pulse-ring"
                            />
                            <circle
                              cx="0"
                              cy="0"
                              r="4.2"
                              fill="#FFFFFF"
                              stroke="#050607"
                              strokeWidth="1.5"
                            />
                          </g>
                        </g>

                        {/* Alberton base dot */}
                        <circle cx="0" cy="0" r="4" fill="#2EC4F1" stroke="#050607" strokeWidth="1.5" />

                        {/* Minimal axis labels with subtle background knockout */}
                        <text
                          x="0"
                          y={ringRadii[10] + 2.5}
                          textAnchor="middle"
                          fill="#2EC4F1"
                          fontSize="8"
                          fontWeight="700"
                          stroke="#0E1215"
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                          paintOrder="stroke fill"
                        >
                          10
                        </text>
                        <text
                          x="0"
                          y={ringRadii[30] + 2.5}
                          textAnchor="middle"
                          fill={clampedKm >= 30 ? '#FFFFFF' : '#9AA5B4'}
                          fontSize="8"
                          fontWeight="600"
                          stroke="#0E1215"
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                          paintOrder="stroke fill"
                        >
                          30
                        </text>
                        <text
                          x="0"
                          y={ringRadii[50] + 2.5}
                          textAnchor="middle"
                          fill={clampedKm >= 50 ? '#FFFFFF' : '#9AA5B4'}
                          fontSize="8"
                          fontWeight="600"
                          stroke="#0E1215"
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                          paintOrder="stroke fill"
                        >
                          50 km
                        </text>
                      </g>
                    </svg>

                    <div className="mt-2.5 w-full max-w-[208px] text-center">
                      <span className="text-[12px] font-medium text-[#2EC4F1] tabular-nums">
                        {isFree
                          ? 'Free zone · 0–10 km'
                          : `Tier +${extraBlocks} · ${extraBlocks} × R70 beyond 10 km`}
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-7">
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="callout-distance-slider"
                        className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#9AA5B4]"
                      >
                        Distance from base
                      </label>
                      <span className="font-display text-[28px] font-bold text-white tabular-nums">
                        {clampedKm} km
                      </span>
                    </div>

                    <input
                      id="callout-distance-slider"
                      type="range"
                      min={0}
                      max={50}
                      step={1}
                      value={clampedKm}
                      onChange={(e) => onDistanceChange(Number(e.target.value))}
                      style={{
                        background: `linear-gradient(90deg, #2EC4F1 0%, ${
                          isFree
                            ? `#2EC4F1 ${fillPercent}%`
                            : `#2EC4F1 ${freeCutoffPercent}%, #1F5FD6 ${fillPercent}%`
                        }, #1E262D ${fillPercent}%, #1E262D 100%)`,
                      }}
                      className="spec-slider mt-4"
                    />

                    <div className="mt-2 flex justify-between text-[12px] text-[#9AA5B4] tabular-nums">
                      <span>0 km</span>
                      <span>10 km (free)</span>
                      <span>30 km</span>
                      <span>50 km</span>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between border-t border-[#1E262D] pt-4">
                      <span className="text-[14px] text-[#9AA5B4]">Estimated call-out fee</span>
                      <span className="font-display text-[34px] font-extrabold leading-none text-[#2EC4F1] tabular-nums">
                        {callOutFee === 0 ? 'FREE' : formatZar(callOutFee)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Practical on-site requirements */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              'Water & electricity access required on-site',
              'Shaded parking preferred for machine polishing',
              'Remove personal valuables before arrival',
              'Photos required upfront for accurate quoting',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-[15px] text-white/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2EC4F1]" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
