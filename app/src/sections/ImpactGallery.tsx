import { useCallback, useEffect, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useEmblaCarousel from 'embla-carousel-react';
import { galleryImages } from '@/lib/galleryImages';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';

gsap.registerPlugin(ScrollTrigger);

export default function ImpactGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxApi, setLightboxApi] = useState<CarouselApi>();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    dragFree: true,
  });

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          header.querySelectorAll('.gallery-anim'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
        );
        gsap.fromTo(
          section.querySelectorAll('.gallery-card'),
          { y: 40, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            delay: 0.2,
          }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 3500);
    return () => clearInterval(interval);
  }, [emblaApi]);

  const openLightbox = useCallback((index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  }, []);

  useEffect(() => {
    if (!lightboxApi || !lightboxOpen) return;
    lightboxApi.scrollTo(activeIndex, true);
  }, [lightboxApi, lightboxOpen, activeIndex]);

  useEffect(() => {
    if (!lightboxOpen || !lightboxApi) return;
    const interval = setInterval(() => {
      lightboxApi.scrollNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [lightboxOpen, lightboxApi]);

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="py-24 md:py-[100px] px-6 md:px-[5vw] bg-[var(--color-surface)] transition-colors duration-300"
      >
        <div ref={headerRef} className="max-w-[1200px] mx-auto mb-12">
          <span className="gallery-anim block text-xs uppercase tracking-[2.5px] font-medium mb-4 text-[var(--color-accent)]">
            OUR IMPACT
          </span>
          <h2 className="gallery-anim font-heading text-3xl md:text-[2.75rem] font-semibold tracking-[-0.5px] mb-4 text-[var(--color-text)]">
            Moments that matter
          </h2>
          <p className="gallery-anim text-base font-light max-w-[520px] text-[var(--color-muted)]" style={{ lineHeight: 1.75 }}>
            Every photo tells a story of hope, community, and the change we create
            together. Click any image to explore the full gallery.
          </p>
        </div>

        <div className="max-w-[1200px] mx-auto mb-10 overflow-hidden">
          <div ref={emblaRef} className="overflow-hidden rounded-xl">
            <div className="flex gap-4">
              {galleryImages.map((image, i) => (
                <button
                  key={`strip-${image.src}`}
                  type="button"
                  onClick={() => openLightbox(i)}
                  className="gallery-card relative flex-[0_0_75%] sm:flex-[0_0_45%] md:flex-[0_0_32%] aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer opacity-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(31,27,24,0.55)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                    <span className="text-sm text-inverse font-medium">{image.alt}</span>
                    <Expand size={18} className="text-inverse-muted" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((image, i) => (
            <button
              key={`grid-${image.src}`}
              type="button"
              onClick={() => openLightbox(i)}
              className={`gallery-card relative rounded-xl overflow-hidden group cursor-pointer opacity-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                i === 0 ? 'col-span-2 md:col-span-1 md:row-span-2 aspect-[16/10] md:aspect-auto md:min-h-[320px]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[rgba(31,27,24,0.25)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Expand size={24} className="text-inverse" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          className="max-w-4xl w-[calc(100%-2rem)] p-0 overflow-hidden bg-[var(--color-inverse-bg)] border-[var(--color-inverse-border)]"
          showCloseButton
        >
          <DialogTitle className="sr-only">Photo gallery slideshow</DialogTitle>
          <Carousel
            setApi={setLightboxApi}
            opts={{ loop: true, startIndex: activeIndex }}
            className="w-full"
          >
            <CarouselContent>
              {galleryImages.map((image) => (
                <CarouselItem key={`lightbox-${image.src}`}>
                  <div className="relative aspect-[16/10] w-full">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 px-6 py-4 bg-gradient-to-t from-[rgba(31,27,24,0.85)] to-transparent">
                      <p className="text-inverse text-sm font-medium">{image.alt}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-3 border-none bg-[rgba(31,27,24,0.6)] text-inverse hover:bg-[rgba(31,27,24,0.85)]" />
            <CarouselNext className="right-3 border-none bg-[rgba(31,27,24,0.6)] text-inverse hover:bg-[rgba(31,27,24,0.85)]" />
          </Carousel>
        </DialogContent>
      </Dialog>
    </>
  );
}
