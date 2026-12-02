import LoginScreen from '../features/Auth/LoginScreen';
import RegisterScreen from '../features/Auth/RegisterScreen';
import SplashScreen from '../features/Splash/SplashScreen';
import OnboardingScreen from '../features/Onboarding/OnboardingScreen';
import MainTabs from './MainTabs';

export const stackScreens = [
  { screenName: 'splash', component: SplashScreen },
  { screenName: 'onboarding', component: OnboardingScreen },
  { screenName: 'login', component: LoginScreen },
  { screenName: 'register', component: RegisterScreen },
  { screenName: 'main', component: MainTabs },
];
