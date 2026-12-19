import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  PROCESS_VIDEOS,
  type GalleryItem,
} from '../data/content';
import { useReveal } from '../hooks/useReveal';

type GalleryFilter = 'all' | GalleryItem['category'];

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'bmw-320d', label: 'BMW 320d' },
  { id: 'audi-a1', label: 'Audi A1' },
  { id: 'toyota-yaris', label: 'Toyota Yaris' },
  { id: 'headlights', label: 'Headlights' },
];

export function WorkGallerySection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, visibleItems.length]);

  const handlePlayReel = (id: string) => {
    // Pause any other playing reel so only one plays at a time
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    });
    setActiveVideoId(id);
    const target = videoRefs.current[id];
    if (target) {
      target.play().catch(() => {
        // User can use native controls if autoplay blocked
      });
    }
  };

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="work"
      ref={ref}
      className="border-b border-[#1E262D] bg-[#050607] py-[72px] md:py-[120px]"
    >
      <div
        className={`mx-auto max-w-[1440px] px-6 md:px-12 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-[1200px] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 h-[2px] w-16 spec-rule" aria-hidden="true" />
            <p className="font-accent text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#2EC4F1]">
              Customer Vehicles
            </p>
            <h2 className="mt-4 font-display text-[36px] md:text-[52px] font-bold uppercase leading-[1.0] tracking-[0.01em] text-white text-balance">
              Recent work.
            </h2>
            <p className="mt-4 max-w-[540px] text-[17px] leading-[1.6] text-[#9AA5B4]">
              Daily drivers, classics, and performance models finished in real driveways across Alberton.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by vehicle"
            className="flex flex-wrap gap-1.5"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(f.id);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[40px] rounded-[4px] border px-4 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#2EC4F1] bg-[#2EC4F1] text-[#050607]'
                      : 'border-[#1E262D] bg-[#0E1215] text-[#9AA5B4] hover:border-[#3E4C59] hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Natural-proportion masonry gallery */}
        <div className="mx-auto mt-10 max-w-[1200px] columns-2 gap-3 sm:gap-4 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group mb-3 sm:mb-4 block w-full break-inside-avoid overflow-hidden rounded-[4px] bg-[#0E1215] text-left focus-visible:outline-[#6BE3EA]"
              aria-label={`View ${item.caption}`}
            >
              <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  style={
                    item.objectPosition
                      ? { objectPosition: item.objectPosition }
                      : undefined
                  }
                  className={`h-full w-full transition-transform duration-400 group-hover:scale-[1.03] ${
                    item.fit === 'contain' ? 'object-contain bg-[#0E1215]' : 'object-cover'
                  }`}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <span className="text-[13px] font-medium text-white truncate">
                  {item.vehicleLabel}
                </span>
                <span className="text-[12px] text-[#9AA5B4] shrink-0">
                  {item.category === 'headlights' ? 'Before / After' : 'View'}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* On-Site Video Reels Strip (strictly portrait 3:4, tap-to-play, 1 at a time) */}
        <div className="mx-auto mt-20 max-w-[1200px] border-t border-[#1E262D] pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-[32px] font-bold uppercase leading-[1.05] text-white">
                On-site reels
              </h3>
              <p className="mt-1.5 text-[15px] text-[#9AA5B4]">
                Tap any clip to play. Recorded on real customer driveways.
              </p>
            </div>
            <span className="text-[13px] text-[#9AA5B4]">
              Portrait clips · Sound muted by default
            </span>
          </div>

          <div className="mt-8 flex gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
            {PROCESS_VIDEOS.map((vid) => {
              const isActivated = activeVideoId === vid.id;
              return (
                <div
                  key={vid.id}
                  className="w-[240px] shrink-0 lg:w-auto flex flex-col overflow-hidden rounded-[4px] border border-[#1E262D] bg-[#0E1215]"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#050607]">
                    <video
                      ref={(el) => {
                        videoRefs.current[vid.id] = el;
                      }}
                      src={vid.src}
                      poster={vid.poster}
                      controls={isActivated}
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={vid.title}
                      onPlay={() => {
                        Object.entries(videoRefs.current).forEach(([key, el]) => {
                          if (key !== vid.id && el && !el.paused) el.pause();
                        });
                        setActiveVideoId(vid.id);
                      }}
                      className="h-full w-full object-cover"
                    />
                    {!isActivated && (
                      <button
                        type="button"
                        onClick={() => handlePlayReel(vid.id)}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-[#050607]/45 transition-colors hover:bg-[#050607]/30"
                        aria-label={`Play video: ${vid.title}`}
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#2EC4F1] bg-[#050607]/80 text-[#2EC4F1]">
                          <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="mt-2 text-[12px] font-medium text-white tabular-nums">
                          {vid.duration}
                        </span>
                      </button>
                    )}
                  </div>
                  <div className="p-3">
                    <div className="text-[14px] font-semibold text-white">
                      {vid.title}
                    </div>
                    <p className="mt-0.5 text-[12px] leading-[1.4] text-[#9AA5B4]">
                      {vid.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050607]/95 p-4 md:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex w-full max-w-[1000px] items-center justify-between pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[14px] text-white">
              <span className="font-semibold">{activeItem.vehicleLabel}</span>
              <span className="mx-2 text-[#9AA5B4]">·</span>
              <span className="text-[#9AA5B4] tabular-nums">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#1E262D] bg-[#0E1215] text-white hover:border-[#2EC4F1] hover:text-[#2EC4F1]"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex max-h-[75vh] w-full max-w-[1000px] flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                )
              }
              className="absolute left-0 sm:-left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#1E262D] bg-[#0E1215]/90 text-white hover:border-[#2EC4F1] hover:text-[#2EC4F1]"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[72vh] max-w-full object-contain rounded-[4px]"
              referrerPolicy="no-referrer"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
              }
              className="absolute right-0 sm:-right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#1E262D] bg-[#0E1215]/90 text-white hover:border-[#2EC4F1] hover:text-[#2EC4F1]"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p
            className="mt-4 max-w-[680px] text-center text-[14px] text-[#9AA5B4]"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.caption}
          </p>
        </div>
      )}
    </section>
  );
}
