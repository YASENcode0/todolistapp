/**
 * i18n Configuration
 * Handles internationalization and RTL support
 */

import { I18n } from 'i18n-js';
import { translations, rtlLanguages } from './translations';

const i18n = new I18n(translations);

// Set default locale
i18n.defaultLocale = 'en';
i18n.locale = 'en';
i18n.enableFallback = true;

/**
 * Check if the current locale is RTL
 * @param {string} locale - Language code
 * @returns {boolean}
 */
export const isRTL = (locale) => {
  return rtlLanguages.includes(locale);
};

/**
 * Get translation function
 * @param {string} key - Translation key
 * @param {Object} options - Options for interpolation
 * @returns {string}
 */
export const t = (key, options = {}) => {
  return i18n.t(key, options);
};

/**
 * Set the current locale
 * @param {string} locale - Language code
 */
export const setI18nLocale = (locale) => {
  i18n.locale = locale;
};

/**
 * Get current locale
 * @returns {string}
 */
export const getCurrentLocale = () => {
  return i18n.locale;
};

export default i18n;
