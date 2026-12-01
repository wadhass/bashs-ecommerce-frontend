import React from 'react';
import { Link } from 'react-router-dom';
import RatingStars from '../../components/RatingStars';
import { addToCart } from '../../redux/features/cart/cartSlice';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';

const ProductCards = ({ products }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    const outOfStock = product._id && (product.stock == null || Number(product.stock) <= 0);
    if (outOfStock) {
      toast.error('This product is out of stock');
      return;
    }
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {products.map((product, index) => {
        const productId = product._id ?? product.id ?? index;
        const outOfStock = product._id && (product.stock == null || Number(product.stock) <= 0);

        return (
          <article key={productId} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="relative overflow-hidden bg-slate-100">
              <Link to={`/shop/${productId}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </Link>

              {outOfStock && (
                <span className="absolute left-3 top-3 rounded-full bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-white">
                  Out of stock
                </span>
              )}

              <div className="absolute right-3 top-3">
                <button
                  disabled={outOfStock}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(product);
                  }}
                  aria-label={`Add ${product.name} to cart`}
                  className="flex size-11 items-center justify-center rounded-full bg-white text-slate-800 shadow-md transition hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <i className="ri-shopping-cart-2-line text-lg"></i>
                </button>
              </div>
            </div>

            <div className="p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{product.category}</p>
              <Link to={`/shop/${productId}`} className="mt-1 block">
                <h4 className="line-clamp-1 text-base font-semibold text-slate-900 hover:text-primary">{product.name}</h4>
              </Link>
              <div className="mt-2 flex items-center justify-between gap-2">
                <p className="font-bold text-slate-900">
                  ${Number(product.price).toFixed(2)}{' '}
                  {product.oldPrice > product.price && (
                    <s className="ml-1 text-sm font-normal text-slate-400">${Number(product.oldPrice).toFixed(2)}</s>
                  )}
                </p>
                <RatingStars rating={product.rating} />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default ProductCards;
