import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, ChevronDown, ChevronUp } from 'lucide-react';

const AESTHETIC_FILES = [
  '1797922621421.jpg',
  '1797922621447.jpg',
  '1797922621461.jpg',
  '1797922621485.jpg',
  '1797922621512.jpg',
  '1797922621555.jpg',
  '1797922621588.jpg',
  '1797922621622.jpg',
  '1797922621656.jpg',
  '1797922621688.jpg',
  '1797922621721.jpg',
  '1797922621755.jpg',
  '1797922621783.jpg',
  '1797922621824.jpg',
  '1797922621869.jpg',
  '1797922621930.jpg',
  '1797922621959.jpg',
  '1797922621988.jpg',
  '1797922622014.jpg',
  '1797922622049.jpg',
  '1797922622087.jpg',
  '1797922622120.jpg',
  '1797922622148.jpg',
  '1797922622168.jpg',
  '1797922962121.jpg',
  '1797923016762.jpg',
  '1797923034864.jpg',
  '1797923435319.jpg',
  '1797924047372.jpg',
  '1797924047400.jpg',
  '1797924047465.jpg',
  '1797924047484.jpg',
  '1797924225309.jpg',
  '1797924225326.jpg',
  'IMG_20231105_104605.jpg',
];

const PHOTOS = AESTHETIC_FILES.map((file, index) => ({
  src: `/aesthetics/${file}`,
  alt: `My Aesthetics — Photo ${String(index + 1).padStart(2, '0')}`,
  label: `Photo ${String(index + 1).padStart(2, '0')}`,
}));

const INITIAL_VISIBLE = 8;

