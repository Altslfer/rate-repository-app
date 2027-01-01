import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react-native';
import { SignInContainer } from '../../components/SignIn';

jest.mock('../../hooks/useSignIn', () => jest.fn());

jest.mock('react-router-native', () => ({
  useNavigate: () => jest.fn(),
}));

describe('SignIn', () => {
  describe('SignInContainer', () => {
    it('calls onSubmit with correct arguments when a valid form is submitted', async () => {
      const onSubmit = jest.fn();

      await render(
        <SignInContainer onSubmit={onSubmit} />
      );

      await fireEvent.changeText(
        screen.getByPlaceholderText('Username'),
        'testuser'
      );

      await fireEvent.changeText(
        screen.getByPlaceholderText('Password'),
        'test123'
      );

      await fireEvent.press(
        screen.getByTestId('signInButton')
      );

      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledTimes(1);

        expect(onSubmit.mock.calls[0][0]).toEqual({
          username: 'testuser',
          password: 'test123',
        });
      });
    });
  });
});
