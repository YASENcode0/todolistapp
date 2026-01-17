/**
 * TodoCard Component - Displays a single todo item
 * Props:
 * - todo: object
 * - onView: function
 * - onEdit: function
 * - onDelete: function
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { t } from '../i18n';

const TodoCard = ({ todo, onView, onEdit, onDelete }) => {
  const { theme, isRTL } = useApp();

  // Format date to human readable
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Truncate description to one line
  const truncateText = (text, maxLength = 50) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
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
        {/* Completion indicator */}
        <View
          style={[
            styles.statusIndicator,
            {
              backgroundColor: todo.completed
                ? theme.colors.success
                : theme.colors.border,
            },
          ]}
        />

        {/* Main content */}
        <View style={styles.mainContent}>
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.text,
                textAlign: isRTL ? 'right' : 'left',
                textDecorationLine: todo.completed ? 'line-through' : 'none',
              },
            ]}
            numberOfLines={1}
          >
            {todo.title}
          </Text>
          {todo.description ? (
            <Text
              style={[
                styles.description,
                {
                  color: theme.colors.textSecondary,
                  textAlign: isRTL ? 'right' : 'left',
                },
              ]}
              numberOfLines={1}
            >
              {truncateText(todo.description)}
            </Text>
          ) : null}
          <View
            style={[
              styles.metaContainer,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <Text
              style={[
                styles.date,
                { color: theme.colors.textSecondary },
              ]}
            >
              {formatDate(todo.createdAt)}
            </Text>
            {todo.completed && (
              <View
                style={[
                  styles.completedBadge,
                  { backgroundColor: theme.colors.completed },
                ]}
              >
                <Ionicons
                  name="checkmark"
                  size={12}
                  color={theme.colors.completedText}
                />
                <Text
                  style={[
                    styles.completedText,
                    { color: theme.colors.completedText },
                  ]}
                >
                  {t('completed')}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Action buttons */}
      <View
        style={[
          styles.actions,
          { flexDirection: isRTL ? 'row-reverse' : 'row' },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.viewButton,
            { backgroundColor: theme.colors.primary },
          ]}
          onPress={onView}
          accessibilityLabel={t('view')}
          accessibilityRole="button"
        >
          <Text style={styles.viewButtonText}>{t('view')}</Text>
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
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  content: {
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  statusIndicator: {
    width: 4,
    height: '100%',
    minHeight: 50,
    borderRadius: 2,
    marginRight: 12,
    marginLeft: 0,
  },
  mainContent: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    marginBottom: 8,
  },
  metaContainer: {
    alignItems: 'center',
    gap: 8,
  },
  date: {
    fontSize: 12,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    gap: 4,
  },
  completedText: {
    fontSize: 11,
    fontWeight: '500',
  },
  actions: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 12,
    gap: 8,
  },
  viewButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  viewButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TodoCard;
