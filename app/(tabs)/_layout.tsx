import { Tabs } from 'expo-router';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.onPrimary,
      }}
    >
      <Tabs.Screen
        name="products"
        options={{
          title: t('navigation.products'),
          tabBarLabel: t('navigation.products'),
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons 
              name={focused ? "shopping" : "shopping-outline"} 
              color={color} 
              size={focused ? size + 4 : size} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: t('navigation.cart'),
          tabBarLabel: t('navigation.cart'),
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons 
              name={focused ? "cart" : "cart-outline"} 
              color={color} 
              size={focused ? size + 4 : size} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{
          title: t('navigation.wishlist'),
          tabBarLabel: t('navigation.wishlist'),
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons 
              name={focused ? "heart" : "heart-outline"} 
              color={color} 
              size={focused ? size + 4 : size} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('navigation.profile'),
          tabBarLabel: t('navigation.profile'),
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons 
              name={focused ? "account" : "account-outline"} 
              color={color} 
              size={focused ? size + 4 : size} 
            />
          ),
        }}
      />
    </Tabs>
  );
}