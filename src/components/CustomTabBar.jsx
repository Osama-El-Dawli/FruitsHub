import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';

const PRIMARY = '#1B5E37';
const INACTIVE = '#6B7280';
const DURATION = 250;

function TabItem({ label, options, isFocused, onPress, onLongPress }) {
  const progress = useSharedValue(isFocused ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(isFocused ? 1 : 0, { duration: DURATION });
  }, [isFocused, progress]);

  const tabStyle = useAnimatedStyle(() => ({
    flex: 1 + progress.value,
  }));

  const pillStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['rgba(238,238,238,0)', 'rgba(238,238,238,1)'],
    ),
    paddingEnd: progress.value * 8,
  }));

  const iconWrapStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['rgba(27,94,55,0)', PRIMARY],
    ),
  }));

  const labelWrapStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    maxWidth: progress.value * 90,
    marginStart: progress.value * 8,
  }));

  return (
    <Animated.View style={[styles.tab, tabStyle]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={options.tabBarAccessibilityLabel ?? String(label)}
        accessibilityState={isFocused ? { selected: true } : {}}
        onPress={onPress}
        onLongPress={onLongPress}
        style={styles.pressable}
      >
        <Animated.View style={[styles.pill, pillStyle]}>
          <Animated.View style={[styles.iconWrap, iconWrapStyle]}>
            {options.tabBarIcon?.({
              focused: isFocused,
              color: isFocused ? PRIMARY : INACTIVE,
              size: 22,
            })}
          </Animated.View>

          <Animated.View style={[styles.labelWrap, labelWrapStyle]}>
            <Text style={styles.label} numberOfLines={1}>
              {label}
            </Text>
          </Animated.View>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

export default function CustomTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({ type: 'tabLongPress', target: route.key });
        };

        return (
          <TabItem
            key={route.key}
            label={label}
            options={options}
            isFocused={isFocused}
            onPress={onPress}
            onLongPress={onLongPress}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 30,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
    borderRadius: 50,
  },
  iconWrap: {
    width: 35,
    height: 35,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelWrap: {
    overflow: 'hidden',
    justifyContent: 'center',
  },
  label: {
    color: PRIMARY,
    fontFamily: 'Cairo-SemiBold',
    fontSize: 13,
  },
});
