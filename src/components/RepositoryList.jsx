import { useState } from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  TextInput,
} from 'react-native';
import RepositoryItem from './RepositoryItem';
import useRepositories from '../hooks/useRepositories';
import useDebounce from '../hooks/useDebounce';
import Text from './Text';
import theme from '../theme';

const options = [
  {
    label: 'Latest repositories',
    orderBy: 'CREATED_AT',
    orderDirection: 'DESC',
  },
  {
    label: 'Highest rated repositories',
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'DESC',
  },
  {
    label: 'Lowest rated repositories',
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'ASC',
  },
];

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  header: {
    padding: 14,
  },
  search: {
    backgroundColor: '#ffffff',
    borderRadius: 7,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontFamily: theme.fonts.main,
    color: theme.colors.textPrimary,
  },
  selector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingTop: 18,
    paddingBottom: 5,
  },
  menu: {
    backgroundColor: '#ffffff',
    borderRadius: 7,
    marginTop: 10,
    overflow: 'hidden',
  },
  option: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
  },
  selected: {
    backgroundColor: '#eaf3ff',
  },
  center: {
    padding: 25,
    alignItems: 'center',
  },
});

const ListHeader = ({
  search,
  setSearch,
  selected,
  setSelected,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.header}>
      <TextInput
        placeholder="Search repositories"
        placeholderTextColor="#777777"
        style={styles.search}
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />

      <Pressable
        style={styles.selector}
        onPress={() => setOpen(!open)}
      >
        <Text fontSize="subheading">
          {options[selected].label}
        </Text>
        <Text>{open ? '▲' : '▼'}</Text>
      </Pressable>

      {open && (
        <View style={styles.menu}>
          {options.map((option, index) => (
            <Pressable
              key={option.label}
              style={[
                styles.option,
                index === selected && styles.selected,
              ]}
              onPress={() => {
                setSelected(index);
                setOpen(false);
              }}
            >
              <Text
                color={index === selected ? 'primary' : 'textPrimary'}
              >
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

const ItemSeparator = () => (
  <View style={styles.separator} />
);

export const RepositoryListContainer = ({
  repositories,
  onSelect,
  header,
  loading,
  error,
}) => {
  const nodes = repositories?.edges.map(edge => edge.node) ?? [];

  return (
    <FlatList
      data={nodes}
      ListHeaderComponent={header}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <Pressable onPress={() => onSelect?.(item.id)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={item => item.id}
      ListEmptyComponent={
        <View style={styles.center}>
          {loading ? (
            <ActivityIndicator size="large" />
          ) : error ? (
            <Text color="error">{error.message}</Text>
          ) : (
            <Text>No repositories found</Text>
          )}
        </View>
      }
    />
  );
};

const RepositoryList = ({ onSelect }) => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(0);

  const keyword = useDebounce(search, 500);

  const { repositories, loading, error } = useRepositories({
    orderBy: options[selected].orderBy,
    orderDirection: options[selected].orderDirection,
    searchKeyword: keyword.trim(),
  });

  return (
    <RepositoryListContainer
      repositories={repositories}
      onSelect={onSelect}
      loading={loading}
      error={error}
      header={
        <ListHeader
          search={search}
          setSearch={setSearch}
          selected={selected}
          setSelected={setSelected}
        />
      }
    />
  );
};

export default RepositoryList;
