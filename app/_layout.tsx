import 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Stack } from 'expo-router';
import { Tabs } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useColorScheme } from 'react-native';
import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import darkTheme from './utils/colorTheme/darkTheme';
import lightTheme from './utils/colorTheme/lightTheme';
import './i18n'; // Initialize i18n

export default function RootLayout() {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    setIsDarkMode(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <PaperProvider theme={theme}>
          <AuthProvider>
            <Stack screenOptions={{ headerShown: false }}>
              {/* Auth screens */}
              <Stack.Screen name="modules/auth/login" />
              <Stack.Screen name="modules/auth/register" />
              <Stack.Screen name="modules/auth/forgot-password" />
              <Stack.Screen name="modules/auth/otp" />
              <Stack.Screen name="modules/auth/reset-password" />
              
              {/* Tab navigation */}
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              
              {/* Standalone screens */}
              <Stack.Screen name="modules/buyer/orders" options={{ headerShown: true, title: 'My Orders' }} />
              <Stack.Screen name="modules/user/settings" options={{ headerShown: true, title: 'Settings' }} />
            </Stack>
          </AuthProvider>
        </PaperProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
