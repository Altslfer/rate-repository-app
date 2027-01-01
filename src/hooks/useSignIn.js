import { useMutation, useApolloClient } from '@apollo/client/react';
import { AUTHENTICATE } from '../graphql/mutations';
import useAuthStorage from './useAuthStorage';

const useSignIn = () => {
  const [mutate, result] = useMutation(AUTHENTICATE);
  const authStorage = useAuthStorage();
  const client = useApolloClient();

  const signIn = async ({ username, password }) => {
    const response = await mutate({
      variables: {
        credentials: { username, password },
      },
    });

    const token = response.data?.authenticate?.accessToken;

    if (!token) {
      throw new Error('Authentication failed');
    }

    await authStorage.setAccessToken(token);
    await client.resetStore();

    return response;
  };

  return [signIn, result];
};

export default useSignIn;
