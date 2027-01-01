import { NativeRouter } from 'react-router-native';
import { ApolloProvider } from '@apollo/client/react';
import { StatusBar } from 'expo-status-bar';
import Main from './src/components/Main';
import createApolloClient from './src/utils/apolloClient';

const apolloClient = createApolloClient();

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <NativeRouter>
        <StatusBar style="light" />
        <Main />
      </NativeRouter>
    </ApolloProvider>
  );
}
