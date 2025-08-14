import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LanguageSwitcher from './src/components/LanguageSwitcher';
import i18n, { setI18nConfig } from './src/i18n';
import { useLanguageStore } from './src/store/useLanguageStore';

const App = () => {
  const { language } = useLanguageStore();

  useEffect(() => {
    setI18nConfig(language);
  }, [language]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{i18n.t('welcome')}</Text>
      <LanguageSwitcher />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold' },
});

export default App;
