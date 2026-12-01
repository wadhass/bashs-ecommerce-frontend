import { createSlice } from '@reduxjs/toolkit';

const emptyCart = {
  products: [],
  selectedItems: 0,
  totalPrice: 0,
  tax: 0,
  taxRate: 0.05,
  grandTotal: 0,
};

const loadCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem('basha-cart'));
    return savedCart?.products ? { ...emptyCart, ...savedCart } : emptyCart;
  } catch {
    return emptyCart;
  }
};

const initialState = loadCart();

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newProduct = {
        ...action.payload,
        quantity: action.payload.quantity || 1,
        _id: action.payload._id ?? action.payload.id,
      };
      const existingProduct = state.products.find(
        (product) => (product._id ?? product.id) === newProduct._id
      );

      if (existingProduct) {
        const stockLimit = Number(existingProduct.stock);
        const nextQuantity = existingProduct.quantity + newProduct.quantity;
        existingProduct.quantity = Number.isFinite(stockLimit)
          ? Math.min(nextQuantity, stockLimit)
          : nextQuantity;
      } else {
        state.products.push(newProduct);
      }

      state.selectedItems = setSelectedItems(state);
      state.totalPrice = setTotalPrice(state);
      state.tax = setTax(state);
      state.grandTotal = setGrandTotal(state);
    },
    updateQuantity: (state, action) => {
      state.products = state.products
        .map((product) => {
          const itemId = product._id ?? product.id;
          if (itemId === action.payload.id) {
            if (action.payload.type === 'increment') {
              const stockLimit = Number(product.stock);
              product.quantity = Number.isFinite(stockLimit)
                ? Math.min(product.quantity + 1, stockLimit)
                : product.quantity + 1;
            } else if (action.payload.type === 'decrement' && product.quantity > 1) {
              product.quantity -= 1;
            }
          }
          return product;
        })
        .filter((product) => product.quantity > 0);

      state.selectedItems = setSelectedItems(state);
      state.totalPrice = setTotalPrice(state);
      state.tax = setTax(state);
      state.grandTotal = setGrandTotal(state);
    },
    removeFromCart: (state, action) => {
      state.products = state.products.filter((product) => (product._id ?? product.id) !== action.payload);
      state.selectedItems = setSelectedItems(state);
      state.totalPrice = setTotalPrice(state);
      state.tax = setTax(state);
      state.grandTotal = setGrandTotal(state);
    },
    clearCart: (state) => {
      state.products = [];
      state.selectedItems = 0;
      state.totalPrice = 0;
      state.tax = 0;
      state.grandTotal = 0;
    },
  },
});

// Utility functions
export const setSelectedItems = (state) =>
  state.products.reduce((total, product) => total + product.quantity, 0);

export const setTotalPrice = (state) =>
  state.products.reduce((total, product) => total + product.quantity * product.price, 0);

export const setTax = (state) => {
  const total = setTotalPrice(state);
  return total > 0 ? total * state.taxRate : 0;
};

export const setGrandTotal = (state) => {
  const total = setTotalPrice(state);
  return total > 0 ? total + total * state.taxRate : 0;
};

// Exports
export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;


