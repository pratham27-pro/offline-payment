import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';

/**
 * Main App Component
 */
export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <HomeScreen />
    </>
  );
}
