import React from 'react'

const ShopFiltering = ({ filters, filtersState, setFiltersState, clearFilters }) => {
  return (
    <aside className='h-fit w-full flex-shrink-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:sticky md:top-24 md:max-h-[calc(100vh-7rem)] md:w-60 md:overflow-y-auto'>
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Filters</h3>
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Clear all
          </button>
        </div>

        <div className='flex flex-col space-y-2.5'>
            <h4 className='font-semibold text-sm text-slate-800'>Category</h4>
            {
                filters.categories.map((category) => (
                    <label key={category} className='capitalize cursor-pointer flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900'>
                        <input
                            type="radio"
                            name='category'
                            id={`category-${category}`}
                            value={category}
                            checked={filtersState.category === category}
                            onChange={(e) => setFiltersState('category', e.target.value)}
                            className='h-4 w-4 accent-[var(--primary-color)]'
                        />
                        <span>{category}</span>
                    </label>
                ))
            }
        </div>

        <div className='mt-6 flex flex-col space-y-2.5 border-t border-slate-100 pt-5'>
            <h4 className='font-semibold text-sm text-slate-800'>Color</h4>
            {
                filters.colors.map((color) => (
                    <label key={color} className='capitalize cursor-pointer flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900'>
                        <input
                            type="radio"
                            name='color'
                            id={`color-${color}`}
                            value={color}
                            checked={filtersState.color === color}
                            onChange={(e) => setFiltersState('color', e.target.value)}
                            className='h-4 w-4 accent-[var(--primary-color)]'
                        />
                        <span>{color}</span>
                    </label>
                ))
            }
        </div>

        <div className='mt-6 flex flex-col space-y-2.5 border-t border-slate-100 pt-5'>
            <h4 className='font-semibold text-sm text-slate-800'>Price range</h4>
            {
                filters.priceRanges.map((range) => (
                    <label key={range.value} className='cursor-pointer flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900'>
                        <input
                            type="radio"
                            name='priceRange'
                            id={`priceRange-${range.value}`}
                            value={range.value}
                            checked={filtersState.priceRange === range.value}
                            onChange={(e) => setFiltersState('priceRange', e.target.value)}
                            className='h-4 w-4 accent-[var(--primary-color)]'
                        />
                        <span>{range.label}</span>
                    </label>
                ))
            }
        </div>
    </aside>
  )
}

export default ShopFiltering