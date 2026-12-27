import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOODBOARD_IMAGES } from '../../data/mockData';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialMoodboard() {
  const sectionRef = useRef(null);
  const masksRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      masksRef.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
            },
          }
        );

        // Subtle vertical parallax on alternating items
        gsap.to(el, {
          y: idx % 2 === 0 ? -24 : 24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="moodboard"
      ref={sectionRef}
      className="w-full bg-[#f5f1eb] text-[#0b0a09] py-28 md:py-40 px-6 md:px-14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-light max-w-2xl leading-[0.95]">
            A Study in Light, Form &amp; Shadow
          </h2>
          <span className="text-xs uppercase tracking-[0.22em] text-[#6e655d]">
            Editorial Moodboard
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div
            ref={(el) => {
              masksRef.current[0] = el;
            }}
            className="md:col-span-5"
          >
            <div className="aspect-[3/4] overflow-hidden bg-[#1a1816]">
              <img
                src={MOODBOARD_IMAGES[0].image}
                alt={MOODBOARD_IMAGES[0].caption}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#6e655d]">
              {MOODBOARD_IMAGES[0].caption}
            </p>
          </div>

          <div
            ref={(el) => {
              masksRef.current[1] = el;
            }}
            className="md:col-span-6 md:col-start-7 md:mt-24"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#1a1816]">
              <img
                src={MOODBOARD_IMAGES[1].image}
                alt={MOODBOARD_IMAGES[1].caption}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#6e655d]">
              {MOODBOARD_IMAGES[1].caption}
            </p>
          </div>

          <div
            ref={(el) => {
              masksRef.current[2] = el;
            }}
            className="md:col-span-4 md:col-start-2 md:-mt-12"
          >
            <div className="aspect-square overflow-hidden bg-[#1a1816]">
              <img
                src={MOODBOARD_IMAGES[2].image}
                alt={MOODBOARD_IMAGES[2].caption}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#6e655d]">
              {MOODBOARD_IMAGES[2].caption}
            </p>
          </div>

          <div
            ref={(el) => {
              masksRef.current[3] = el;
            }}
            className="md:col-span-5 md:col-start-8"
          >
            <div className="aspect-[3/4] overflow-hidden bg-[#1a1816]">
              <img
                src={MOODBOARD_IMAGES[3].image}
                alt={MOODBOARD_IMAGES[3].caption}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#6e655d]">
              {MOODBOARD_IMAGES[3].caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
