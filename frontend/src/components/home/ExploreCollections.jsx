import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../../data/mockData';

gsap.registerPlugin(ScrollTrigger);

export default function ExploreCollections() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="w-full bg-[#faf8f5] text-[#0b0a09] py-24 md:py-36 px-6 md:px-14 border-t border-[#6e655d]/20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-3">
            Explore Collections
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light">
            Four Signature Forms
          </h2>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
          Rings · Necklaces · Earrings · Bracelets
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {COLLECTIONS.map((col, idx) => (
          <Link
            key={col.id}
            to={col.href}
            ref={(el) => {
              cardsRef.current[idx] = el;
            }}
            className="group block"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#1a1816]">
              <img
                src={col.image}
                alt={col.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-start justify-between border-b border-[#6e655d]/25 pb-3">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-light">
                  {col.title}
                </h3>
                <p className="text-xs text-[#6e655d] mt-1">{col.subtitle}</p>
              </div>
              <ArrowUpRight
                size={18}
                strokeWidth={1.5}
                className="text-[#6e655d] group-hover:text-[#0b0a09] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
