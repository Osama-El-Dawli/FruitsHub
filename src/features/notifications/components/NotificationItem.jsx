import { Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { CairoBold, CairoRegular } from '../../../utils/fonts';
import { SECONDARY } from '../../../utils/colors';
import Notification from '../../../assets/svgs/notification.svg';
import React from 'react';
import Trash from '../../../assets/svgs/trash.svg';

function NotificationItem({ item, onPress, onDelete }) {
  return (
    <Pressable
      onPress={() => onPress(item.id)}
      style={[styles.item, !item.read && styles.itemUnread]}
    >
      <View style={styles.iconWrapper}>
        <Notification />
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text numberOfLines={1} style={styles.title}>
            {item.title}
          </Text>
          {!item.read && <View style={styles.dot} />}
        </View>

        <Text style={styles.body}>{item.body}</Text>

        <View style={styles.footer}>
          <Text style={styles.time}>{item.time}</Text>
          <Pressable
            hitSlop={12}
            style={styles.trashWrapper}
            onPress={() => onDelete(item.id)}
          >
            <Trash width={20} height={20} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

export default React.memo(NotificationItem);

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dcdcdc',
  },
  itemUnread: {
    backgroundColor: '#F3F9F5',
    borderWidth: 0,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EBF9F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  body: {
    fontFamily: CairoRegular,
    fontSize: 13,
    color: '#616A6B',
    marginTop: 2,
  },
  time: {
    fontFamily: CairoRegular,
    fontSize: 12,
    color: '#9E9E9E',
  },
  title: {
    flex: 1,
    fontFamily: CairoBold,
    fontSize: 15,
    color: '#000',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: SECONDARY,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  trashWrapper: {
    padding: 4,
  },
});
