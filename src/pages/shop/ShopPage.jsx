import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import ProductCards from './ProductCards'
import ShopFiltering from './ShopFiltering'
import { useFetchAllProductsQuery } from '../../redux/features/products/productsApi'

const filters = {
  categories: ['All', 'accessories', 'dress', 'jewellery', 'cosmetics', 'outerwear', 'shoes'],
  colors: ['All', 'black', 'red', 'gold', 'blue', 'silver', 'green', 'white', 'beige', 'brown', 'grey'],
  priceRanges: [
    { label: 'Under $50', value: 'under-50', min: 0, max: 49.99 },
    { label: '$50 - $100', value: '50-100', min: 50, max: 100 },
    { label: '$100 - $200', value: '100-200', min: 100, max: 200 },
    { label: '$200 and above', value: '200-plus', min: 200, max: '' },
  ]
}

const categories = [
  { label: 'Accessories', value: 'accessories' },
  { label: 'Dress', value: 'dress' },
  { label: 'Jewellery', value: 'jewellery' },
  { label: 'Cosmetics', value: 'cosmetics' },
  { label: 'Outerwear', value: 'outerwear' },
  { label: 'Shoes', value: 'shoes' },
]

const ShopPage = () => {
  const [filtersState, setFiltersState] = useState({
    category: 'All',
    color: 'All',
    priceRange: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState('newest');
  const productsPerPage = 12;

  const { category, color, priceRange } = filtersState;
  const selectedPriceRange = filters.priceRanges.find((range) => range.value === priceRange);

  const {
    data: { products = [], totalPages = 0, totalProducts = 0 } = {},
    error,
    isLoading,
    isFetching,
  } = useFetchAllProductsQuery({
    category: category.toLowerCase() !== 'all' ? category : '',
    color: color.toLowerCase() !== 'all' ? color : '',
    minPrice: selectedPriceRange?.min ?? '',
    maxPrice: selectedPriceRange?.max ?? '',
    sort,
    page: currentPage,
    limit: productsPerPage,
  });

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const updateFilter = (key, value) => {
    setFiltersState((current) => ({ ...current, [key]: value }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFiltersState({
      category: 'All',
      color: 'All',
      priceRange: ''
    });
    setSort('newest');
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      document.getElementById('shop-products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (isLoading) {
    return (
      <section className="section__container">
        <div className="mb-8 h-8 w-56 animate-pulse rounded bg-slate-200" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="aspect-square rounded-2xl bg-slate-200" />
              <div className="mt-4 h-5 w-3/4 rounded bg-slate-200" />
              <div className="mt-2 h-4 w-1/3 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (error) {
    return (
      <section className="section__container text-center">
        <p className="font-semibold text-red-600">We couldn’t load the shop right now.</p>
        <p className="mt-2 text-sm text-slate-500">{error?.data?.message || error?.error || 'Please try again shortly.'}</p>
      </section>
    );
  }

  const startProduct = (currentPage - 1) * productsPerPage + 1;
  const endProduct = startProduct + products.length - 1;
  const pageNumbers = Array.from(
    { length: Math.min(totalPages, 5) },
    (_, index) => Math.max(1, Math.min(currentPage - 2, totalPages - 4)) + index
  );

  return (
    <>
      <section className='section__container bg-primary-light'>
        <h2 className='section__header capitalize'>Shop Page</h2>
        <p className='section__subheader'>
          Welcome to the Shop Page! Browse a diverse range of
          categories, chic and trendy products tailored to elevate your style today.
        </p>
      </section>

      <section className='section__container'>
        <div className='mb-8'>
          <div className='flex flex-wrap gap-3 items-center'>
            <span className='font-semibold'>Our Categories:</span>
            {categories.map((item) => (
              <Link
                key={item.value}
                to={`/categories/${item.value}`}
                className='px-4 py-2 rounded-full border border-gray-300 text-sm text-gray-700 hover:bg-primary hover:text-white transition'
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className='flex flex-col gap-8 md:flex-row md:gap-10'>
          <ShopFiltering
            filters={filters}
            filtersState={filtersState}
            setFiltersState={updateFilter}
            clearFilters={clearFilters}
          />

          <div id="shop-products" className="min-w-0 flex-1 scroll-mt-24">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className='text-lg font-semibold text-slate-900'>
                  {totalProducts === 1 ? '1 product' : `${totalProducts} products`}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Showing {products.length ? startProduct : 0}–{endProduct} of {totalProducts}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="shop-sort" className="whitespace-nowrap text-sm text-slate-600">Sort by</label>
                <select
                  id="shop-sort"
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary focus:outline-none"
                >
                  <option value="newest">Newest</option>
                  <option value="priceLow">Price: Low to high</option>
                  <option value="priceHigh">Price: High to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </div>
            </div>
            {products.length > 0 ? (
              <div className={isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
                <ProductCards products={products} />
              </div>
            ) : (
              <div className='rounded-xl border border-gray-200 bg-white p-10 text-center text-gray-600'>
                No products found for the selected filters.
                <div className='mt-3'>Try a different category, color, or price range.</div>
              </div>
            )}

            {totalPages > 1 && <div className='mt-10 flex flex-wrap items-center justify-center gap-2'>
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 hover:border-primary"
              >
                &larr; Previous
              </button>
              {pageNumbers.map((pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => handlePageChange(pageNumber)}
                  aria-current={currentPage === pageNumber ? 'page' : undefined}
                  className={`size-10 rounded-lg text-sm font-semibold ${currentPage === pageNumber ? 'bg-primary text-white' : 'border border-slate-300 text-slate-700 hover:border-primary hover:text-primary'}`}
                >
                  {pageNumber}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 hover:border-primary"
              >
                Next &rarr;
              </button>
            </div>}
          </div>
        </div>
      </section>
    </>
  )
}

export default ShopPage

