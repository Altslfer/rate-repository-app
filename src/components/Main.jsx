import Constants from 'expo-constants';
import { View, StyleSheet } from 'react-native';
import RepositoryList from './RepositoryList';

const styles = StyleSheet.create({
  container: {
    marginTop: Constants.statusBarHeight,
    flex: 1,
  },
});

export default function Main() {
  return (
    <View style={styles.container}>
      <RepositoryList />
    </View>
  );
}
