/**
 * Settings Screen - Theme, Language, and Reset options
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../src/context/AppContext';
import { t } from '../src/i18n';
import { languageNames } from '../src/i18n/translations';
import ModalConfirm from '../src/components/ModalConfirm';

const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'العربية' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' },
];

export default function SettingsScreen() {
  const {
    theme,
    themeMode,
    locale,
    isRTL,
    setThemeDirect,
    changeLocale,
    resetAllData,
    showToast,
  } = useApp();

  const [isResetModalVisible, setIsResetModalVisible] = useState(false);
  const [isLanguageExpanded, setIsLanguageExpanded] = useState(false);

  const handleThemeChange = (newMode) => {
    setThemeDirect(newMode);
  };

  const handleLanguageChange = (langCode) => {
    changeLocale(langCode);
    setIsLanguageExpanded(false);
  };

  const handleResetData = async () => {
    await resetAllData();
    showToast(t('allDataReset'));
    setIsResetModalVisible(false);
  };

  // Settings section component
  const SettingsSection = ({ title, children }) => (
    <View style={styles.section}>
      <Text
        style={[
          styles.sectionTitle,
          {
            color: theme.colors.textSecondary,
            textAlign: isRTL ? 'right' : 'left',
          },
        ]}
      >
        {title}
      </Text>
      <View
        style={[
          styles.sectionContent,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        {children}
      </View>
    </View>
  );

  // Settings row component
  const SettingsRow = ({
    icon,
    label,
    value,
    onPress,
    showArrow,
    children,
    isLast,
  }) => (
    <TouchableOpacity
      style={[
        styles.settingsRow,
        !isLast && {
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        },
        { flexDirection: isRTL ? 'row-reverse' : 'row' },
      ]}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View
        style={[
          styles.rowLeft,
          { flexDirection: isRTL ? 'row-reverse' : 'row' },
        ]}
      >
        <Ionicons
          name={icon}
          size={22}
          color={theme.colors.primary}
          style={isRTL ? styles.iconRight : styles.iconLeft}
        />
        <Text style={[styles.rowLabel, { color: theme.colors.text }]}>
          {label}
        </Text>
      </View>
      <View
        style={[
          styles.rowRight,
          { flexDirection: isRTL ? 'row-reverse' : 'row' },
        ]}
      >
        {children}
        {value && (
          <Text style={[styles.rowValue, { color: theme.colors.textSecondary }]}>
            {value}
          </Text>
        )}
        {showArrow && (
          <Ionicons
            name={isRTL ? 'chevron-back' : 'chevron-forward'}
            size={20}
            color={theme.colors.textSecondary}
          />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['left', 'right']}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Theme Section */}
        <SettingsSection title={t('theme')}>
          <View
            style={[
              styles.themeContainer,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.themeOption,
                {
                  backgroundColor:
                    themeMode === 'light'
                      ? theme.colors.primary
                      : theme.colors.inputBackground,
                  borderColor:
                    themeMode === 'light'
                      ? theme.colors.primary
                      : theme.colors.border,
                },
              ]}
              onPress={() => handleThemeChange('light')}
              accessibilityLabel={t('light')}
              accessibilityRole="button"
            >
              <Ionicons
                name="sunny"
                size={24}
                color={themeMode === 'light' ? '#FFFFFF' : theme.colors.text}
              />
              <Text
                style={[
                  styles.themeLabel,
                  {
                    color:
                      themeMode === 'light' ? '#FFFFFF' : theme.colors.text,
                  },
                ]}
              >
                {t('light')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.themeOption,
                {
                  backgroundColor:
                    themeMode === 'dark'
                      ? theme.colors.primary
                      : theme.colors.inputBackground,
                  borderColor:
                    themeMode === 'dark'
                      ? theme.colors.primary
                      : theme.colors.border,
                },
              ]}
              onPress={() => handleThemeChange('dark')}
              accessibilityLabel={t('dark')}
              accessibilityRole="button"
            >
              <Ionicons
                name="moon"
                size={24}
                color={themeMode === 'dark' ? '#FFFFFF' : theme.colors.text}
              />
              <Text
                style={[
                  styles.themeLabel,
                  {
                    color: themeMode === 'dark' ? '#FFFFFF' : theme.colors.text,
                  },
                ]}
              >
                {t('dark')}
              </Text>
            </TouchableOpacity>
          </View>
        </SettingsSection>

        {/* Language Section */}
        <SettingsSection title={t('language')}>
          <SettingsRow
            icon="language"
            label={t('language')}
            value={languageNames[locale]}
            onPress={() => setIsLanguageExpanded(!isLanguageExpanded)}
            showArrow
            isLast={!isLanguageExpanded}
          />
          {isLanguageExpanded && (
            <View style={styles.languageList}>
              {SUPPORTED_LANGUAGES.map((lang, index) => (
                <TouchableOpacity
                  key={lang.code}
                  style={[
                    styles.languageOption,
                    {
                      backgroundColor:
                        locale === lang.code
                          ? theme.colors.primary + '20'
                          : 'transparent',
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                    index !== SUPPORTED_LANGUAGES.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: theme.colors.border,
                    },
                  ]}
                  onPress={() => handleLanguageChange(lang.code)}
                >
                  <Text
                    style={[
                      styles.languageName,
                      {
                        color:
                          locale === lang.code
                            ? theme.colors.primary
                            : theme.colors.text,
                        fontWeight: locale === lang.code ? '600' : '400',
                      },
                    ]}
                  >
                    {lang.name}
                  </Text>
                  {locale === lang.code && (
                    <Ionicons
                      name="checkmark"
                      size={20}
                      color={theme.colors.primary}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </SettingsSection>

        {/* Data Section */}
        <SettingsSection title={t('resetData')}>
          <TouchableOpacity
            style={[
              styles.resetButton,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
            ]}
            onPress={() => setIsResetModalVisible(true)}
            accessibilityLabel={t('resetAllData')}
            accessibilityRole="button"
          >
            <Ionicons
              name="trash-outline"
              size={22}
              color={theme.colors.danger}
              style={isRTL ? styles.iconRight : styles.iconLeft}
            />
            <Text style={[styles.resetText, { color: theme.colors.danger }]}>
              {t('resetAllData')}
            </Text>
          </TouchableOpacity>
        </SettingsSection>

        {/* About Section */}
        <SettingsSection title={t('about')}>
          <SettingsRow
            icon="information-circle"
            label={t('appName')}
            value={t('appVersion')}
            isLast
          />
        </SettingsSection>
      </ScrollView>

      {/* Reset Confirmation Modal */}
      <ModalConfirm
        visible={isResetModalVisible}
        title={t('resetConfirmTitle')}
        message={t('resetConfirmMessage')}
        confirmLabel={t('reset')}
        cancelLabel={t('cancel')}
        onConfirm={handleResetData}
        onCancel={() => setIsResetModalVisible(false)}
        isDanger={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  sectionContent: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  settingsRow: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLeft: {
    alignItems: 'center',
  },
  rowRight: {
    alignItems: 'center',
    gap: 8,
  },
  iconLeft: {
    marginRight: 12,
  },
  iconRight: {
    marginLeft: 12,
  },
  rowLabel: {
    fontSize: 16,
  },
  rowValue: {
    fontSize: 14,
  },
  themeContainer: {
    padding: 16,
    gap: 12,
  },
  themeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    gap: 8,
  },
  themeLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  languageList: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  languageOption: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  languageName: {
    fontSize: 16,
  },
  resetButton: {
    padding: 16,
    alignItems: 'center',
  },
  resetText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
