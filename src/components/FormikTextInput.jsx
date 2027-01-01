import { View, TextInput, StyleSheet } from 'react-native';
import { useField } from 'formik';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5da',
    borderRadius: 5,
    padding: 15,
    fontSize: 16,
    fontFamily: theme.fonts.main,
    color: theme.colors.textPrimary,
    backgroundColor: theme.colors.white,
  },
  errorInput: {
    borderColor: theme.colors.error,
  },
  errorText: {
    marginTop: 6,
    color: theme.colors.error,
  },
});

const FormikTextInput = ({ name, ...props }) => {
  const [field, meta, helpers] = useField(name);
  const showError = meta.touched && meta.error;

  return (
    <View style={styles.container}>
      <TextInput
        {...props}
        value={field.value}
        onChangeText={(value) => helpers.setValue(value)}
        onBlur={() => helpers.setTouched(true)}
        autoCapitalize="none"
        autoCorrect={false}
        placeholderTextColor="#8c959f"
        style={[styles.input, showError && styles.errorInput]}
      />
      {showError ? (
        <Text style={styles.errorText}>{meta.error}</Text>
      ) : null}
    </View>
  );
};

export default FormikTextInput;
