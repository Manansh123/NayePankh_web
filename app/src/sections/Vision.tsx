import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Vision() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const leftCircleRef = useRef<HTMLDivElement>(null);
  const rightCircleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const quote = quoteRef.current;
    const leftCircle = leftCircleRef.current;
    const rightCircle = rightCircleRef.current;
    if (!section || !quote || !leftCircle || !rightCircle) return;

    // Split quote text into words
    const text = quote.textContent || '';
    const words = text.split(' ');
    quote.innerHTML = words.map((word) => `<span class="vision-word inline-block opacity-0">${word}&nbsp;</span>`).join('');

    const wordEls = quote.querySelectorAll('.vision-word');

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      onEnter: () => {
        // Word-by-word reveal
        gsap.to(wordEls, {
          opacity: 1,
          duration: 0.4,
          stagger: 0.03,
          ease: 'power2.out',
        });

        // Circles float in
        gsap.fromTo(
          leftCircle,
          { x: -80, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
        );
        gsap.fromTo(
          rightCircle,
          { x: 80, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
        );
      },
      once: true,
    });

    // Parallax for circles
    const parallaxTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const y = (self.progress - 0.5) * 60;
        leftCircle.style.transform = `translateY(${y * 0.5}px)`;
        rightCircle.style.transform = `translateY(${-y * 0.5}px)`;
      },
    });

    return () => {
      trigger.kill();
      parallaxTrigger.kill();
    };
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="relative py-24 md:py-[120px] px-6 md:px-[5vw] overflow-hidden bg-[var(--color-bg)] transition-colors duration-300"
    >
      {/* Left Circle Image */}
      <div
        ref={leftCircleRef}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[150px] h-[150px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden opacity-0 hidden md:block"
        style={{ transform: 'translateX(-50%)' }}
      >
        <img
          src="/assets/asset_4.jpg"
          alt="Children"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Circle Image */}
      <div
        ref={rightCircleRef}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[150px] h-[150px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden opacity-0 hidden md:block"
        style={{ transform: 'translateX(50%)' }}
      >
        <img
          src="/assets/asset_5.jpg"
          alt="Team"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Quote Content */}
      <div className="max-w-[800px] mx-auto text-center relative z-10">
        <blockquote
          ref={quoteRef}
          className="font-display text-xl md:text-[28px] italic mb-8 text-[var(--color-text)]"
          style={{ lineHeight: 1.5 }}
        >
          NayePankh Foundation works with a vision to create a society where
          children can prosper to their complete potential and enjoy equality in
          its true essence.
        </blockquote>
        <span
          className="text-xs uppercase tracking-[2px] font-medium text-[var(--color-accent)]"
        >
          — OUR VISION
        </span>
      </div>
    </section>
  );
}
