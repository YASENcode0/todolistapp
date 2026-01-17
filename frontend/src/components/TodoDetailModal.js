/**
 * TodoDetailModal Component - Shows full todo details
 * Props:
 * - visible: boolean
 * - todo: object
 * - onClose: function
 * - onToggleComplete: function
 * - onEdit: function
 */

import React from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { t } from '../i18n';

const TodoDetailModal = ({
  visible,
  todo,
  onClose,
  onToggleComplete,
  onEdit,
}) => {
  const { theme, isRTL } = useApp();

  if (!todo) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={[
            styles.modalContainer,
            { backgroundColor: theme.colors.surface },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View
              style={[
                styles.header,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <Text
                style={[
                  styles.modalTitle,
                  {
                    color: theme.colors.text,
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              >
                {t('todoDetails')}
              </Text>
              <TouchableOpacity
                onPress={onClose}
                accessibilityLabel={t('close')}
                accessibilityRole="button"
              >
                <Ionicons name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>

            {/* Status Badge */}
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: todo.completed
                    ? theme.colors.completed
                    : theme.colors.background,
                  alignSelf: isRTL ? 'flex-end' : 'flex-start',
                },
              ]}
            >
              <Ionicons
                name={todo.completed ? 'checkmark-circle' : 'ellipse-outline'}
                size={16}
                color={
                  todo.completed
                    ? theme.colors.completedText
                    : theme.colors.textSecondary
                }
              />
              <Text
                style={[
                  styles.statusText,
                  {
                    color: todo.completed
                      ? theme.colors.completedText
                      : theme.colors.textSecondary,
                  },
                ]}
              >
                {todo.completed ? t('completed') : t('incomplete')}
              </Text>
            </View>

            {/* Title */}
            <View style={styles.section}>
              <Text
                style={[
                  styles.label,
                  {
                    color: theme.colors.textSecondary,
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              >
                {t('title')}
              </Text>
              <Text
                style={[
                  styles.todoTitle,
                  {
                    color: theme.colors.text,
                    textAlign: isRTL ? 'right' : 'left',
                    textDecorationLine: todo.completed ? 'line-through' : 'none',
                  },
                ]}
              >
                {todo.title}
              </Text>
            </View>

            {/* Description */}
            {todo.description ? (
              <View style={styles.section}>
                <Text
                  style={[
                    styles.label,
                    {
                      color: theme.colors.textSecondary,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {t('description')}
                </Text>
                <Text
                  style={[
                    styles.description,
                    {
                      color: theme.colors.text,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {todo.description}
                </Text>
              </View>
            ) : null}

            {/* Created Date */}
            <View style={styles.section}>
              <Text
                style={[
                  styles.label,
                  {
                    color: theme.colors.textSecondary,
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              >
                {t('createdAt')}
              </Text>
              <Text
                style={[
                  styles.date,
                  {
                    color: theme.colors.text,
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              >
                {formatDate(todo.createdAt)}
              </Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[
                  styles.button,
                  {
                    backgroundColor: todo.completed
                      ? theme.colors.warning
                      : theme.colors.success,
                  },
                ]}
                onPress={() => {
                  onToggleComplete();
                  onClose();
                }}
                accessibilityLabel={
                  todo.completed ? t('markIncomplete') : t('markCompleted')
                }
                accessibilityRole="button"
              >
                <Ionicons
                  name={
                    todo.completed ? 'close-circle-outline' : 'checkmark-circle'
                  }
                  size={20}
                  color="#FFFFFF"
                />
                <Text style={styles.buttonText}>
                  {todo.completed ? t('markIncomplete') : t('markCompleted')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: theme.colors.primary },
                ]}
                onPress={() => {
                  onEdit();
                  onClose();
                }}
                accessibilityLabel={t('edit')}
                accessibilityRole="button"
              >
                <Ionicons name="pencil" size={20} color="#FFFFFF" />
                <Text style={styles.buttonText}>{t('edit')}</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
    borderRadius: 12,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    marginBottom: 20,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  todoTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  date: {
    fontSize: 14,
  },
  buttonContainer: {
    marginTop: 8,
    gap: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
    gap: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default TodoDetailModal;
