import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { HERO_MEDIA } from '../../data/mockData';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.12 },
        { scale: 1, duration: 1.8, ease: 'power3.out' }
      );

      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
      );

      gsap.fromTo(
        subRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[100svh] overflow-hidden bg-[#0b0a09] text-[#f5f1eb] flex flex-col justify-end"
    >
      <img
        ref={imgRef}
        src={HERO_MEDIA.image}
        alt={HERO_MEDIA.alt}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
      />
      <div className="absolute inset-0 bg-[#0b0a09]/35" />

      <div className="relative z-10 px-6 md:px-14 pb-12 md:pb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#d4c4a8] mb-4">
            Autumn / Winter Campaign
          </p>
          <h1
            ref={titleRef}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-light leading-[0.92] tracking-[-0.02em]"
          >
            Quiet
            <br />
            Permanence
          </h1>
        </div>

        <div ref={subRef} className="flex flex-col items-start md:items-end gap-6">
          <p className="max-w-xs text-sm text-[#f5f1eb]/80 md:text-right leading-relaxed">
            Sculptural 18k gold and ethical diamonds crafted for understated permanence.
          </p>
          <Link
            to="/collections"
            className="inline-flex items-center gap-3 border border-[#d4c4a8]/60 px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#f5f1eb] hover:text-[#0b0a09] transition-colors duration-300"
          >
            <span>Explore Collections</span>
            <ArrowDownRight size={15} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <div className="relative z-10 px-6 md:px-14 pb-5 flex justify-between items-center text-[11px] uppercase tracking-[0.22em] text-[#f5f1eb]/60 border-t border-[#f5f1eb]/15 pt-4">
        <span>Scroll to discover</span>
        <span>01 / 08</span>
      </div>
    </section>
  );
}
