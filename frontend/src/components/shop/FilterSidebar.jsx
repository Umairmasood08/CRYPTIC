const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-150k', label: 'Under PKR 150,000', min: 0, max: 149999 },
  { id: '150k-250k', label: 'PKR 150,000 – 250,000', min: 150000, max: 250000 },
  { id: 'above-250k', label: 'Above PKR 250,000', min: 250001, max: Infinity },
];

export { PRICE_RANGES };

export default function FilterSidebar({
  showCategoryFilter = true,
  categories,
  materials,
  sizes,
  filters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters,
}) {
  return (
    <aside className="space-y-8 text-sm">
      <div className="flex items-center justify-between border-b border-[#6e655d]/25 pb-3">
        <span className="text-xs uppercase tracking-[0.22em] text-[#6e655d]">
          Filters
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-xs uppercase tracking-[0.16em] text-[#0b0a09] underline underline-offset-4 hover:text-[#6e655d] cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {showCategoryFilter && (
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mb-3">
            Category
          </h3>
          <div className="flex flex-col gap-2">
            {['all', ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onFilterChange('category', cat)}
                className={`text-left capitalize py-1 transition-colors cursor-pointer ${
                  filters.category === cat
                    ? 'text-[#0b0a09] font-medium'
                    : 'text-[#6e655d] hover:text-[#0b0a09]'
                }`}
              >
                {cat === 'all' ? 'All Pieces' : cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mb-3">
          Material
        </h3>
        <div className="flex flex-col gap-2">
          {['all', ...materials].map((mat) => (
            <button
              key={mat}
              type="button"
              onClick={() => onFilterChange('material', mat)}
              className={`text-left py-1 transition-colors cursor-pointer ${
                filters.material === mat
                  ? 'text-[#0b0a09] font-medium'
                  : 'text-[#6e655d] hover:text-[#0b0a09]'
              }`}
            >
              {mat === 'all' ? 'All Materials' : mat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mb-3">
          Size
        </h3>
        <div className="flex flex-wrap gap-2">
          {['all', ...sizes].map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => onFilterChange('size', sz)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                filters.size === sz
                  ? 'border-[#0b0a09] bg-[#0b0a09] text-[#f5f1eb]'
                  : 'border-[#6e655d]/30 text-[#3d352e] hover:border-[#0b0a09]'
              }`}
            >
              {sz === 'all' ? 'All' : sz}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-[0.2em] text-[#6e655d] mb-3">
          Price
        </h3>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => onFilterChange('priceRange', range.id)}
              className={`text-left py-1 transition-colors cursor-pointer ${
                filters.priceRange === range.id
                  ? 'text-[#0b0a09] font-medium'
                  : 'text-[#6e655d] hover:text-[#0b0a09]'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
