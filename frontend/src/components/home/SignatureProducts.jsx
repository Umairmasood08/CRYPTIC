import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';
import { useWishlist } from '../../hooks/useWishlist';
import { SIGNATURE_PRODUCTS } from '../../data/mockData';

gsap.registerPlugin(ScrollTrigger);

export default function SignatureProducts() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      if (!track) return undefined;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 112);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="signature"
      ref={sectionRef}
      className="w-full bg-[#1a1816] text-[#f5f1eb] py-20 lg:py-0 lg:h-[100svh] flex flex-col justify-center overflow-hidden"
    >
      <div className="px-6 md:px-14 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#d4c4a8] mb-2">
            Signature Pieces
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light">
            The Permanent Edit
          </h2>
        </div>
        <span className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
          Scroll to explore →
        </span>
      </div>

      <div
        ref={trackRef}
        className="flex gap-6 md:gap-10 px-6 md:px-14 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar"
      >
        {SIGNATURE_PRODUCTS.map((product) => {
          const isSaved = isWishlisted(product.id);
          const slug = product.name.toLowerCase().replace(/\s+/g, '-');
          return (
            <article
              key={product.id}
              className="shrink-0 w-[78vw] sm:w-[48vw] lg:w-[28vw] snap-start group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#0b0a09]">
                <Link to={`/products/${slug}`} className="block w-full h-full">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={`Save ${product.name} to wishlist`}
                  className="absolute top-4 right-4 p-2.5 bg-[#0b0a09]/60 backdrop-blur-sm text-[#f5f1eb] hover:text-[#d4c4a8] transition-colors cursor-pointer"
                >
                  <Heart
                    size={16}
                    strokeWidth={1.5}
                    fill={isSaved ? '#d4c4a8' : 'none'}
                    className={isSaved ? 'text-[#d4c4a8]' : ''}
                  />
                </button>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#6e655d]/30 pb-3">
                <div>
                  <h3 className="font-display text-2xl font-light">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#d4c4a8]/70 mt-0.5">
                    {product.category}
                  </p>
                </div>
                <span className="text-sm tracking-wide text-[#f5f1eb]">
                  {product.price}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
