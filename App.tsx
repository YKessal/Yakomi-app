import { ScreenContent } from './components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import {NavigationContainer, DarkTheme, Theme} from '@react-navigation/native';
import './global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

export default function App() {
  const Stack = createNativeStackNavigator();
  const customTheme : Theme= {
    ...DarkTheme,
    colors: {
        ...DarkTheme.colors,
        background: '#0D0D0D',
        card: '#161616',
        text: '#FFFFFF',
        primary: '#E50914',
      },
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={customTheme}>
        <Stack.Navigator screenOptions = {{headerShown: false}}>
          <Stack.Screen name="Yakomi" component={ScreenContent} initialParams={{ title: "Yakomi", path: "/" }} />
        </Stack.Navigator>
        <StatusBar style={customTheme.dark ? 'light' : 'dark'} />
      </NavigationContainer>
      
    </SafeAreaProvider>
  );
}