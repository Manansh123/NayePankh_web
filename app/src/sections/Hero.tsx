import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { galleryImages } from '@/lib/galleryImages';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const content = contentRef.current;
    const backgrounds = bgRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!content || backgrounds.length === 0) return;

    gsap.fromTo(
      content.querySelectorAll('.hero-anim'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.3,
      }
    );

    backgrounds[0].style.opacity = '1';

    const crossfade = gsap.timeline({ repeat: -1 });
    backgrounds.forEach((bg, i) => {
      const next = backgrounds[(i + 1) % backgrounds.length];
      crossfade.to(bg, { opacity: 0, duration: 2, ease: 'power2.inOut', delay: 4 });
      crossfade.to(next, { opacity: 1, duration: 2, ease: 'power2.inOut' }, '<');
    });

    backgrounds.forEach((bg, i) => {
      gsap.to(bg, {
        scale: 1.08,
        duration: 12 + i * 2,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      });
    });

    return () => {
      crossfade.kill();
      gsap.killTweensOf(backgrounds);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      <div className="absolute inset-0 overflow-hidden">
        {galleryImages.map((image, i) => (
          <div
            key={image.src}
            ref={(el) => {
              bgRefs.current[i] = el;
            }}
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            style={{
              backgroundImage: `url(${image.src})`,
              opacity: i === 0 ? 1 : 0,
              transform: 'scale(1)',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[rgba(31,27,24,0.55)]" />

      <div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col justify-end pb-20 px-6 md:px-[5vw] max-w-[1200px] mx-auto"
      >
        <span className="hero-anim font-accent text-sm md:text-base tracking-[2px] mb-4 block text-[var(--color-accent)]">
          UP GOVT. | 80G &amp; 12A REGISTERED NGO
        </span>
        <h1 className="hero-anim hero-heading mb-6 text-inverse">
          It&apos;s that easy to<br />
          bring a smile on<br />
          their faces
        </h1>
        <p
          className="hero-anim text-base md:text-lg font-light mb-8 max-w-[500px] text-inverse-muted"
          style={{ lineHeight: 1.7 }}
        >
          We don&apos;t ask for much, just help us with what you can — Be it Money,
          Skill or Your Time
        </p>
        <div className="hero-anim flex flex-wrap gap-4">
          <a
            href="#footer"
            className="inline-block text-sm uppercase tracking-[1px] font-medium px-9 py-3.5 rounded-[30px] border-[1.5px] border-[var(--color-inverse-text)] text-inverse bg-transparent transition-all duration-300 w-fit hover:bg-[var(--color-inverse-text)] hover:text-[var(--color-inverse-bg)]"
          >
            Donate Now
          </a>
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block text-sm uppercase tracking-[1px] font-medium px-9 py-3.5 rounded-[30px] border-[1.5px] border-[var(--color-inverse-text-subtle)] text-inverse-muted bg-transparent transition-all duration-300 w-fit hover:border-[var(--color-inverse-text)] hover:bg-[rgba(246,244,241,0.1)]"
          >
            View Gallery
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown size={24} className="text-inverse-subtle" />
      </div>
    </section>
  );
}
