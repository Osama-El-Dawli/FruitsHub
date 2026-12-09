import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoBold, CairoRegular, CairoSemiBold } from '../../../utils/fonts';
import { PRIMARY } from '../../../utils/colors';

function Stars({ rating }) {
  return (
    <View style={styles.stars}>
      {[1, 2, 3, 4, 5].map(i => (
        <Icon
          key={i}
          name={i <= rating ? 'star' : 'star-border'}
          size={16}
          color={'#FFC529'}
        />
      ))}
    </View>
  );
}

function ReviewItem({ review }) {
  const date = new Date(review.date).toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {review.reviewerName?.[0]?.toUpperCase()}
          </Text>
        </View>
        <View style={styles.headerInfo}>
          <Text numberOfLines={1} style={styles.name}>
            {review.reviewerName}
          </Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <Stars rating={review.rating} />
      </View>
      <Text style={styles.comment}>{review.comment}</Text>
    </View>
  );
}

export default React.memo(ReviewItem);

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F7',
    borderRadius: 12,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EBF9F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: CairoBold,
    fontSize: 16,
    color: PRIMARY,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontFamily: CairoSemiBold,
    fontSize: 14,
    color: '#000',
  },
  date: {
    fontFamily: CairoRegular,
    fontSize: 11,
    color: '#9E9E9E',
  },
  stars: {
    flexDirection: 'row',
  },
  comment: {
    fontFamily: CairoRegular,
    fontSize: 13,
    color: '#616A6B',
    marginTop: 8,
  },
});
