import {   configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/Auth/slices/authSlice';
import productsReducer from '../features/Home/redux/productSlice';


const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
  }
});

export default store;
