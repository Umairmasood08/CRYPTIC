import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { COLLECTIONS } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

export default function CollectionsOverviewPage() {
  useSmoothScroll();

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const scrollTriggerRef = useRef(null);

  const activeCollection = COLLECTIONS[activeIndex] || COLLECTIONS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return undefined;

      const totalSlides = COLLECTIONS.length;
      const getDistance = () => -(track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: getDistance,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.abs(getDistance())}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (totalSlides - 1),
            duration: { min: 0.25, max: 0.55 },
            ease: 'power2.out',
          },
          onUpdate: (self) => {
            const idx = Math.round(self.progress * (totalSlides - 1));
            setActiveIndex(idx);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger;

      return () => {
        scrollTriggerRef.current = null;
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const goToSlide = (targetIdx) => {
    const clamped = Math.max(0, Math.min(COLLECTIONS.length - 1, targetIdx));
    setActiveIndex(clamped);

    const st = scrollTriggerRef.current;
    if (st) {
      const progress = clamped / (COLLECTIONS.length - 1);
      const targetScroll = st.start + progress * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else if (trackRef.current) {
      const slide = trackRef.current.children[clamped];
      slide?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        goToSlide(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToSlide(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const handleMobileScroll = () => {
    if (scrollTriggerRef.current || !trackRef.current) return;
    const container = trackRef.current;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    Array.from(container.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f1eb] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section
          ref={sectionRef}
          aria-label="Collections Carousel"
          className="relative w-full h-[100svh] flex flex-col justify-between pt-24 pb-10 overflow-hidden bg-[#f5f1eb]"
        >
          {/* Top Counter & Controls */}
          <div className="px-6 md:px-14 flex items-center justify-between z-10">
            <span className="text-xs uppercase tracking-[0.24em] text-[#6e655d]">
              0{activeIndex + 1} / 0{COLLECTIONS.length}
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => goToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous collection"
                className="p-2.5 border border-[#6e655d]/30 text-[#0b0a09] hover:border-[#0b0a09] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(activeIndex + 1)}
                disabled={activeIndex === COLLECTIONS.length - 1}
                aria-label="Next collection"
                className="p-2.5 border border-[#6e655d]/30 text-[#0b0a09] hover:border-[#0b0a09] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Continuous Horizontal Track */}
          <div
            ref={trackRef}
            onScroll={handleMobileScroll}
            className="flex items-center overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar px-[18vw] lg:px-[30vw] gap-8 lg:gap-16 my-auto"
          >
            {COLLECTIONS.map((col, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={col.id}
                  className={`shrink-0 w-[64vw] sm:w-[46vw] lg:w-[40vw] snap-center flex flex-col items-center justify-center transition-all duration-500 ${
                    isActive
                      ? 'scale-105 opacity-100'
                      : 'scale-75 opacity-35 hover:opacity-60'
                  }`}
                >
                  <Link
                    to={col.href}
                    aria-label={`Explore ${col.title}`}
                    onClick={(e) => {
                      if (!isActive) {
                        e.preventDefault();
                        goToSlide(idx);
                      }
                    }}
                    className="flex items-center justify-center h-[42svh] md:h-[46svh] w-auto max-w-[72vw] focus:outline-none"
                  >
                    <img
                      src={col.floatingImage}
                      alt={col.title}
                      className="h-full w-auto object-contain select-none"
                    />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Dynamic Collection Title, Description & CTA */}
          <div className="px-6 md:px-14 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
            <div>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-light leading-[0.95]">
                {activeCollection.title}
              </h1>
              <p className="text-sm text-[#3d352e] mt-2 max-w-md">
                {activeCollection.description}
              </p>
            </div>

            <Link
              to={activeCollection.href}
              className="inline-flex items-center gap-3 border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors self-start md:self-auto"
            >
              <span>Explore Collection</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
