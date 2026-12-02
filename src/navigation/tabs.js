import HomeScreen from '../features/Home/HomeScreen';
import Home from '../assets/svgs/home.svg';
import HomeActive from '../assets/svgs/home_active.svg';
import ProductsScreen from '../features/products/ProductsScreen';
import Products from '../assets/svgs/products.svg';
import ProductsActive from '../assets/svgs/products_active.svg';
import CartScreen from '../features/cart/CartScreen';
import Cart from '../assets/svgs/cart.svg';
import CartActive from '../assets/svgs/cart_active.svg';
import ProfileScreen from '../features/profile/ProfileScreen';
import Profile from '../assets/svgs/user.svg';
import ProfileActive from '../assets/svgs/user_active.svg';

export const tabScreens = [
  {
    screenName: 'home',
    component: HomeScreen,
    label: 'الرئيسية',
    icon: Home,
    activeIcon: HomeActive,
  },
  {
    screenName: 'products',
    component: ProductsScreen,
    label: 'المنتجات',
    icon: Products,
    activeIcon: ProductsActive,
  },
  {
    screenName: 'cart',
    component: CartScreen,
    label: 'السلة',
    icon: Cart,
    activeIcon: CartActive,
  },
  {
    screenName: 'profile',
    component: ProfileScreen,
    label: 'الملف الشخصي',
    icon: Profile,
    activeIcon: ProfileActive,
  },
];
