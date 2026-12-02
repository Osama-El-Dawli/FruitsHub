import SplashScreen from '../features/Splash/SplashScreen';

export const stackScreens = [
  { screenName: 'splash', component: SplashScreen },
  {
    screenName: 'onboarding',
    getComponent: () => require('../features/Onboarding/OnboardingScreen').default,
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
];
