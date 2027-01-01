import { View, Image, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 6,
    marginRight: 16,
  },
  details: {
    flex: 1,
  },
  description: {
    marginVertical: 7,
    lineHeight: 20,
  },
  language: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
  },
  statistics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 18,
  },
  statistic: {
    alignItems: 'center',
  },
  label: {
    marginTop: 5,
  },
});

const formatCount = (count) =>
  count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count;

const Statistic = ({ value, label }) => (
  <View style={styles.statistic}>
    <Text fontWeight="bold">{formatCount(value)}</Text>
    <Text color="textSecondary" style={styles.label}>
      {label}
    </Text>
  </View>
);

const RepositoryItem = ({ item }) => (
  <View style={styles.card} testID="repositoryItem">
    <View style={styles.header}>
      <Image
        source={{ uri: item.ownerAvatarUrl }}
        style={styles.avatar}
      />
      <View style={styles.details}>
        <Text fontWeight="bold" fontSize="subheading">
          {item.fullName}
        </Text>
        <Text color="textSecondary" style={styles.description}>
          {item.description}
        </Text>
        <View style={styles.language}>
          <Text color="white">{item.language}</Text>
        </View>
      </View>
    </View>
    <View style={styles.statistics}>
      <Statistic value={item.stargazersCount} label="Stars" />
      <Statistic value={item.forksCount} label="Forks" />
      <Statistic value={item.reviewCount} label="Reviews" />
      <Statistic value={item.ratingAverage} label="Rating" />
    </View>
  </View>
);

export default RepositoryItem;
