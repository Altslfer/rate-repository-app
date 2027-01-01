import {
  View,
  FlatList,
  StyleSheet,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useQuery, useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';
import { format } from 'date-fns';
import Text from './Text';
import theme from '../theme';
import {
  GET_MY_REVIEWS,
  DELETE_REVIEW,
} from '../graphql/myReviews';

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: '#ffffff',
  },
  row: {
    flexDirection: 'row',
  },
  rating: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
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
  actions: {
    flexDirection: 'row',
    marginTop: 18,
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewButton: {
    backgroundColor: theme.colors.primary,
  },
  deleteButton: {
    backgroundColor: theme.colors.error,
  },
  separator: {
    height: 10,
  },
  message: {
    padding: 24,
    textAlign: 'center',
  },
});

const Separator = () => <View style={styles.separator} />;

const MyReviewItem = ({ review, onDelete }) => {
  const navigate = useNavigate();

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.rating}>
          <Text color="primary" fontWeight="bold">
            {review.rating}
          </Text>
        </View>

        <View style={styles.content}>
          <Text fontSize="subheading" fontWeight="bold">
            {review.repository.fullName}
          </Text>

          <Text color="textSecondary" style={styles.date}>
            {format(new Date(review.createdAt), 'dd MMM yyyy')}
          </Text>

          <Text style={styles.review}>
            {review.text}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={[styles.button, styles.viewButton]}
          onPress={() =>
            navigate(`/repository/${review.repositoryId}`)
          }
        >
          <Text color="white" fontWeight="bold">
            View repository
          </Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.deleteButton]}
          onPress={() => onDelete(review.id)}
        >
          <Text color="white" fontWeight="bold">
            Delete review
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const MyReviews = () => {
  const { data, loading, error, refetch } = useQuery(
    GET_MY_REVIEWS,
    { fetchPolicy: 'cache-and-network' }
  );

  const [deleteReview] = useMutation(DELETE_REVIEW);

  const handleDelete = (id) => {
    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteReview({ variables: { id } });
              await refetch();
            } catch (err) {
              Alert.alert('Delete failed', err.message);
            }
          },
        },
      ]
    );
  };

  if (loading && !data) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return (
      <Text color="error" style={styles.message}>
        {error.message}
      </Text>
    );
  }

  const reviews =
    data?.me?.reviews?.edges?.map(edge => edge.node) ?? [];

  return (
    <FlatList
      data={reviews}
      keyExtractor={item => item.id}
      ItemSeparatorComponent={Separator}
      renderItem={({ item }) => (
        <MyReviewItem review={item} onDelete={handleDelete} />
      )}
      ListEmptyComponent={
        <Text style={styles.message}>
          You have no reviews yet.
        </Text>
      }
    />
  );
};

export default MyReviews;
