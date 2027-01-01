import MyReviews from './MyReviews';
import { View, StyleSheet } from 'react-native';
import {
  Route,
  Routes,
  Navigate,
  useNavigate,
} from 'react-router-native';
import AppBar from './AppBar';
import RepositoryList from './RepositoryList';
import SignIn from './SignIn';
import SignUp from './SignUp';
import CreateReview from './CreateReview';
import SingleRepository from './SingleRepository';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});

const Main = () => {
  const navigate = useNavigate();

  return (
    <View style={styles.container}>
      <AppBar />
      <Routes>
        <Route path="/my-reviews" element={<MyReviews />} />
        <Route
          path="/"
          element={
            <RepositoryList
              onSelect={id => navigate(`/repository/${id}`)}
            />
          }
        />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/create-review" element={<CreateReview />} />
        <Route
          path="/repository/:id"
          element={<SingleRepository />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </View>
  );
};

export default Main;
