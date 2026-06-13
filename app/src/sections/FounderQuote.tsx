import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FounderQuote() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const quote = quoteRef.current;
    if (!section || !quote) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo(
          quote.querySelectorAll('.founder-anim'),
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
          }
        );
      },
      once: true,
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-[120px] px-6 md:px-[5vw] section-inverse-alt transition-colors duration-300"
    >
      <div
        ref={quoteRef}
        className="max-w-[800px] mx-auto text-center"
      >
        <blockquote
          className="founder-anim font-display text-2xl sm:text-3xl md:text-[42px] mb-10 text-inverse"
          style={{ lineHeight: 1.35 }}
        >
          &ldquo;If we all do something, then together there is no problem that we
          cannot solve!&rdquo;
        </blockquote>
        <p
          className="founder-anim text-xs uppercase tracking-[3px] font-medium mb-2 text-[var(--color-accent)]"
        >
          PRASHANT SHUKLA
        </p>
        <p
          className="founder-anim text-sm font-light text-inverse-muted"
        >
          Founder &amp; President, NayePankh Foundation
        </p>
      </div>
    </section>
  );
}
