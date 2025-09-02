import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Text, useTheme, Surface, List, Divider, Switch, RadioButton } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '../../components/LanguageSelector';

export default function SettingsScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const systemColorScheme = useColorScheme();
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [themeMode, setThemeMode] = useState<'system' | 'light' | 'dark'>('system');
  const [language, setLanguage] = useState('en');

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Surface style={styles.section} elevation={1}>
        <Title style={styles.sectionTitle}>{t('common.appearance')}</Title>
        <List.Item
          title={t('settings.theme')}
          description={`Current: ${themeMode === 'system' ? `System (${systemColorScheme})` : themeMode}`}
          left={props => <List.Icon {...props} icon="theme-light-dark" />}
        />
        <View style={styles.radioGroup}>
          <RadioButton.Group onValueChange={value => setThemeMode(value as any)} value={themeMode}>
            <View style={styles.radioItem}>
              <RadioButton value="system" />
              <Text>System</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="light" />
              <Text>Light</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="dark" />
              <Text>Dark</Text>
            </View>
          </RadioButton.Group>
        </View>
      </Surface>

      <Surface style={styles.section} elevation={1}>
        <Title style={styles.sectionTitle}>{t('settings.notifications')}</Title>
        <List.Item
          title={t('settings.enableNotifications')}
          description={t('settings.receiveAppNotifications')}
          left={props => <List.Icon {...props} icon="bell" />}
          right={() => (
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              color={theme.colors.primary}
            />
          )}
        />
        <Divider />
        <List.Item
          title={t('settings.emailNotifications')}
          description={t('settings.receiveEmailUpdates')}
          left={props => <List.Icon {...props} icon="email" />}
          right={() => (
            <Switch
              value={emailNotifications}
              onValueChange={setEmailNotifications}
              color={theme.colors.primary}
              disabled={!notifications}
            />
          )}
        />
        <Divider />
        <List.Item
          title={t('settings.pushNotifications')}
          description={t('settings.instantUpdates')}
          left={props => <List.Icon {...props} icon="cellphone" />}
          right={() => (
            <Switch
              value={pushNotifications}
              onValueChange={setPushNotifications}
              color={theme.colors.primary}
              disabled={!notifications}
            />
          )}
        />
      </Surface>

      <Surface style={styles.section} elevation={1}>
        <Title style={styles.sectionTitle}>{t('settings.languageAndRegion')}</Title>
        <LanguageSelector showAsDialog={true} />
        <Divider />
        <List.Item
          title={t('settings.currency')}
          description="USD ($)"
          left={props => <List.Icon {...props} icon="currency-usd" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Change currency')}
        />
      </Surface>

      <Surface style={styles.section} elevation={1}>
        <Title style={styles.sectionTitle}>{t('settings.privacyAndSecurity')}</Title>
        <List.Item
          title={t('settings.changePassword')}
          left={props => <List.Icon {...props} icon="lock" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Change password')}
        />
        <Divider />
        <List.Item
          title={t('settings.twoFactorAuth')}
          description={t('settings.notEnabled')}
          left={props => <List.Icon {...props} icon="shield-check" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Setup 2FA')}
        />
        <Divider />
        <List.Item
          title={t('settings.privacyPolicy')}
          left={props => <List.Icon {...props} icon="file-document" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('View privacy policy')}
        />
        <Divider />
        <List.Item
          title={t('settings.termsOfService')}
          left={props => <List.Icon {...props} icon="file-check" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('View terms')}
        />
      </Surface>

      <Surface style={styles.section} elevation={1}>
        <Title style={styles.sectionTitle}>{t('settings.account')}</Title>
        <List.Item
          title={t('settings.deleteAccount')}
          description={t('settings.permanentlyDelete')}
          titleStyle={{ color: theme.colors.error }}
          left={props => <List.Icon {...props} icon="delete" color={theme.colors.error} />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => console.log('Delete account')}
        />
      </Surface>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    margin: 16,
    marginBottom: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 16,
    paddingBottom: 8,
  },
  radioGroup: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
});