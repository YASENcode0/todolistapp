/**
 * SearchBar Component - Search input with debounce
 * Props:
 * - value: string
 * - onChangeText: function
 * - placeholder: string
 */

import React, { useState, useEffect, useCallback } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const SearchBar = ({ value, onChangeText, placeholder }) => {
  const { theme, isRTL } = useApp();
  const [localValue, setLocalValue] = useState(value);

  // Debounce search input (200ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      onChangeText(localValue);
    }, 200);

    return () => clearTimeout(timer);
  }, [localValue, onChangeText]);

  // Sync with external value changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const clearSearch = () => {
    setLocalValue('');
    onChangeText('');
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.inputBackground,
          borderColor: theme.colors.border,
          flexDirection: isRTL ? 'row-reverse' : 'row',
        },
      ]}
    >
      <Ionicons
        name="search"
        size={20}
        color={theme.colors.textSecondary}
        style={styles.icon}
      />
      <TextInput
        style={[
          styles.input,
          {
            color: theme.colors.text,
            textAlign: isRTL ? 'right' : 'left',
          },
        ]}
        value={localValue}
        onChangeText={setLocalValue}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        returnKeyType="search"
        accessibilityLabel={placeholder}
      />
      {localValue ? (
        <TouchableOpacity
          onPress={clearSearch}
          style={styles.clearButton}
          accessibilityLabel="Clear search"
          accessibilityRole="button"
        >
          <Ionicons
            name="close-circle"
            size={20}
            color={theme.colors.textSecondary}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  clearButton: {
    padding: 4,
  },
});

export default SearchBar;
