import { NativeRouter } from 'react-router-native';
import { StatusBar } from 'expo-status-bar';
import Main from './src/components/Main';

export default function App() {
  return (
    <NativeRouter>
      <StatusBar style="light" />
      <Main />
    </NativeRouter>
  );
}
