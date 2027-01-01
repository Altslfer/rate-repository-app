import { View, Pressable, StyleSheet, Alert } from 'react-native';
import { Formik } from 'formik';
import { useNavigate } from 'react-router-native';
import * as yup from 'yup';
import FormikTextInput from './FormikTextInput';
import Text from './Text';
import theme from '../theme';
import useSignIn from '../hooks/useSignIn';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: theme.colors.white,
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: 16,
    borderRadius: 5,
    alignItems: 'center',
  },
});

const initialValues = {
  username: '',
  password: '',
};

const validationSchema = yup.object().shape({
  username: yup.string().trim().required('Username is required'),
  password: yup.string().required('Password is required'),
});

export const SignInContainer = ({ onSubmit }) => (
  <Formik
    initialValues={initialValues}
    onSubmit={onSubmit}
    validationSchema={validationSchema}
  >
    {({ handleSubmit, isSubmitting }) => (
      <View style={styles.container}>
        <FormikTextInput
          name="username"
          placeholder="Username"
        />
        <FormikTextInput
          name="password"
          placeholder="Password"
          secureTextEntry
        />
        <Pressable
          style={styles.button}
          onPress={handleSubmit}
          disabled={isSubmitting}
          testID="signInButton"
        >
          <Text color="white" fontWeight="bold" fontSize="subheading">
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </Text>
        </Pressable>
      </View>
    )}
  </Formik>
);

const SignIn = () => {
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      await signIn(values);
      navigate('/', { replace: true });
    } catch (error) {
      Alert.alert('Sign in failed', error.message);
    }
  };

  return <SignInContainer onSubmit={onSubmit} />;
};

export default SignIn;
