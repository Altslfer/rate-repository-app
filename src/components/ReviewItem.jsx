import { View, StyleSheet } from 'react-native';
import { format } from 'date-fns';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 16,
  },
  rating: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  date: {
    marginTop: 4,
    marginBottom: 8,
  },
  review: {
    lineHeight: 21,
  },
});

const ReviewItem = ({ review }) => (
  <View style={styles.container}>
    <View style={styles.rating}>
      <Text color="primary" fontWeight="bold">
        {review.rating}
      </Text>
    </View>

    <View style={styles.content}>
      <Text fontWeight="bold" fontSize="subheading">
        {review.user.username}
      </Text>

      <Text color="textSecondary" style={styles.date}>
        {format(new Date(review.createdAt), 'dd MMM yyyy')}
      </Text>

      <Text style={styles.review}>
        {review.text}
      </Text>
    </View>
  </View>
);

export default ReviewItem;
