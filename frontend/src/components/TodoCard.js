/**
 * TodoCard Component - Displays a single todo item
 * Shows: Title, Date & Time, completion toggle button
 * Actions: Toggle Complete, View, Edit, Delete
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { t } from '../i18n';

// Color mapping for todo cards
const TODO_COLORS = {
  gray: '#9E9E9E',
  orange: '#FF9800',
  red: '#F44336',
  green: '#4CAF50',
};

const TodoCard = ({ todo, onView, onEdit, onDelete, onToggleComplete }) => {
  const { theme, isRTL } = useApp();

  // Format date and time to human readable
  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const dateStr = date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    const timeStr = date.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    });
    return `${dateStr} • ${timeStr}`;
  };

  const todoColor = TODO_COLORS[todo.color] || TODO_COLORS.gray;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderLeftColor: todoColor,
          borderLeftWidth: 4,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${todo.title}, ${todo.completed ? t('completed') : t('incomplete')}`}
    >
      <View
        style={[
          styles.content,
          { flexDirection: isRTL ? 'row-reverse' : 'row' },
        ]}
      >
        {/* Toggle Complete Button */}
        <TouchableOpacity
          style={styles.checkButton}
          onPress={onToggleComplete}
          accessibilityLabel={todo.completed ? t('markIncomplete') : t('markCompleted')}
          accessibilityRole="button"
        >
          <Ionicons
            name={todo.completed ? 'checkmark-circle' : 'ellipse-outline'}
            size={28}
            color={todo.completed ? theme.colors.success : theme.colors.textSecondary}
          />
        </TouchableOpacity>

        {/* Main content */}
        <View style={styles.mainContent}>
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.text,
                textAlign: isRTL ? 'right' : 'left',
                textDecorationLine: todo.completed ? 'line-through' : 'none',
                opacity: todo.completed ? 0.6 : 1,
              },
            ]}
            numberOfLines={2}
          >
            {todo.title}
          </Text>
          <Text
            style={[
              styles.dateTime,
              {
                color: theme.colors.textSecondary,
                textAlign: isRTL ? 'right' : 'left',
              },
            ]}
          >
            {formatDateTime(todo.createdAt)}
          </Text>
        </View>

        {/* Action buttons */}
        <View
          style={[
            styles.actions,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}
        >
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onView}
            accessibilityLabel={t('view')}
            accessibilityRole="button"
          >
            <Ionicons name="eye-outline" size={22} color={theme.colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onEdit}
            accessibilityLabel={t('edit')}
            accessibilityRole="button"
          >
            <Ionicons name="pencil" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onDelete}
            accessibilityLabel={t('delete')}
            accessibilityRole="button"
          >
            <Ionicons name="trash-outline" size={20} color={theme.colors.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  content: {
    alignItems: 'center',
  },
  checkButton: {
    padding: 4,
    marginRight: 8,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  dateTime: {
    fontSize: 12,
  },
  actions: {
    alignItems: 'center',
    gap: 4,
  },
  iconButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TodoCard;
