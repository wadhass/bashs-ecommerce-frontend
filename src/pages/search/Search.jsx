import React, { useState } from 'react'
import ProductCards from '../shop/ProductCards';
import { useFetchAllProductsQuery } from '../../redux/features/products/productsApi';

const Search = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [submittedQuery, setSubmittedQuery] = useState('');
    const { data, isLoading, error } = useFetchAllProductsQuery({
      category: '',
      color: '',
      minPrice: 0,
      maxPrice: '',
      search: submittedQuery,
      sort: 'newest',
      page: 1,
      limit: 100,
    });

    const handleSearch = () => {
        setSubmittedQuery(searchQuery.trim());
    }
  return (
    <>
       <section className='section__container bg-primary-light'>
        <h2 className='section__header capitalize'>Search Products</h2>
        <p className='section__subheader'>Browse a diverse range of categories, 
            chic and trendy products tailored Elevate your style today.</p>
      </section>

       <section className='section__container'>
        <div className='w-full mb-12 flex flex-col md:flex-row items-center justify-center gap-4'>
            <input type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='search-bar w-full max-w-4xl p-2 border rounded'
            placeholder='Search for products...' />

            <button 
            onClick={handleSearch}
            className='search-button w-full md:w-auto py-2 px-8 bg-primary text-white
            rounded'>Search</button>
        </div>

        {isLoading ? (
          <p className="text-center text-gray-600">Searching products...</p>
        ) : error ? (
          <p className="text-center text-red-600">Unable to search products.</p>
        ) : (
          <ProductCards products={data.products || []}/>
        )}
       </section>
    </>
  )
}

export default Search