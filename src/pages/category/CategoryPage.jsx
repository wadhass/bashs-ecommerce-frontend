import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom';
import ProductCards from '../shop/ProductCards';
import { useFetchAllProductsQuery } from '../../redux/features/products/productsApi';

const CategoryPage = () => {
    const {categoryName} = useParams();
   const categoryTitle = categoryName?.replace(/-/g, ' ');
   const { data = {}, isLoading, error } = useFetchAllProductsQuery({
    category: categoryTitle?.toLowerCase(),
    color: '',
    minPrice: 0,
    maxPrice: '',
    page: 1,
    limit: 100,
   });
   const filteredProducts = data.products || [];

   useEffect(() => {
    window.scrollTo(0, 0);
   }, [categoryName])
  return (
    <>
    <section className='section__container bg-primary-light'>
        <p className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.2em] text-primary">Explore the collection</p>
        <h1 className='section__header capitalize'>{categoryTitle}</h1>
        <p className='section__subheader'>
            Browse a diverse range of chic, trendy products, carefully selected to elevate your style.
        </p>
    </section>
    <div className='section__container pt-0'>
        <div className="mb-6">
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary">
                <i className="ri-arrow-left-line"></i>
                Back to all products
            </Link>
        </div>
        {isLoading ? (
            <p className="py-12 text-center text-slate-500">Loading {categoryTitle} products...</p>
        ) : error ? (
            <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-center text-red-700">
                We couldn’t load this collection. Please try again.
            </div>
        ) : filteredProducts.length ? (
            <ProductCards products={filteredProducts}/>
        ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
                <h2 className="text-xl font-semibold text-slate-900">No {categoryTitle} products yet</h2>
                <p className="mt-2 text-slate-500">Browse the full shop to find something you love.</p>
                <Link to="/shop" className="mt-5 inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-white">
                    Shop all products
                </Link>
            </div>
        )}
    </div>
    </>
  )
}

export default CategoryPage