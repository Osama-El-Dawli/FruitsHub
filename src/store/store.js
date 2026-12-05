import {   configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/Auth/slices/authSlice';
import productsReducer from '../features/Home/redux/productSlice';
import cartReducer from '../features/cart/redux/cartSlice'


const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
  }
});

export default store;
