import { configureStore, combineReducers } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import authReducer from '../features/Auth/slices/authSlice';
import productsReducer from '../features/Home/redux/productSlice';
import cartReducer from '../features/cart/redux/cartSlice';
import favoriteReducer from '../features/favorites/redux/favoriteSlice';

const favoritePersistConfig = {
  key: 'favorite',
  storage: AsyncStorage,
};
const cartPersistConfig = {
  key: 'cart',
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  auth: authReducer,
  products: productsReducer,
  cart: persistReducer(cartPersistConfig, cartReducer),
  favorite: persistReducer(favoritePersistConfig, favoriteReducer),
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export default store;
