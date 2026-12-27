import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-[#0b0a09] text-[#f5f1eb] pt-24 pb-12 px-6 md:px-14">
      <div className="border-b border-[#6e655d]/30 pb-16 mb-12">
        <p className="text-xs uppercase tracking-[0.24em] text-[#d4c4a8] mb-6">
          Fine Jewellery
        </p>
        <h2 className="font-display text-[18vw] sm:text-[15vw] font-light leading-[0.82] tracking-[-0.03em] text-[#f5f1eb] select-none">
          CRYPTIC
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-xs uppercase tracking-[0.18em] text-[#6e655d]">
        <div>
          <p className="text-[#f5f1eb] mb-3">Atelier</p>
          <p className="normal-case tracking-normal text-sm text-[#f5f1eb]/70">
            18k Recycled Gold &amp; Conflict-Free Diamonds
          </p>
        </div>

        <div>
          <p className="text-[#f5f1eb] mb-3">Sections</p>
          <ul className="space-y-2">
            <li>
              <Link to="/shop" className="hover:text-[#d4c4a8] transition-colors">
                Shop All
              </Link>
            </li>
            <li>
              <Link to="/collections" className="hover:text-[#d4c4a8] transition-colors">
                Collections
              </Link>
            </li>
            <li>
              <Link to="/collections/rings" className="hover:text-[#d4c4a8] transition-colors">
                Rings
              </Link>
            </li>
          </ul>
        </div>

        <div className="sm:text-right">
          <p className="text-[#f5f1eb] mb-3">CRYPTIC</p>
          <p>© {new Date().getFullYear()} CRYPTIC. University Project.</p>
        </div>
      </div>
    </footer>
  );
}
