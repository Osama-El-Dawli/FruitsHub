import HomeScreen from '../features/Home/HomeScreen';
import Home from '../assets/svgs/home.svg';
import HomeActive from '../assets/svgs/home_active.svg';
import Products from '../assets/svgs/products.svg';
import ProductsActive from '../assets/svgs/products_active.svg';
import Cart from '../assets/svgs/cart.svg';
import CartActive from '../assets/svgs/cart_active.svg';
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
    getComponent: () => require('../features/products/ProductsScreen').default,
    label: 'المنتجات',
    icon: Products,
    activeIcon: ProductsActive,
  },
  {
    screenName: 'cart',
    getComponent: () => require('../features/cart/CartScreen').default,
    label: 'السلة',
    icon: Cart,
    activeIcon: CartActive,
  },
  {
    screenName: 'profile',
    getComponent: () => require('../features/profile/ProfileScreen').default,
    label: 'حسابي',
    icon: Profile,
    activeIcon: ProfileActive,
  },
];
