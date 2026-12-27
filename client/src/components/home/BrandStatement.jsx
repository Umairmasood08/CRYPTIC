import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStatement() {
  const sectionRef = useRef(null);
  const leftLineRef = useRef(null);
  const rightLineRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftLineRef.current,
        { xPercent: -14, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'center center',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        rightLineRef.current,
        { xPercent: 14, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'center center',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        captionRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#f5f1eb] text-[#0b0a09] py-28 md:py-44 px-6 md:px-14"
    >
      <div className="max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-10">
          The Philosophy
        </p>

        <div className="space-y-2 md:space-y-4">
          <h2
            ref={leftLineRef}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-light tracking-[-0.02em] leading-[0.95]"
          >
            SCULPTED IN
          </h2>
          <h2
            ref={rightLineRef}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-light tracking-[-0.02em] leading-[0.95] text-right italic text-[#3d352e]"
          >
            ETERNAL GOLD
          </h2>
        </div>

        <div
          ref={captionRef}
          className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
        >
          <p className="md:col-start-7 md:col-span-5 text-sm md:text-base text-[#3d352e] leading-relaxed">
            Each CRYPTIC piece is conceived as wearable architecture—balancing raw
            tactility with restraint. Forged in small batches from recycled 18k gold
            and conflict-free stones.
          </p>
        </div>
      </div>
    </section>
  );
}
