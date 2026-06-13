import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from '../hooks/useInView';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isInView) return;
    const image = imageRef.current;
    const text = textRef.current;
    if (!image || !text) return;

    gsap.fromTo(
      image,
      { x: -60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    const textEls = text.querySelectorAll('.about-anim');
    gsap.fromTo(
      textEls,
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
    );
  }, [isInView]);

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 md:py-[100px] px-6 md:px-[5vw]"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Image */}
        <div
          ref={imageRef}
          className="w-full md:w-[45%] opacity-0"
        >
          <div
            className="rounded-xl overflow-hidden"
            style={{
              boxShadow: '0 20px 60px rgba(31, 27, 24, 0.12)',
            }}
          >
            <img
              src="/assets/asset_2.jpg"
              alt="Smiling child"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
        </div>

        {/* Text Content */}
        <div
          ref={textRef}
          className="w-full md:w-[55%] md:pl-16"
        >
          <span
            className="about-anim block text-xs uppercase tracking-[2.5px] font-medium mb-4 text-[var(--color-accent)]"
          >
            ABOUT US
          </span>
          <h2
            className="about-anim font-heading text-3xl md:text-[2.75rem] font-semibold tracking-[-0.5px] mb-6 text-[var(--color-text)]"
            style={{ lineHeight: 1.15 }}
          >
            Think global,<br />
            Act local.
          </h2>
          <p
            className="about-anim text-base font-light mb-8 max-w-[480px] text-[var(--color-muted)]"
            style={{ lineHeight: 1.75 }}
          >
            &quot;NayePankh Foundation&quot; is a non governmental organisation with a
            strong desire to help the society and make it a better place for all,
            by doing everything in our power and to make our vision successful we
            would require your vital support. Service to mankind is the service to
            god. Let&apos;s revolutionise the society together!.
          </p>
          <div className="about-anim flex flex-wrap gap-4">
            <a
              href="#welcome"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#welcome')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm uppercase tracking-[1px] font-medium px-7 py-3 rounded-lg transition-all duration-200 bg-[var(--color-btn-primary-bg)] text-[var(--color-btn-primary-text)] hover:bg-[var(--color-accent)]"
            >
              LEARN MORE
            </a>
            <a
              href="#certificates"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#certificates')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm uppercase tracking-[1px] font-medium px-7 py-3 rounded-lg border-[1.5px] border-[var(--color-text)] text-[var(--color-text)] bg-transparent transition-all duration-200 hover:bg-[var(--color-text)] hover:text-[var(--color-bg)]"
            >
              OUR CERTIFICATES
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
