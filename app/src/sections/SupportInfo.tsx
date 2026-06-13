import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SupportInfo() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cols = section.querySelectorAll('.support-col');

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(
          cols,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.2, ease: 'power3.out' }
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
      className="py-12 md:py-[60px] px-6 md:px-[5vw] border-t section-inverse-alt transition-colors duration-300"
      style={{ borderColor: 'var(--color-inverse-border)' }}
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        <p
          className="support-col text-[15px] opacity-0 text-inverse-muted"
        >
          All our efforts are made possible only because of your support
        </p>
        <p
          className="support-col text-[15px] opacity-0 md:text-right text-inverse-muted"
        >
          Your donations are tax exempted under 80G of the Indian Income Tax Act
        </p>
      </div>
    </section>
  );
}
