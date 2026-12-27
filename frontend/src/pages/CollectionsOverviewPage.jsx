import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { COLLECTIONS } from '../data/mockData';

export default function CollectionsOverviewPage() {
  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-20 px-6 md:px-14">
        <header className="mb-14 md:mb-20 border-b border-[#6e655d]/20 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-3">
              Curated Forms
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-light">
              Collections
            </h1>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] border border-[#0b0a09] px-5 py-2.5 hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors self-start"
          >
            <span>View All Pieces</span>
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          {COLLECTIONS.map((col) => (
            <Link key={col.id} to={col.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1a1816]">
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#6e655d]/25 pb-5">
                <div>
                  <h2 className="font-display text-3xl md:text-4xl font-light">
                    {col.title}
                  </h2>
                  <p className="text-sm text-[#3d352e] mt-2 max-w-md">
                    {col.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.5}
                  className="text-[#6e655d] group-hover:text-[#0b0a09] transition-colors shrink-0 mt-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
