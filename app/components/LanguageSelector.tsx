import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { 
  List, 
  Dialog, 
  Portal, 
  RadioButton, 
  Button, 
  Text, 
  useTheme,
  ActivityIndicator 
} from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useLanguage, SupportedLanguage } from '../contexts/LanguageContext';

interface LanguageSelectorProps {
  showAsDialog?: boolean;
  onLanguageChange?: (language: SupportedLanguage) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ 
  showAsDialog = false,
  onLanguageChange 
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { 
    currentLanguage, 
    changeLanguage, 
    isLoading, 
    getSupportedLanguages 
  } = useLanguage();
  
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const supportedLanguages = getSupportedLanguages();

  const handleLanguageChange = async (language: SupportedLanguage) => {
    if (language === currentLanguage) {
      setIsDialogVisible(false);
      return;
    }

    setIsChanging(true);
    try {
      await changeLanguage(language);
      onLanguageChange?.(language);
      if (showAsDialog) {
        setIsDialogVisible(false);
      }
    } catch (error) {
      console.error('Failed to change language:', error);
      // You might want to show a toast or alert here
    } finally {
      setIsChanging(false);
    }
  };

  const getCurrentLanguageName = () => {
    const currentLang = supportedLanguages.find(lang => lang.code === currentLanguage);
    return currentLang ? currentLang.nativeName : 'English';
  };

  if (showAsDialog) {
    return (
      <>
        <List.Item
          title={t('settings.language')}
          description={getCurrentLanguageName()}
          left={(props) => <List.Icon {...props} icon="translate" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => setIsDialogVisible(true)}
          disabled={isLoading}
        />
        
        <Portal>
          <Dialog
            visible={isDialogVisible}
            onDismiss={() => setIsDialogVisible(false)}
            style={styles.dialog}
          >
            <Dialog.Title>{t('settings.changeLanguage')}</Dialog.Title>
            <Dialog.Content>
              {isChanging ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" />
                  <Text style={styles.loadingText}>
                    {t('common.loading')}
                  </Text>
                </View>
              ) : (
                <RadioButton.Group
                  onValueChange={(value) => handleLanguageChange(value as SupportedLanguage)}
                  value={currentLanguage}
                >
                  {supportedLanguages.map((language) => (
                    <View key={language.code} style={styles.radioItem}>
                      <RadioButton.Item
                        label={`${language.nativeName} (${language.name})`}
                        value={language.code}
                        labelStyle={styles.radioLabel}
                        disabled={isChanging}
                      />
                    </View>
                  ))}
                </RadioButton.Group>
              )}
            </Dialog.Content>
            <Dialog.Actions>
              <Button
                onPress={() => setIsDialogVisible(false)}
                disabled={isChanging}
              >
                {t('common.cancel')}
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </>
    );
  }

  // Inline version for non-dialog usage
  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
        {t('settings.language')}
      </Text>
      
      {isChanging ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" />
          <Text style={styles.loadingText}>{t('common.loading')}</Text>
        </View>
      ) : (
        <RadioButton.Group
          onValueChange={(value) => handleLanguageChange(value as SupportedLanguage)}
          value={currentLanguage}
        >
          {supportedLanguages.map((language) => (
            <View key={language.code} style={styles.radioItem}>
              <RadioButton.Item
                label={`${language.nativeName} (${language.name})`}
                value={language.code}
                labelStyle={styles.radioLabel}
                disabled={isChanging}
              />
            </View>
          ))}
        </RadioButton.Group>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  dialog: {
    maxHeight: '80%',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  radioItem: {
    marginVertical: 4,
  },
  radioLabel: {
    fontSize: 16,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  loadingText: {
    marginLeft: 12,
    fontSize: 16,
  },
});

export default LanguageSelector;