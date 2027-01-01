import { Pressable, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    padding: 16,
    borderRadius: 5,
    alignItems: 'center',
  },
});

const FormButton = ({ title, onPress, disabled }) => (
  <Pressable
    style={styles.button}
    onPress={onPress}
    disabled={disabled}
  >
    <Text color="white" fontWeight="bold" fontSize="subheading">
      {disabled ? 'Please wait...' : title}
    </Text>
  </Pressable>
);

export default FormButton;
