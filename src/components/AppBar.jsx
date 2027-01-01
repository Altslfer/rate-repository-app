import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { useNavigate } from 'react-router-native';
import { useApolloClient, useQuery } from '@apollo/client/react';
import Constants from 'expo-constants';
import Text from './Text';
import { ME } from '../graphql/queries';
import useAuthStorage from '../hooks/useAuthStorage';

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

const AppBarTab = ({ onPress, children }) => (
  <Pressable onPress={onPress} style={styles.tab}>
    <Text color="white" fontSize="subheading" fontWeight="bold">
      {children}
    </Text>
  </Pressable>
);

const AppBar = () => {
  const navigate = useNavigate();
  const client = useApolloClient();
  const authStorage = useAuthStorage();
  const { data, loading } = useQuery(ME);

  const signOut = async () => {
    await authStorage.removeAccessToken();
    await client.resetStore();
    navigate('/', { replace: true });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsHorizontalScrollIndicator={false}
      >
        <AppBarTab onPress={() => navigate('/')}>
          Repositories
        </AppBarTab>

        {!loading && (
          data?.me ? (
            <>
              <AppBarTab onPress={() => navigate('/create-review')}>
                Create a review
              </AppBarTab>

              <AppBarTab onPress={() => navigate('/my-reviews')}>
                My reviews
              </AppBarTab>

              <AppBarTab onPress={signOut}>
                Sign out
              </AppBarTab>
            </>
          ) : (
            <>
              <AppBarTab onPress={() => navigate('/signin')}>
                Sign in
              </AppBarTab>

              <AppBarTab onPress={() => navigate('/signup')}>
                Sign up
              </AppBarTab>
            </>
          )
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
