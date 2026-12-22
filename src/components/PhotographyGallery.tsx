import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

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

export default function PhotographyGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const showPrev = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + PHOTOS.length) % PHOTOS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % PHOTOS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  const selectedPhoto = selectedIndex !== null ? PHOTOS[selectedIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-24">
      <div className="flex items-center gap-4 mb-10">
        <h3 className="text-3xl font-bold hero-text-shadow">My Aesthetics</h3>
        <div className="h-px bg-gradient-to-r from-primary/50 via-white/20 to-transparent flex-1" />
      </div>

      {/* Intro Bar */}
      <div className="glass-panel rounded-2xl p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl glass-pill border-primary/30 text-primary shrink-0">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-mono text-base font-bold text-foreground">Photography Collection</h4>
            <p className="text-sm text-foreground/80 mt-0.5">
              A curated collection of frames captured through my lens. Click any photo to view full screen.
            </p>
          </div>
        </div>
        <span className="px-3.5 py-1.5 rounded-full glass-pill border-primary/35 text-xs font-medium text-primary shrink-0 w-fit">
          {PHOTOS.length} Photos
        </span>
      </div>

      {/* Responsive Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {PHOTOS.map((photo, idx) => (
          <motion.div
            key={photo.src}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
            onClick={() => setSelectedIndex(idx)}
            className="break-inside-avoid glass-card rounded-2xl overflow-hidden group cursor-pointer"
          >
            <div className="relative overflow-hidden bg-black/40">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                <span className="font-mono text-xs font-semibold text-foreground px-2.5 py-1 rounded-full glass-pill">
                  {photo.label}
                </span>
                <span className="p-2 rounded-full glass-pill border-primary/50 text-primary">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[90vh] glass-panel rounded-2xl p-3 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-5 right-5 p-2 rounded-lg glass-pill border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-colors z-50 cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showPrev}
                className="absolute left-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass-pill border-white/20 text-foreground hover:text-primary hover:border-primary/50 transition-colors z-50 cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                className="absolute right-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass-pill border-white/20 text-foreground hover:text-primary hover:border-primary/50 transition-colors z-50 cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="max-w-full max-h-[78vh] object-contain mx-auto rounded-xl"
              />

              <div className="mt-3 px-3 py-1.5 flex items-center justify-between gap-4 font-mono text-xs">
                <span className="text-foreground text-sm font-semibold">
                  {selectedPhoto.label}
                </span>
                <span className="text-muted-foreground">
                  {selectedIndex + 1} / {PHOTOS.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
