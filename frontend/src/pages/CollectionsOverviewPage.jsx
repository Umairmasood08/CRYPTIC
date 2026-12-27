import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { COLLECTIONS } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

const EXHIBITION_LAYOUT = [
  {
    // Rings — top-left asymmetric placement
    wrapperClass: 'lg:col-span-5 lg:col-start-2 lg:mt-4',
    titleDirection: -60,
    scrollSpeed: -45,
    floatY: -14,
    floatDuration: 3.6,
  },
  {
    // Necklaces — offset right
    wrapperClass: 'lg:col-span-5 lg:col-start-8 lg:mt-32',
    titleDirection: 60,
    scrollSpeed: 55,
    floatY: -18,
    floatDuration: 4.2,
  },
  {
    // Earrings — lower-left
    wrapperClass: 'lg:col-span-5 lg:col-start-1 lg:mt-16',
    titleDirection: -70,
    scrollSpeed: -35,
    floatY: -12,
    floatDuration: 3.9,
  },
  {
    // Bracelets — lower-right
    wrapperClass: 'lg:col-span-5 lg:col-start-7 lg:mt-40',
    titleDirection: 70,
    scrollSpeed: 40,
    floatY: -16,
    floatDuration: 4.4,
  },
];

export default function CollectionsOverviewPage() {
  useSmoothScroll();

  const exhibitionRef = useRef(null);
  const itemRefs = useRef([]);
  const titleRefs = useRef([]);
  const floatTweensRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const cfg = EXHIBITION_LAYOUT[idx];

        // Subtle idle floating animation
        const floatTween = gsap.to(el, {
          y: cfg.floatY,
          duration: cfg.floatDuration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        floatTweensRef.current[idx] = floatTween;

        // Scroll-controlled movement, scale, and opacity
        gsap.fromTo(
          el,
          { scale: 0.94, opacity: 0.7 },
          {
            scale: 1,
            opacity: 1,
            yPercent: cfg.scrollSpeed * 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'bottom 15%',
              scrub: 1,
            },
          }
        );

        // Oversized collection name entering from left or right
        const titleEl = titleRefs.current[idx];
        if (titleEl) {
          gsap.fromTo(
            titleEl,
            { x: cfg.titleDirection, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
              },
            }
          );
        }
      });
    }, exhibitionRef);

    return () => {
      floatTweensRef.current = [];
      ctx.revert();
    };
  }, []);

  const pauseFloat = (idx) => {
    floatTweensRef.current[idx]?.pause();
  };

  const resumeFloat = (idx) => {
    floatTweensRef.current[idx]?.play();
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f1eb] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main ref={exhibitionRef} className="flex-1 pt-28 md:pt-36 pb-28 md:pb-40">
        {/* Minimal Exhibition Header */}
        <header className="px-6 md:px-14 mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#6e655d] mb-3">
              Interactive Exhibition
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-light leading-[0.92]">
              The Collections
            </h1>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#0b0a09] border-b border-[#0b0a09] pb-1 hover:text-[#6e655d] hover:border-[#6e655d] transition-colors self-start"
          >
            <span>View Complete Archive</span>
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </header>

        {/* Asymmetric Floating Jewellery Exhibition */}
        <section
          aria-label="Jewellery Collections Exhibition"
          className="px-6 md:px-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-20 sm:gap-x-10 lg:gap-y-24 items-center"
        >
          {COLLECTIONS.map((col, idx) => {
            const cfg = EXHIBITION_LAYOUT[idx];
            return (
              <div key={col.id} className={cfg.wrapperClass}>
                <Link
                  to={col.href}
                  onMouseEnter={() => pauseFloat(idx)}
                  onMouseLeave={() => resumeFloat(idx)}
                  onFocus={() => pauseFloat(idx)}
                  onBlur={() => resumeFloat(idx)}
                  className="group relative flex flex-col items-center text-center focus:outline-none"
                >
                  {/* Transparent-background floating jewellery object */}
                  <div
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 flex items-center justify-center transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105"
                  >
                    <img
                      src={col.floatingImage}
                      alt={col.title}
                      className="w-full h-full object-contain select-none pointer-events-none"
                    />
                  </div>

                  {/* Oversized Collection Name */}
                  <h2
                    ref={(el) => {
                      titleRefs.current[idx] = el;
                    }}
                    className="font-display text-5xl sm:text-6xl md:text-7xl font-light tracking-[-0.02em] mt-2 text-[#0b0a09] group-hover:text-[#3d352e] transition-colors"
                  >
                    {col.title}
                  </h2>

                  <p className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mt-2">
                    {col.subtitle}
                  </p>

                  {/* Explore Collection Label revealed on hover/focus */}
                  <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#0b0a09] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
                    <span>Explore Collection</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </span>
                </Link>
              </div>
            );
          })}
        </section>
      </main>

      <Footer />
    </div>
  );
}
