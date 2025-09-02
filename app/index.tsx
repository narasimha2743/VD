import { Redirect } from 'expo-router';
import useAuth from './contexts/AuthContext';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from 'react-native-paper';

export default function Index() {
  const { user, isLoading } = useAuth();
  const theme = useTheme();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return <Redirect href={user ? "/(tabs)/products" : "/modules/auth/login"} />;
}