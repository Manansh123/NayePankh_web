import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function JoinTeam() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    if (!section || !image || !text) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      onEnter: () => {
        // Curtain-wipe reveal for image
        gsap.fromTo(
          image,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power3.inOut' }
        );

        // Text stagger in
        const textEls = text.querySelectorAll('.team-anim');
        gsap.fromTo(
          textEls,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.4 }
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
      id="team"
      ref={sectionRef}
      className="py-24 md:py-[100px] px-6 md:px-[5vw] section-inverse transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-stretch gap-0">
        {/* Image */}
        <div className="w-full md:w-1/2">
          <div
            ref={imageRef}
            className="overflow-hidden rounded-xl md:rounded-r-none"
            style={{ clipPath: 'inset(0 100% 0 0)' }}
          >
            <img
              src="/assets/asset_5.jpg"
              alt="NayePankh Team"
              className="w-full aspect-[3/4] object-cover"
            />
          </div>
        </div>

        {/* Text Content */}
        <div
          ref={textRef}
          className="w-full md:w-1/2 flex flex-col justify-center py-8 md:py-0 md:px-16"
        >
          <span
            className="team-anim text-xs uppercase tracking-[2.5px] font-medium mb-3 text-[var(--color-accent)]"
          >
            JOIN OUR
          </span>
          <h2
            className="team-anim font-heading text-5xl md:text-6xl font-semibold mb-6 text-inverse"
            style={{ lineHeight: 1.15 }}
          >
            TEAM
          </h2>
          <p
            className="team-anim text-[15px] font-light mb-8 max-w-[440px] text-inverse-muted"
            style={{ lineHeight: 1.8 }}
          >
            Join our team and make a difference in the lives of those in need. At
            NayePankh Foundation, we are committed to creating positive change and
            empowering communities. By joining our team, you will have the
            opportunity to contribute your time, skills, and ideas to help make a
            real impact. Whether you are passionate about education, health, or
            providing support during times of crisis, there is a place for you on
            our team. Join us today and be a part of an organization that is
            making a difference, one person at a time.
          </p>
          <a
            href="#footer"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#footer')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="team-anim inline-block text-sm uppercase tracking-[1px] font-medium px-9 py-3.5 rounded-[30px] transition-all duration-200 w-fit bg-[var(--color-accent)] text-inverse hover:bg-[var(--color-accent-hover)]"
          >
            JOIN US
          </a>
        </div>
      </div>
    </section>
  );
}
