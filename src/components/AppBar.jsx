import { View, Text, Pressable, StyleSheet } from 'react-native';
import Constants from 'expo-constants';
import { StatusBar } from 'expo-status-bar';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: '#24292e',
    flexDirection: 'row',
  },
  tab: {
    padding: 16,
  },
  text: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});

const AppBarTab = ({ children }) => (
  <Pressable style={styles.tab}>
    <Text style={styles.text}>{children}</Text>
  </Pressable>
);

const AppBar = () => (
  <View style={styles.container}>
    <StatusBar style="light" />
    <AppBarTab>Repositories</AppBarTab>
  </View>
);

export default AppBar;
