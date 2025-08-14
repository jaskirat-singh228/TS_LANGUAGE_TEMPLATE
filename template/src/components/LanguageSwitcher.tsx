import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import i18n from '../i18n';
import { useLanguageStore } from '../store/useLanguageStore';

const languages = [
  { label: 'English', value: 'en' },
  { label: 'हिन्दी', value: 'hi' },
  { label: 'اردو', value: 'ur' },
  { label: 'ਪੰਜਾਬੀ', value: 'pa' },
  { label: 'తెలుగు', value: 'te' },
  { label: 'മലയാളം', value: 'ml' },
  { label: 'فارسی', value: 'fa' },
  { label: 'नेपाली', value: 'ne' },
];

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguageStore();

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{i18n.t('change_language')}</Text>
      {languages.map(lang => (
        <Button
          key={lang.value}
          title={lang.label}
          onPress={() => setLanguage(lang.value)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginTop: 20 },
  picker: { height: 50, width: 250 },
  label: { fontSize: 18, textAlign: 'center', marginBottom: 10 },
});

export default LanguageSwitcher;
