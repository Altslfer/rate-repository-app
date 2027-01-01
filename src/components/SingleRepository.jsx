import {
  View,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useParams } from 'react-router-native';
import { Linking } from 'react-native';
import RepositoryItem from './RepositoryItem';
import ReviewItem from './ReviewItem';
import useRepository from '../hooks/useRepository';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#ffffff',
    marginBottom: 10,
    paddingBottom: 16,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 5,
    padding: 15,
    marginHorizontal: 16,
    marginTop: 6,
    alignItems: 'center',
  },
  separator: {
    height: 10,
  },
  message: {
    padding: 20,
    textAlign: 'center',
  },
});

const RepositoryHeader = ({ repository }) => (
  <View style={styles.header}>
    <RepositoryItem item={repository} />

    <Pressable
      style={styles.button}
      onPress={() => Linking.openURL(repository.url)}
    >
      <Text color="white" fontWeight="bold" fontSize="subheading">
        Open in GitHub
      </Text>
    </Pressable>
  </View>
);

const Separator = () => <View style={styles.separator} />;

const SingleRepository = () => {
  const { id } = useParams();
  const { repository, loading, error, fetchMore } = useRepository(id);

  if (loading && !repository) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return (
      <Text color="error" style={styles.message}>
        {error.message}
      </Text>
    );
  }

  if (!repository) {
    return <Text style={styles.message}>Repository not found</Text>;
  }

  const reviews = repository.reviews.edges.map(edge => edge.node);

  return (
    <FlatList
      data={reviews}
      onEndReached={fetchMore}
      onEndReachedThreshold={0.3}
      ListFooterComponent={
        loading && repository.reviews.pageInfo.hasNextPage
          ? <ActivityIndicator size="small" />
          : null
      }
      keyExtractor={item => item.id}
      renderItem={({ item }) => <ReviewItem review={item} />}
      ListHeaderComponent={
        <RepositoryHeader repository={repository} />
      }
      ItemSeparatorComponent={Separator}
      ListEmptyComponent={
        <Text style={styles.message}>No reviews yet</Text>
      }
    />
  );
};

export default SingleRepository;
