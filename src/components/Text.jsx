import { Text as NativeText } from 'react-native';
import theme from '../theme';

const Text = ({ color, fontSize, fontWeight, style, ...props }) => (
  <NativeText
    style={[
      {
        color: theme.colors[color] || theme.colors.textPrimary,
        fontSize: theme.fontSizes[fontSize] || theme.fontSizes.body,
        fontWeight: theme.fontWeights[fontWeight] || '400',
        fontFamily: theme.fonts.main,
      },
      style,
    ]}
    {...props}
  />
);

export default Text;
