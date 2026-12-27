import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAMPAIGN_FILM_MEDIA } from '../../data/mockData';

gsap.registerPlugin(ScrollTrigger);

export default function CampaignFilm() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.15 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="campaign"
      ref={sectionRef}
      className="relative w-full h-[90svh] overflow-hidden bg-[#0b0a09] text-[#f5f1eb] flex items-center justify-center"
    >
      <img
        ref={imgRef}
        src={CAMPAIGN_FILM_MEDIA.poster}
        alt={CAMPAIGN_FILM_MEDIA.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-[#0b0a09]/40" />

      <div ref={textRef} className="relative z-10 text-center px-6 max-w-4xl">
        <p className="text-xs uppercase tracking-[0.28em] text-[#d4c4a8] mb-5">
          {CAMPAIGN_FILM_MEDIA.subtitle}
        </p>
        <h2 className="font-display text-6xl sm:text-7xl md:text-9xl font-light tracking-[-0.02em]">
          {CAMPAIGN_FILM_MEDIA.title}
        </h2>
        <p className="mt-6 text-sm text-[#f5f1eb]/75 max-w-md mx-auto leading-relaxed">
          Crafted in shadow and warm gold. An intimate study of weight,
          proportion, and quiet permanence.
        </p>
      </div>
    </section>
  );
}
