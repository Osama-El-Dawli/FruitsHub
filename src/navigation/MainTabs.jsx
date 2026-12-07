import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { tabScreens } from './tabs';
import CustomTabBar from '../components/CustomTabBar';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: 'transparent' },
      }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      {tabScreens.map(
        ({
          screenName,
          component,
          getComponent,
          label,
          icon: Icon,
          activeIcon: ActiveIcon,
        }) => (
          <Tab.Screen
            key={screenName}
            name={screenName}
            component={component}
            getComponent={getComponent}
            options={{
              tabBarLabel: label,
              tabBarIcon: ({ focused, size }) =>
                focused ? (
                  <ActiveIcon width={size} height={size} />
                ) : (
                  <Icon width={size} height={size} />
                ),
            }}
          />
        ),
      )}
    </Tab.Navigator>
  );
}
