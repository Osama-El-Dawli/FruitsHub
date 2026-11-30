import LoginScreen from '../features/Auth/LoginScreen';
import RegisterScreen from '../features/Auth/RegisterScreen';
import SplashScreen from '../features/Splash/SplashScreen';
import OnboardingScreen from '../features/Onboarding/OnboardingScreen';
import HomeScreen from '../features/Home/HomeScreen'

export const stackScreens = [
  { screenName: 'splash', component: SplashScreen },
  { screenName: 'onboarding', component: OnboardingScreen },
  { screenName: 'login', component: LoginScreen },
  { screenName: 'register', component: RegisterScreen },
  { screenName: 'home', component: HomeScreen },
];
