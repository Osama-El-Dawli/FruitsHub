import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { stackScreens } from './screens';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#fff' },
      }}
      initialRouteName="splash"
    >
      {stackScreens.map(({ screenName, component, getComponent }) => (
        <Stack.Screen
          key={screenName}
          name={screenName}
          component={component}
          getComponent={getComponent}
        />
      ))}
    </Stack.Navigator>
  );
}
