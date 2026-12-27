import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCatalogue from '../components/shop/ProductCatalogue';
import { useStore } from '../context/StoreContext';

export default function ShopPage() {
  const { products } = useStore();
  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36">
        <header className="px-6 md:px-14 pb-10 border-b border-[#6e655d]/20">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-3">
            The Complete Archive
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-light">
            All Jewellery
          </h1>
        </header>

        <ProductCatalogue products={products} showCategoryFilter />
      </main>

      <Footer />
    </div>
  );
}
