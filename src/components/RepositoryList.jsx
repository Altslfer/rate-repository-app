import {
  FlatList,
  View,
  StyleSheet,
  ActivityIndicator,
  Pressable,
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

export const RepositoryListContainer = ({
  repositories,
  onSelect,
}) => {
  const nodes = repositories?.edges.map(edge => edge.node) ?? [];

  return (
    <FlatList
      data={nodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <Pressable onPress={() => onSelect?.(item.id)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={item => item.id}
    />
  );
};

const RepositoryList = ({ onSelect }) => {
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
    <RepositoryListContainer
      repositories={repositories}
      onSelect={onSelect}
    />
  );
};

export default RepositoryList;
