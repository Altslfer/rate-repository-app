import { View, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'react-router-native';
import Constants from 'expo-constants';
import Text from './Text';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: '#24292e',
  },
  scroll: {
    flexGrow: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tab: {
    padding: 16,
  },
});

const AppBarTab = ({ to, children }) => (
  <Link to={to} style={styles.tab} underlayColor="#363b40">
    <Text color="white" fontSize="subheading" fontWeight="bold">
      {children}
    </Text>
  </Link>
);

const AppBar = () => (
  <View style={styles.container}>
    <ScrollView
      horizontal
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsHorizontalScrollIndicator={false}
    >
      <AppBarTab to="/">Repositories</AppBarTab>
      <AppBarTab to="/signin">Sign in</AppBarTab>
    </ScrollView>
  </View>
);

export default AppBar;
