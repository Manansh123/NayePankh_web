import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WelcomeBanner() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          content.querySelectorAll('.welcome-anim'),
          { opacity: 0, scale: 0.95, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power2.out',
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
      id="welcome"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '60vh', minHeight: 400 }}
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/assets/asset_3.jpg)',
          backgroundAttachment: 'fixed',
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-[rgba(31,27,24,0.5)]" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <h2
          className="welcome-anim font-heading text-3xl sm:text-4xl md:text-5xl font-semibold mb-3 text-inverse"
          style={{
            textShadow: '0 4px 30px rgba(0,0,0,0.3)',
            lineHeight: 1.15,
          }}
        >
          Welcome to<br />
          NayePankh Foundation
        </h2>
        <span
          className="welcome-anim text-xs uppercase tracking-[2px] font-medium mb-4 text-[var(--color-accent)]"
        >
          UP GOVT. | 80G &amp; 12A Registered
        </span>
        <p
          className="welcome-anim text-base max-w-[600px] text-inverse-muted"
          style={{ lineHeight: 1.7 }}
        >
          We are one of the Biggest Student led NGO of India with its operations
          extended in the city of Kanpur, Ghaziabad and various other cities.
        </p>
      </div>
    </section>
  );
}
