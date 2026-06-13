import { useCallback, useEffect, useRef, useState } from 'react';
import { Expand, Newspaper } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { newspaperFeatures } from '@/lib/siteContent';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

export default function NewspaperRecognition() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          section.querySelectorAll('.press-anim'),
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out' }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, []);

  const openLightbox = useCallback((index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  }, []);

  return (
    <>
      <section
        id="newspaper"
        ref={sectionRef}
        aria-labelledby="newspaper-heading"
        className="py-24 md:py-[100px] px-6 md:px-[5vw] bg-[var(--color-surface)] transition-colors duration-300"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="press-anim flex items-start gap-3 mb-4 opacity-0">
            <Newspaper size={20} className="text-[var(--color-accent)] mt-1 shrink-0" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[2.5px] font-medium text-[var(--color-accent)]">
              Media &amp; Recognition
            </span>
          </div>
          <h2
            id="newspaper-heading"
            className="press-anim font-heading text-3xl md:text-[2.75rem] font-semibold mb-4 text-[var(--color-text)] opacity-0"
            style={{ lineHeight: 1.15 }}
          >
            Newspaper Recognition
          </h2>
          <p
            className="press-anim text-base font-light max-w-[640px] mb-12 text-[var(--color-muted)] opacity-0"
            style={{ lineHeight: 1.75 }}
          >
            Our work has been recognized in newspapers and media outlets for creating meaningful change
            in communities across Kanpur, Ghaziabad, and beyond.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {newspaperFeatures.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => openLightbox(i)}
                className="press-anim group text-left rounded-xl overflow-hidden border border-[var(--color-border-subtle)] bg-[var(--color-bg)] shadow-sm hover:shadow-md transition-all duration-300 opacity-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[rgba(31,27,24,0.3)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Expand size={24} className="text-inverse" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-base font-semibold mb-2 text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          className="max-w-4xl w-[calc(100%-2rem)] p-0 overflow-hidden bg-[var(--color-inverse-bg)] border-[var(--color-inverse-border)]"
          showCloseButton
        >
          <DialogTitle className="sr-only">{newspaperFeatures[activeIndex]?.title}</DialogTitle>
          <div className="relative max-h-[85vh] overflow-auto">
            <img
              src={newspaperFeatures[activeIndex]?.src}
              alt={newspaperFeatures[activeIndex]?.title}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="px-6 py-4 bg-[var(--color-inverse-bg-alt)]">
            <p className="font-heading text-sm font-semibold text-inverse">
              {newspaperFeatures[activeIndex]?.title}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
