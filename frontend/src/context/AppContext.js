/**
 * App Context - Global state management for theme, locale, and todos
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { I18nManager } from 'react-native';
import * as Updates from 'expo-updates';
import {
  getTodos,
  saveTodos,
  addTodo as addTodoStorage,
  updateTodo as updateTodoStorage,
  deleteTodo as deleteTodoStorage,
  clearTodosOnly,
  getTheme as getThemeStorage,
  setTheme as setThemeStorage,
  getLocale as getLocaleStorage,
  setLocale as setLocaleStorage,
} from '../services/storage';
import { getTheme } from '../theme/theme';
import { setI18nLocale, isRTL } from '../i18n';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [themeMode, setThemeMode] = useState('light');
  const [locale, setLocale] = useState('en');
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const theme = getTheme(themeMode);

  // Initialize app state from storage
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const [storedTodos, storedTheme, storedLocale] = await Promise.all([
          getTodos(),
          getThemeStorage(),
          getLocaleStorage(),
        ]);

        setTodos(storedTodos);
        setThemeMode(storedTheme);
        setLocale(storedLocale);
        setI18nLocale(storedLocale);

        // Handle RTL
        const shouldBeRTL = isRTL(storedLocale);
        if (I18nManager.isRTL !== shouldBeRTL) {
          I18nManager.allowRTL(shouldBeRTL);
          I18nManager.forceRTL(shouldBeRTL);
        }
      } catch (error) {
        console.error('Error initializing app:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Show toast message
  const showToast = useCallback((message, duration = 2000) => {
    setToast(message);
    setTimeout(() => setToast(null), duration);
  }, []);

  // Theme operations
  const toggleTheme = useCallback(async () => {
    const newTheme = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(newTheme);
    await setThemeStorage(newTheme);
  }, [themeMode]);

  const setThemeDirect = useCallback(async (mode) => {
    setThemeMode(mode);
    await setThemeStorage(mode);
  }, []);

  // Locale operations
  const changeLocale = useCallback(async (newLocale) => {
    const wasRTL = isRTL(locale);
    const willBeRTL = isRTL(newLocale);

    setLocale(newLocale);
    setI18nLocale(newLocale);
    await setLocaleStorage(newLocale);

    // Handle RTL change - requires app reload
    if (wasRTL !== willBeRTL) {
      I18nManager.allowRTL(willBeRTL);
      I18nManager.forceRTL(willBeRTL);
      // Reload app to apply RTL changes
      try {
        await Updates.reloadAsync();
      } catch (e) {
        // In development, Updates.reloadAsync() might not work
        console.log('Please restart the app to apply RTL changes');
      }
    }
  }, [locale]);

  // Todo operations
  const addTodo = useCallback(async (todoData) => {
    const newTodo = await addTodoStorage(todoData);
    setTodos((prev) => [newTodo, ...prev]);
    return newTodo;
  }, []);

  const updateTodo = useCallback(async (id, updatedFields) => {
    const updatedTodo = await updateTodoStorage(id, updatedFields);
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...updatedFields } : todo))
    );
    return updatedTodo;
  }, []);

  const deleteTodo = useCallback(async (id) => {
    await deleteTodoStorage(id);
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const toggleTodoComplete = useCallback(async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      await updateTodoStorage(id, { completed: !todo.completed });
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    }
  }, [todos]);

  const resetAllData = useCallback(async () => {
    await clearAll();
    setTodos([]);
    setThemeMode('light');
    setLocale('en');
    setI18nLocale('en');
  }, []);

  const refreshTodos = useCallback(async () => {
    const storedTodos = await getTodos();
    setTodos(storedTodos);
  }, []);

  const value = {
    // State
    todos,
    theme,
    themeMode,
    locale,
    isLoading,
    toast,
    isRTL: isRTL(locale),

    // Actions
    showToast,
    toggleTheme,
    setThemeDirect,
    changeLocale,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodoComplete,
    resetAllData,
    refreshTodos,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
