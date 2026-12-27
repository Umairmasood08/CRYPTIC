import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useWishlist } from '../../hooks/useWishlist';
import ProductCard from './ProductCard';
import FilterSidebar, { PRICE_RANGES } from './FilterSidebar';

const ITEMS_PER_PAGE = 8;

export default function ProductCatalogue({
  products,
  showCategoryFilter = true,
}) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    material: 'all',
    size: 'all',
    priceRange: 'all',
  });

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  const materials = useMemo(
    () => [...new Set(products.map((p) => p.material))],
    [products]
  );

  const sizes = useMemo(
    () => [...new Set(products.flatMap((p) => p.sizes))],
    [products]
  );

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSearch('');
    setFilters({
      category: 'all',
      material: 'all',
      size: 'all',
      priceRange: 'all',
    });
    setCurrentPage(1);
  };

  const hasActiveFilters =
    search.trim() !== '' ||
    filters.category !== 'all' ||
    filters.material !== 'all' ||
    filters.size !== 'all' ||
    filters.priceRange !== 'all';

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const activeRange =
      PRICE_RANGES.find((r) => r.id === filters.priceRange) || PRICE_RANGES[0];

    const list = products.filter((p) => {
      if (!p.published) return false;
      if (
        query &&
        !p.name.toLowerCase().includes(query) &&
        !p.material.toLowerCase().includes(query) &&
        !p.description.toLowerCase().includes(query)
      ) {
        return false;
      }
      if (filters.category !== 'all' && p.category !== filters.category) {
        return false;
      }
      if (filters.material !== 'all' && p.material !== filters.material) {
        return false;
      }
      if (filters.size !== 'all' && !p.sizes.includes(filters.size)) {
        return false;
      }
      if (p.price < activeRange.min || p.price > activeRange.max) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      // 'newest'
      return Number(b.isNew) - Number(a.isNew);
    });
  }, [products, search, filters, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  return (
    <div className="w-full px-6 md:px-14 py-12 md:py-16">
      {/* Top Toolbar: Search, Count, Sort, Mobile Filter Trigger */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#6e655d]/25 pb-6 mb-10">
        <div className="relative w-full md:max-w-xs">
          <Search
            size={15}
            strokeWidth={1.5}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-[#6e655d]"
          />
          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search pieces, materials..."
            aria-label="Search products"
            className="w-full bg-transparent pl-6 pr-4 py-2 text-sm text-[#0b0a09] placeholder:text-[#6e655d] border-b border-transparent focus:border-[#0b0a09] focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between md:justify-end gap-6">
          <span className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="bg-transparent text-xs uppercase tracking-[0.16em] text-[#0b0a09] border border-[#6e655d]/30 px-3 py-2 focus:outline-none cursor-pointer"
          >
            <option value="newest">Newest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A – Z</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 border border-[#0b0a09] px-3.5 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer"
          >
            <SlidersHorizontal size={14} strokeWidth={1.5} />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Desktop Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="hidden lg:block lg:col-span-3">
          <FilterSidebar
            showCategoryFilter={showCategoryFilter}
            categories={categories}
            materials={materials}
            sizes={sizes}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearAllFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        <div className="lg:col-span-9">
          {paginatedProducts.length === 0 ? (
            <div className="py-24 text-center border border-[#6e655d]/25 px-6">
              <p className="font-display text-3xl font-light mb-3">
                No pieces match your selection
              </p>
              <p className="text-sm text-[#6e655d] mb-6">
                Try adjusting or clearing your active filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="border border-[#0b0a09] px-6 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={isWishlisted(product.id)}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-16 flex items-center justify-center gap-3 border-t border-[#6e655d]/20 pt-8">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="px-4 py-2 text-xs uppercase tracking-[0.18em] border border-[#6e655d]/30 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Prev
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={`w-9 h-9 text-xs border transition-colors cursor-pointer ${
                          safePage === page
                            ? 'border-[#0b0a09] bg-[#0b0a09] text-[#f5f1eb]'
                            : 'border-[#6e655d]/30 text-[#3d352e] hover:border-[#0b0a09]'
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    className="px-4 py-2 text-xs uppercase tracking-[0.18em] border border-[#6e655d]/30 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0b0a09]/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[#faf8f5] text-[#0b0a09] h-full overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="font-display text-2xl font-light">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1 cursor-pointer"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            <FilterSidebar
              showCategoryFilter={showCategoryFilter}
              categories={categories}
              materials={materials}
              sizes={sizes}
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearAllFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        </div>
      )}
    </div>
  );
}