export default function PhotographyGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const historyPushedRef = useRef(false);

  const visiblePhotos = showAll ? PHOTOS : PHOTOS.slice(0, INITIAL_VISIBLE);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const revealControlsTemporarily = useCallback(() => {
    setShowControls(true);
    clearHideTimer();
    hideTimerRef.current = setTimeout(() => {
      setShowControls(false);
    }, 2500);
  }, [clearHideTimer]);

  const closeLightbox = useCallback(() => {
    clearHideTimer();
    if (historyPushedRef.current) {
      historyPushedRef.current = false;
      window.history.back();
    }
    setSelectedIndex(null);
  }, [clearHideTimer]);

  const showPrev = useCallback((keepHidden = false) => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + PHOTOS.length) % PHOTOS.length,
    );
    if (!keepHidden) revealControlsTemporarily();
  }, [revealControlsTemporarily]);

  const showNext = useCallback((keepHidden = false) => {
    setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % PHOTOS.length));
    if (!keepHidden) revealControlsTemporarily();
  }, [revealControlsTemporarily]);

  const isOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isOpen) {
      clearHideTimer();
      return;
    }

    // Push a history entry so mobile Back button closes fullscreen instead of leaving the site
    if (!historyPushedRef.current) {
      window.history.pushState({ galleryFullscreen: true }, '');
      historyPushedRef.current = true;
    }

    revealControlsTemporarily();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onPopState = () => {
      if (historyPushedRef.current) {
        historyPushedRef.current = false;
      }
      clearHideTimer();
      setSelectedIndex(null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearHideTimer();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleImageTap = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (showControls) {
      clearHideTimer();
      setShowControls(false);
    } else {
      revealControlsTemporarily();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) showNext(true);
      else showPrev(true);
    }
  };

  const selectedPhoto = selectedIndex !== null ? PHOTOS[selectedIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-24">
      <div className="flex items-center gap-4 mb-6 md:mb-10">
        <h3 className="text-2xl md:text-3xl font-bold hero-text-shadow">My Aesthetics</h3>
        <div className="h-px bg-gradient-to-r from-primary/50 via-white/20 to-transparent flex-1" />
      </div>

      {/* Intro Bar */}
      <div className="glass-panel rounded-2xl p-4 sm:p-6 mb-5 md:mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl glass-pill border-primary/30 text-primary shrink-0">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-foreground">Photography Collection</h4>
            <p className="text-xs sm:text-sm text-foreground/80 mt-0.5">
              Tap any photo to view full screen and swipe to browse.
            </p>
          </div>
        </div>
        <span className="px-3.5 py-1.5 rounded-full glass-pill border-primary/35 text-xs font-medium text-primary shrink-0 w-fit">
          {PHOTOS.length} Photos
        </span>
      </div>

      {/* Compact Responsive Grid (2 cols mobile, 3 tablet, 4 desktop) */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 protected-photo"
        onContextMenu={(e) => e.preventDefault()}
      >
        {visiblePhotos.map((photo, idx) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            onContextMenu={(e) => e.preventDefault()}
            aria-label={`Open ${photo.label}`}
            className="glass-card rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary protected-photo"
          >
            <div className="relative aspect-square overflow-hidden bg-black/40">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-full object-cover pointer-events-none protected-photo group-hover:scale-105 transition-transform duration-500"
              />
              {/* Transparent shield blocks long-press save sheet on mobile */}
              <div
                className="absolute inset-0 z-10 protected-photo"
                onContextMenu={(e) => e.preventDefault()}
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 pointer-events-none">
                <span className="text-[11px] font-medium text-foreground px-2 py-0.5 rounded-full glass-pill">
                  {photo.label}
                </span>
                <span className="p-1.5 rounded-full glass-pill border-primary/50 text-primary">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Expand / Collapse Control */}
      {PHOTOS.length > INITIAL_VISIBLE && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-pill border-primary/40 text-sm font-medium text-primary hover:bg-primary/15 transition-all cursor-pointer min-h-[44px]"
          >
            {showAll ? (
              <>
                <ChevronUp className="w-4 h-4" /> Show Less
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" /> View All {PHOTOS.length} Photos
              </>
            )}
          </button>
        </div>
      )}

      {/* True Fullscreen Image Viewer (portaled to body so it floats above the header) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedPhoto && selectedIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closeLightbox}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onContextMenu={(e) => e.preventDefault()}
                className="fixed inset-0 z-[1000] w-screen h-[100dvh] bg-black/96 backdrop-blur-md flex flex-col justify-between protected-photo"
                role="dialog"
                aria-modal="true"
                aria-label={selectedPhoto.alt}
              >
                {/* Floating Top Bar */}
                <motion.div
                  initial={false}
                  animate={{ opacity: showControls ? 1 : 0, y: showControls ? 0 : -12 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className={`relative z-[1020] flex items-center justify-between px-4 sm:px-6 pt-4 pb-2 ${
                    showControls ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <div className="flex items-center gap-3 px-3.5 py-2 rounded-full glass-pill text-xs sm:text-sm font-medium">
                    <span className="text-foreground font-semibold">{selectedPhoto.label}</span>
                    <span className="text-muted-foreground">
                      {selectedIndex + 1} / {PHOTOS.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      closeLightbox();
                    }}
                    className="p-2.5 rounded-full glass-pill border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Close fullscreen view"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </motion.div>

                {/* Fullscreen Image Stage */}
                <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-14 pb-6">
                  <motion.button
                    type="button"
                    initial={false}
                    animate={{ opacity: showControls ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      showPrev();
                    }}
                    className={`absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass-pill border-white/25 text-foreground hover:text-primary hover:border-primary/50 transition-colors z-[1020] cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center ${
                      showControls ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </motion.button>

                  <div
                    onClick={handleImageTap}
                    onContextMenu={(e) => e.preventDefault()}
                    className="relative max-w-full max-h-full flex items-center justify-center protected-photo cursor-pointer"
                  >
                    <img
                      src={selectedPhoto.src}
                      alt={selectedPhoto.alt}
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="max-w-[96vw] max-h-[82dvh] w-auto h-auto object-contain select-none pointer-events-none protected-photo"
                    />
                    {/* Transparent shield blocks mobile hold-to-save menu */}
                    <div
                      className="absolute inset-0 z-10 protected-photo"
                      onContextMenu={(e) => e.preventDefault()}
                    />
                  </div>

                  <motion.button
                    type="button"
                    initial={false}
                    animate={{ opacity: showControls ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      showNext();
                    }}
                    className={`absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass-pill border-white/25 text-foreground hover:text-primary hover:border-primary/50 transition-colors z-[1020] cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center ${
                      showControls ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
