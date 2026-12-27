import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NEW_ARRIVALS } from '../../data/mockData';

gsap.registerPlugin(ScrollTrigger);

export default function NewArrivals() {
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
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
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
      id="arrivals"
      ref={sectionRef}
      className="w-full bg-[#faf8f5] text-[#0b0a09] py-24 md:py-36 px-6 md:px-14"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-3">
            New Arrivals
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light">
            Latest from the Atelier
          </h2>
        </div>
        <span className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
          Hover to view alternate angle
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {NEW_ARRIVALS.map((item, idx) => {
          const slug = item.name.toLowerCase().replace(/\s+/g, '-');
          return (
            <Link
              key={item.id}
              to={`/products/${slug}`}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f1eb]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                />
                <img
                  src={item.hoverImage}
                  alt={`${item.name} alternate view`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-[#6e655d]/20 pb-3">
                <div>
                  <h3 className="font-display text-2xl font-light">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#6e655d] mt-1">{item.material}</p>
                </div>
                <span className="text-sm text-[#0b0a09]">{item.price}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
