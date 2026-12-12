import SplashScreen from '../features/Splash/SplashScreen';

export const stackScreens = [
  { screenName: 'splash', component: SplashScreen },
  {
    screenName: 'onboarding',
    getComponent: () =>
      require('../features/Onboarding/OnboardingScreen').default,
  },
  {
    screenName: 'login',
    getComponent: () => require('../features/Auth/LoginScreen').default,
  },
  {
    screenName: 'register',
    getComponent: () => require('../features/Auth/RegisterScreen').default,
  },
  {
    screenName: 'main',
    getComponent: () => require('./MainTabs').default,
  },
  {
    screenName: 'productDetails',
    getComponent: () => require('../features/Home/ProductDetails').default,
  },
  {
    screenName: 'bestSeller',
    getComponent: () => require('../features/Home/BestSellerScreen').default,
  },
  {
    screenName: 'favorite',
    getComponent: () =>
      require('../features/favorites/FavoritesScreen').default,
  },
  {
    screenName: 'chat',
    getComponent: () => require('../features/chat/ChatScreen').default,
  },
  {
    screenName: 'notifications',
    getComponent: () =>
      require('../features/notifications/NotificationScreen').default,
  },
  {
    screenName: 'map',
    getComponent: () => require('../features/map/MapScreen').default,
  },
  {
    screenName: 'locationOptions',
    getComponent: () => require('../features/map/LocationOptionScreen').default,
  },
  {
    screenName: 'orderSuccess',
    getComponent: () => require('../features/map/OrderSuccessScreen').default,
  },
];
