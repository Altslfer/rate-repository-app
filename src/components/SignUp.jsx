import {
  ScrollView,
  View,
  StyleSheet,
  Alert,
} from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';
import FormikTextInput from './FormikTextInput';
import FormButton from './FormButton';
import useSignIn from '../hooks/useSignIn';
import { CREATE_USER } from '../graphql/forms';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#ffffff',
  },
});

const initialValues = {
  username: '',
  password: '',
  passwordConfirmation: '',
};

const validationSchema = yup.object().shape({
  username: yup.string()
    .trim()
    .min(5, 'Username must have at least 5 characters')
    .max(30, 'Username must have at most 30 characters')
    .required('Username is required'),
  password: yup.string()
    .min(5, 'Password must have at least 5 characters')
    .max(50, 'Password must have at most 50 characters')
    .required('Password is required'),
  passwordConfirmation: yup.string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Password confirmation is required'),
});

const SignUp = () => {
  const navigate = useNavigate();
  const [createUser] = useMutation(CREATE_USER);
  const [signIn] = useSignIn();

  const onSubmit = async (values) => {
    const credentials = {
      username: values.username.trim(),
      password: values.password,
    };

    try {
      await createUser({
        variables: { user: credentials },
      });

      await signIn(credentials);
      navigate('/', { replace: true });
    } catch (error) {
      Alert.alert('Sign up failed', error.message);
    }
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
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

            <FormikTextInput
              name="passwordConfirmation"
              placeholder="Password confirmation"
              secureTextEntry
            />

            <FormButton
              title="Sign up"
              onPress={handleSubmit}
              disabled={isSubmitting}
            />
          </View>
        )}
      </Formik>
    </ScrollView>
  );
};

export default SignUp;
