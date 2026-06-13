import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, Expand } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { certificates } from '@/lib/siteContent';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

export default function OurCertificates() {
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
          section.querySelectorAll('.cert-anim'),
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out' }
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
        id="certificates"
        ref={sectionRef}
        aria-labelledby="certificates-heading"
        className="py-24 md:py-[100px] px-6 md:px-[5vw] bg-[var(--color-bg)] transition-colors duration-300"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="cert-anim flex items-start gap-3 mb-4 opacity-0">
            <Award size={20} className="text-[var(--color-accent)] mt-1 shrink-0" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[2.5px] font-medium text-[var(--color-accent)]">
              Legal &amp; Compliance
            </span>
          </div>
          <h2
            id="certificates-heading"
            className="cert-anim font-heading text-3xl md:text-[2.75rem] font-semibold mb-4 text-[var(--color-text)] opacity-0"
            style={{ lineHeight: 1.15 }}
          >
            Our Certificates
          </h2>
          <p
            className="cert-anim text-base font-light max-w-[640px] mb-12 text-[var(--color-muted)] opacity-0"
            style={{ lineHeight: 1.75 }}
          >
            NayePankh Foundation is a government-registered NGO with valid 80G and 12A certifications.
            Your donations are transparent, accountable, and eligible for tax benefits under Indian law.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {certificates.map((cert, i) => (
              <button
                key={cert.src}
                type="button"
                onClick={() => openLightbox(i)}
                className="cert-anim group text-left rounded-xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border-subtle)] shadow-sm hover:shadow-md transition-all duration-300 opacity-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-white">
                  <img
                    src={cert.src}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[rgba(31,27,24,0.35)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Expand size={22} className="text-inverse" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-sm font-semibold mb-1.5 text-[var(--color-text)]">
                    {cert.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--color-muted)]">{cert.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          className="max-w-3xl w-[calc(100%-2rem)] p-0 overflow-hidden bg-[var(--color-inverse-bg)] border-[var(--color-inverse-border)]"
          showCloseButton
        >
          <DialogTitle className="sr-only">{certificates[activeIndex]?.title}</DialogTitle>
          <div className="relative max-h-[85vh] overflow-auto bg-white">
            <img
              src={certificates[activeIndex]?.src}
              alt={certificates[activeIndex]?.title}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="px-6 py-4 bg-[var(--color-inverse-bg-alt)]">
            <p className="font-heading text-sm font-semibold text-inverse">
              {certificates[activeIndex]?.title}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
