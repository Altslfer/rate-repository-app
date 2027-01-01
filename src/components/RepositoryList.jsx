import {
  FlatList,
  View,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import RepositoryItem from './RepositoryItem';
import useRepositories from '../hooks/useRepositories';
import Text from './Text';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  center: {
    padding: 20,
    alignItems: 'center',
  },
});

const ItemSeparator = () => (
  <View style={styles.separator} />
);

export const RepositoryListContainer = ({ repositories }) => {
  const nodes = repositories?.edges.map(edge => edge.node) ?? [];

  return (
    <FlatList
      data={nodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => <RepositoryItem item={item} />}
      keyExtractor={item => item.id}
      ListEmptyComponent={
        <View style={styles.center}>
          <Text>No repositories found</Text>
        </View>
      }
    />
  );
};

const RepositoryList = () => {
  const { repositories, loading, error } = useRepositories();

  if (loading && !repositories) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text color="error">{error.message}</Text>
      </View>
    );
  }

  return (
    <RepositoryListContainer repositories={repositories} />
  );
};

export default RepositoryList;
