import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Moodboard', href: '#moodboard' },
  { label: 'Signature', href: '#signature' },
  { label: 'Campaign', href: '#campaign' },
  { label: 'New Arrivals', href: '#arrivals' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overlayRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!overlayRef.current) return;

    const ctx = gsap.context(() => {
      if (menuOpen) {
        if (prefersReducedMotion) {
          gsap.set(overlayRef.current, { autoAlpha: 1, yPercent: 0 });
          gsap.set(linksRef.current, { autoAlpha: 1, y: 0 });
        } else {
          gsap.fromTo(
            overlayRef.current,
            { autoAlpha: 0, yPercent: -4 },
            { autoAlpha: 1, yPercent: 0, duration: 0.6, ease: 'power3.out' }
          );
          gsap.fromTo(
            linksRef.current,
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power3.out',
              delay: 0.15,
            }
          );
        }
      } else {
        gsap.set(overlayRef.current, { autoAlpha: 0 });
      }
    }, overlayRef);

    return () => ctx.revert();
  }, [menuOpen]);

  const handleLinkClick = (href) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled
            ? 'bg-[#0b0a09]/85 backdrop-blur-md text-[#f5f1eb] border-b border-[#6e655d]/25'
            : 'bg-transparent text-[#f5f1eb]'
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-14 py-5">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] hover:text-[#d4c4a8] transition-colors cursor-pointer"
          >
            <Menu size={18} strokeWidth={1.5} />
            <span className="hidden sm:inline">Menu</span>
          </button>

          <a
            href="#hero"
            className="font-display text-2xl md:text-3xl tracking-[0.18em] uppercase font-light"
          >
            CRYPTIC
          </a>

          <div className="flex items-center gap-6 text-xs uppercase tracking-[0.2em]">
            <a
              href="#collections"
              className="hidden md:inline hover:text-[#d4c4a8] transition-colors"
            >
              Collections
            </a>
            <a
              href="#arrivals"
              className="hover:text-[#d4c4a8] transition-colors"
            >
              Atelier
            </a>
          </div>
        </div>
      </header>

      {/* Fullscreen Navigation Overlay */}
      <div
        ref={overlayRef}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 bg-[#0b0a09] text-[#f5f1eb] flex flex-col justify-between px-6 md:px-14 py-8 ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.2em] text-[#6e655d]">
            Navigation
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:text-[#d4c4a8] transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex flex-col gap-4 md:gap-6 my-auto">
          {NAV_LINKS.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              ref={(el) => {
                linksRef.current[idx] = el;
              }}
              onClick={() => handleLinkClick(item.href)}
              className="text-left font-display text-5xl sm:text-6xl md:text-7xl font-light tracking-tight hover:text-[#d4c4a8] hover:translate-x-3 transition-all duration-300 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#6e655d]/30 pt-6 text-xs uppercase tracking-[0.18em] text-[#6e655d]">
          <span>Fine Jewellery Atelier — Est. 2026</span>
          <span>18k Recycled Gold &amp; Ethical Diamonds</span>
        </div>
      </div>
    </>
  );
}
