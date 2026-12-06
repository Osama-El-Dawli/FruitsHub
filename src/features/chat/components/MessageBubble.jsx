import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { PRIMARY } from '../../../utils/colors';
import { CairoMedium, CairoSemiBold } from '../../../utils/fonts';

function formatTime(timestamp) {
  const d = new Date(timestamp);
  const h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  const period = h >= 12 ? 'م' : 'ص';
  return `${h % 12 || 12}:${m} ${period}`;
}

function MessageBubble({ message, mine }) {
  const { text, createdAt } = message;

  return (
    <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
      <Text style={[styles.text, mine && styles.mineText]}>{text}</Text>
      <Text style={[styles.time, mine && styles.mineTime]}>
        {formatTime(createdAt)}
      </Text>
    </View>
  );
}

export default React.memo(MessageBubble);

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 4,
    borderRadius: 12,
  },
  mine: {
    alignSelf: 'flex-start',
    backgroundColor: PRIMARY,
    borderBottomStartRadius: 2,
  },
  theirs: {
    alignSelf: 'flex-end',
    backgroundColor: '#F3F5F7',
    borderBottomEndRadius: 2,
  },
  text: {
    fontFamily: CairoMedium,
    fontSize: 14,
    color: '#1F2937',
  },
  mineText: {
    color: '#fff',
  },
  time: {
    fontFamily: CairoSemiBold,
    fontSize: 10,
    color: '#6B7280',
    alignSelf: 'flex-end',
    marginTop: 2,
  },
  mineTime: {
    color: '#ffffffb3',
  },
});
