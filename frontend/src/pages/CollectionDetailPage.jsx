import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCatalogue from '../components/shop/ProductCatalogue';
import { useStore } from '../context/StoreContext';

export default function CollectionDetailPage() {
  const { slug } = useParams();
  const { categories, products } = useStore();
  const collection = categories.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
        <Navbar />
        <main className="flex-1 pt-36 pb-24 px-6 md:px-14 text-center">
          <h1 className="font-display text-5xl font-light mb-4">
            Collection Not Found
          </h1>
          <Link
            to="/collections"
            className="inline-block border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
          >
            Back to Collections
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const collectionProducts = products.filter(
    (p) => p.category === collection.slug
  );

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Editorial Campaign Banner */}
        <section className="relative w-full h-[52svh] min-h-[360px] overflow-hidden bg-[#0b0a09] text-[#f5f1eb] flex items-end">
          <img
            src={collection.image}
            alt={collection.title}
            className="absolute inset-0 w-full h-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-[#0b0a09]/40" />

          <div className="relative z-10 w-full px-6 md:px-14 pb-10 md:pb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#d4c4a8] mb-2">
                Collection
              </p>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-light">
                {collection.title}
              </h1>
            </div>
            <p className="max-w-md text-sm text-[#f5f1eb]/85 leading-relaxed">
              {collection.description}
            </p>
          </div>
        </section>

        <ProductCatalogue
          products={collectionProducts}
          showCategoryFilter={false}
        />
      </main>

      <Footer />
    </div>
  );
}
