import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Linkedin, Youtube, Facebook, Twitter } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/nayepankhfoundation', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/nayepankh', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://www.youtube.com/@nayepankhfoundation', label: 'YouTube' },
  { icon: Facebook, href: 'https://www.facebook.com/nayepankhfoundation', label: 'Facebook' },
  { icon: Twitter, href: 'https://www.twitter.com/nayepankh', label: 'X' },
];

const footerLinks = [
  { label: 'Our Certificates', href: '#certificates' },
  { label: 'Newspaper Recognition', href: '#newspaper' },
  { label: 'Contact Us', href: '#footer' },
  { label: 'Terms and Conditions', href: 'https://nayepankh.com/terms-and-conditions' },
  { label: 'Privacy Policy', href: 'https://nayepankh.com/privacy-policy' },
  { label: 'Cancellation and Refund', href: 'https://nayepankh.com/cancellation-and-refund' },
];

export default function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const animEls = content.querySelectorAll('.footer-anim');

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(
          animEls,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
        );
      },
      once: true,
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <footer
      id="footer"
      ref={sectionRef}
      className="section-inverse transition-colors duration-300"
    >
      <div
        ref={contentRef}
        className="max-w-[1200px] mx-auto px-6 md:px-[5vw] pt-16 md:pt-20 pb-12"
      >
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="footer-anim">
            <h3 className="font-heading text-3xl md:text-[2.5rem] font-semibold mb-6 text-inverse">
              Get in touch
            </h3>
            <a
              href="mailto:contact@nayepankh.com"
              className="block text-[15px] mb-2 transition-colors duration-200 hover:underline text-[var(--color-accent)]"
            >
              contact@nayepankh.com
            </a>
            <p className="text-[15px] mb-8 text-inverse-muted">
              Mobile No: +91- 8318500748
            </p>

            <p className="text-xs uppercase tracking-[2px] font-medium mb-4 text-inverse-subtle">
              Follow us
            </p>
            <div className="flex gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 text-inverse-muted hover:text-[var(--color-accent)]"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-anim flex flex-col items-start md:items-end">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={
                  link.href.startsWith('#')
                    ? (e) => {
                        e.preventDefault();
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                      }
                    : undefined
                }
                className="text-sm transition-colors duration-200 py-1 text-inverse-muted hover:text-inverse"
                style={{ lineHeight: 2.2 }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full h-[200px] md:h-[300px] relative overflow-hidden">
        <img
          src="/assets/asset_6.jpg"
          alt="Community"
          className="w-full h-full object-cover"
          style={{ opacity: 0.4 }}
        />
      </div>

      <div
        className="max-w-[1200px] mx-auto px-6 md:px-[5vw] py-6 flex flex-col sm:flex-row justify-between items-center gap-4"
        style={{ borderTop: '1px solid var(--color-inverse-border)' }}
      >
        <span className="font-heading text-base font-semibold text-inverse-subtle">
          NayePankh Foundation
        </span>
        <span className="text-xs text-inverse-subtle">
          A non-profit organization. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
