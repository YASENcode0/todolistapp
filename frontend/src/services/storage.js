/**
 * Storage Service - Handles all AsyncStorage operations for the ToDo app
 * Storage keys:
 * - @MyTodoApp:todos - Array of todo objects
 * - @MyTodoApp:theme - 'light' or 'dark'
 * - @MyTodoApp:locale - Language code (en, ar, fr, es, de)
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

// Storage keys
const STORAGE_KEYS = {
  TODOS: '@MyTodoApp:todos',
  THEME: '@MyTodoApp:theme',
  LOCALE: '@MyTodoApp:locale',
};

/**
 * Get all todos from storage
 * @returns {Promise<Array>} Array of todo objects
 */
export const getTodos = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.TODOS);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error getting todos:', error);
    return [];
  }
};

/**
 * Save todos array to storage
 * @param {Array} todos - Array of todo objects
 */
export const saveTodos = async (todos) => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEYS.TODOS, jsonValue);
  } catch (error) {
    console.error('Error saving todos:', error);
    throw error;
  }
};

/**
 * Add a new todo
 * @param {Object} todoData - { title, description, color, checklist }
 * @returns {Promise<Object>} The created todo
 */
export const addTodo = async (todoData) => {
  try {
    const todos = await getTodos();
    const newTodo = {
      id: uuidv4(),
      title: todoData.title,
      description: todoData.description || '',
      color: todoData.color || 'gray',
      checklist: todoData.checklist || [],
      createdAt: new Date().toISOString(),
      completed: false,
    };
    const updatedTodos = [newTodo, ...todos];
    await saveTodos(updatedTodos);
    return newTodo;
  } catch (error) {
    console.error('Error adding todo:', error);
    throw error;
  }
};

/**
 * Update an existing todo
 * @param {string} id - Todo ID
 * @param {Object} updatedFields - Fields to update
 */
export const updateTodo = async (id, updatedFields) => {
  try {
    const todos = await getTodos();
    const index = todos.findIndex((todo) => todo.id === id);
    if (index !== -1) {
      todos[index] = { ...todos[index], ...updatedFields };
      await saveTodos(todos);
      return todos[index];
    }
    throw new Error('Todo not found');
  } catch (error) {
    console.error('Error updating todo:', error);
    throw error;
  }
};

/**
 * Delete a todo by ID
 * @param {string} id - Todo ID
 */
export const deleteTodo = async (id) => {
  try {
    const todos = await getTodos();
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    await saveTodos(filteredTodos);
  } catch (error) {
    console.error('Error deleting todo:', error);
    throw error;
  }
};

/**
 * Clear all todos only (keep theme and language settings)
 */
export const clearTodosOnly = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.TODOS);
  } catch (error) {
    console.error('Error clearing todos:', error);
    throw error;
  }
};

/**
 * Clear all app data
 */
export const clearAll = async () => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.TODOS,
      STORAGE_KEYS.THEME,
      STORAGE_KEYS.LOCALE,
    ]);
  } catch (error) {
    console.error('Error clearing all data:', error);
    throw error;
  }
};

/**
 * Get theme preference
 * @returns {Promise<string>} 'light' or 'dark'
 */
export const getTheme = async () => {
  try {
    const theme = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
    return theme || 'light';
  } catch (error) {
    console.error('Error getting theme:', error);
    return 'light';
  }
};

/**
 * Set theme preference
 * @param {string} theme - 'light' or 'dark'
 */
export const setTheme = async (theme) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error('Error setting theme:', error);
    throw error;
  }
};

/**
 * Get locale preference
 * @returns {Promise<string>} Language code
 */
export const getLocale = async () => {
  try {
    const locale = await AsyncStorage.getItem(STORAGE_KEYS.LOCALE);
    return locale || 'en';
  } catch (error) {
    console.error('Error getting locale:', error);
    return 'en';
  }
};

/**
 * Set locale preference
 * @param {string} locale - Language code (en, ar, fr, es, de)
 */
export const setLocale = async (locale) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.LOCALE, locale);
  } catch (error) {
    console.error('Error setting locale:', error);
    throw error;
  }
};

export { STORAGE_KEYS };
