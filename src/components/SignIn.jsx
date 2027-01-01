import { View, Pressable, StyleSheet } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import FormikTextInput from './FormikTextInput';
import Text from './Text';
import theme from '../theme';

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
    {({ handleSubmit }) => (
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
        >
          <Text
            color="white"
            fontWeight="bold"
            fontSize="subheading"
          >
            Sign in
          </Text>
        </Pressable>
      </View>
    )}
  </Formik>
);

const SignIn = () => {
  const onSubmit = (values) => {
    if (__DEV__) {
      console.log(values);
    }
  };

  return <SignInContainer onSubmit={onSubmit} />;
};

export default SignIn;
