import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Avatar, Title, Text, useTheme, Surface, List, Divider, Button, Card } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import useAuth from '../../contexts/AuthContext';
import LanguageSelector from '../../components/LanguageSelector';

export default function ProfileScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  const menuItems = [
    { title: t('profile.editProfile'), icon: 'account-edit', onPress: () => console.log('Edit profile') },
    { title: t('profile.shippingAddresses'), icon: 'map-marker', onPress: () => console.log('Addresses') },
    { title: t('profile.paymentMethods'), icon: 'credit-card', onPress: () => console.log('Payment') },
    { title: t('profile.orderHistory'), icon: 'history', onPress: () => console.log('Orders') },
    { title: t('settings.notifications'), icon: 'bell', onPress: () => console.log('Notifications') },
    { title: t('settings.privacyAndSecurity'), icon: 'shield-check', onPress: () => console.log('Privacy') },
    { title: t('profile.helpSupport'), icon: 'help-circle', onPress: () => console.log('Help') },
    { title: t('settings.about'), icon: 'information', onPress: () => console.log('About') },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Surface style={[styles.profileHeader, { backgroundColor: theme.colors.primary }]} elevation={2}>
        <Avatar.Text 
          size={80} 
          label={user?.firstName?.[0] || user?.email[0] || 'U'} 
          style={styles.avatar}
        />
        <Title style={[styles.name, { color: theme.colors.onPrimary }]}>
          {user?.firstName && user?.lastName 
            ? `${user.firstName} ${user.lastName}` 
            : t('profile.userProfile')}
        </Title>
        <Text style={[styles.email, { color: theme.colors.onPrimary }]}>
          {user?.email}
        </Text>
        <Button 
          mode="outlined" 
          style={styles.editButton}
          textColor={theme.colors.onPrimary}
          onPress={() => console.log('Edit profile')}
        >
          {t('profile.editProfile')}
        </Button>
      </Surface>

      <Card style={styles.statsCard}>
        <Card.Content>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: theme.colors.primary }]}>12</Text>
              <Text style={styles.statLabel}>{t('navigation.orders')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: theme.colors.primary }]}>4</Text>
              <Text style={styles.statLabel}>{t('navigation.wishlist')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: theme.colors.primary }]}>2</Text>
              <Text style={styles.statLabel}>{t('products.reviews')}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Surface style={styles.menuSection} elevation={1}>
        <List.Section>
          {menuItems.map((item, index) => (
            <React.Fragment key={item.title}>
              <List.Item
                title={item.title}
                left={props => <List.Icon {...props} icon={item.icon} />}
                right={props => <List.Icon {...props} icon="chevron-right" />}
                onPress={item.onPress}
              />
              {index < menuItems.length - 1 && <Divider />}
            </React.Fragment>
          ))}
          <Divider />
          <LanguageSelector showAsDialog={true} />
        </List.Section>
      </Surface>

      <Button 
        mode="outlined" 
        style={styles.logoutButton}
        onPress={logout}
        icon="logout"
      >
        {t('settings.logout')}
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    paddingVertical: 32,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  avatar: {
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    marginBottom: 16,
    opacity: 0.9,
  },
  editButton: {
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  statsCard: {
    margin: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 14,
    marginTop: 4,
    opacity: 0.7,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E0E0E0',
  },
  menuSection: {
    margin: 16,
    borderRadius: 12,
  },
  logoutButton: {
    margin: 16,
    marginBottom: 32,
  },
});