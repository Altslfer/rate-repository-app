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
import { CREATE_REVIEW } from '../graphql/forms';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#ffffff',
  },
});

const initialValues = {
  ownerName: '',
  repositoryName: '',
  rating: '',
  text: '',
};

const validationSchema = yup.object().shape({
  ownerName: yup.string()
    .trim()
    .required('Repository owner is required'),
  repositoryName: yup.string()
    .trim()
    .required('Repository name is required'),
  rating: yup.number()
    .typeError('Rating must be a number')
    .integer('Rating must be a whole number')
    .min(0, 'Minimum rating is 0')
    .max(100, 'Maximum rating is 100')
    .required('Rating is required'),
  text: yup.string().optional(),
});

const CreateReview = () => {
  const navigate = useNavigate();
  const [createReview] = useMutation(CREATE_REVIEW);

  const onSubmit = async (values, { resetForm }) => {
    try {
      const { data } = await createReview({
        variables: {
          review: {
            ownerName: values.ownerName.trim(),
            repositoryName: values.repositoryName.trim(),
            rating: Number(values.rating),
            text: values.text.trim(),
          },
        },
      });

      resetForm();
      navigate(`/repository/${data.createReview.repositoryId}`);
    } catch (error) {
      Alert.alert('Review failed', error.message);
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
              name="ownerName"
              placeholder="Repository owner name"
            />

            <FormikTextInput
              name="repositoryName"
              placeholder="Repository name"
            />

            <FormikTextInput
              name="rating"
              placeholder="Rating between 0 and 100"
              keyboardType="number-pad"
            />

            <FormikTextInput
              name="text"
              placeholder="Review"
              multiline
              numberOfLines={4}
            />

            <FormButton
              title="Create a review"
              onPress={handleSubmit}
              disabled={isSubmitting}
            />
          </View>
        )}
      </Formik>
    </ScrollView>
  );
};

export default CreateReview;
