import { View, Text, StyleSheet, Pressable } from 'react-native';
import React, { useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomHeader from '../../components/CustomHeader';
import { PRIMARY, SECONDARY } from '../../utils/colors';
import { CairoMedium, CairoRegular } from '../../utils/fonts';
import NotificationItem from './components/NotificationItem';
import { useDispatch, useSelector } from 'react-redux';
import {
  markAsRead,
  markAllAsRead,
  removeNotification,
  clearAllNotifications,
} from './redux/notificationSlice';

export default function NotificationScreen() {
  const dispatch = useDispatch();
  const notifications = useSelector(state => state.notifications.items);
  const unreadCount = notifications.filter(n => !n.read).length;

  const onDelete = useCallback(
    id => {
      dispatch(removeNotification(id));
    },
    [dispatch],
  );
  const onClearAll = useCallback(() =>
    dispatch(clearAllNotifications(), [dispatch]),
  );
  const onItemPress = useCallback(id => dispatch(markAsRead(id)), [dispatch]);
  const onMarkAll = useCallback(() => dispatch(markAllAsRead()), [dispatch]);

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title={'الإشعارات'} />

      {notifications.length > 0 && (
        <View style={styles.topBar}>
          <Text style={styles.topBarText}>
            {unreadCount > 0
              ? `لديك ${unreadCount} إشعارات غير مقروءة`
              : 'لا توجد إشعارات جديدة'}
          </Text>
          <View style={styles.actions}>
            {unreadCount > 0 && (
              <Pressable hitSlop={8} onPress={onMarkAll}>
                <Text style={styles.markAll}>تحديد الكل كمقروء</Text>
              </Pressable>
            )}
            <Pressable hitSlop={8} onPress={onClearAll}>
              <Text style={styles.clearAll}>مسح الكل</Text>
            </Pressable>
          </View>
        </View>
      )}

      {notifications.length === 0 ? (
        <View style={styles.empty}>
          <Icon name={'notifications-none'} size={80} color={'#C4C4C4'} />
          <Text style={styles.emptyText}>لا توجد إشعارات</Text>
        </View>
      ) : (
        <FlashList
          style={styles.list}
          data={notifications}
          extraData={notifications}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.springify()
                .delay(80 * index)
                .duration(500)}
            >
              <NotificationItem
                onDelete={onDelete}
                item={item}
                onPress={onItemPress}
              />
            </Animated.View>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EBF9F1',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 20,
  },
  topBarText: {
    flex: 1,
    color: PRIMARY,
    fontFamily: CairoRegular,
    fontSize: 14,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  clearAll: {
    color: '#E53935',
    fontFamily: CairoMedium,
    fontSize: 13,
  },
  markAll: {
    color: SECONDARY,
    fontFamily: CairoMedium,
    fontSize: 13,
  },
  list: {
    flex: 1,
    marginTop: 12,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  separator: {
    height: 8,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontFamily: CairoMedium,
    fontSize: 22,
    color: '#616A6B',
    marginTop: 8,
  },
});
