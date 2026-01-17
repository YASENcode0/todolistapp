/**
 * TodoForm Component - Reusable form for creating and editing todos
 * Props:
 * - visible: boolean
 * - onClose: function
 * - onSave: function(todoData)
 * - initialData: object (optional, for editing)
 * - isEditing: boolean
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { t } from '../i18n';

const TodoForm = ({ visible, onClose, onSave, initialData, isEditing }) => {
  const { theme, isRTL } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setTitle(initialData.title || '');
        setDescription(initialData.description || '');
      } else {
        setTitle('');
        setDescription('');
      }
      setError('');
    }
  }, [visible, initialData]);

  const handleSave = () => {
    if (!title.trim()) {
      setError(t('titleRequired'));
      return;
    }
    onSave({
      title: title.trim(),
      description: description.trim(),
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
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
              <Text
                style={[
                  styles.title,
                  {
                    color: theme.colors.text,
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              >
                {isEditing ? t('editTodo') : t('createTodo')}
              </Text>

              <View style={styles.inputGroup}>
                <Text
                  style={[
                    styles.label,
                    {
                      color: theme.colors.text,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {t('title')} *
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.inputBackground,
                      color: theme.colors.text,
                      borderColor: error ? theme.colors.danger : theme.colors.border,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                  value={title}
                  onChangeText={(text) => {
                    setTitle(text);
                    if (error) setError('');
                  }}
                  placeholder={t('titlePlaceholder')}
                  placeholderTextColor={theme.colors.textSecondary}
                  maxLength={100}
                  accessibilityLabel={t('title')}
                />
                {error ? (
                  <Text
                    style={[
                      styles.errorText,
                      {
                        color: theme.colors.danger,
                        textAlign: isRTL ? 'right' : 'left',
                      },
                    ]}
                  >
                    {error}
                  </Text>
                ) : null}
              </View>

              <View style={styles.inputGroup}>
                <Text
                  style={[
                    styles.label,
                    {
                      color: theme.colors.text,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {t('description')}
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    styles.textArea,
                    {
                      backgroundColor: theme.colors.inputBackground,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                  value={description}
                  onChangeText={setDescription}
                  placeholder={t('descriptionPlaceholder')}
                  placeholderTextColor={theme.colors.textSecondary}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  maxLength={500}
                  accessibilityLabel={t('description')}
                />
              </View>

              <View
                style={[
                  styles.buttonContainer,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.cancelButton,
                    { borderColor: theme.colors.border },
                  ]}
                  onPress={onClose}
                  accessibilityLabel={t('cancel')}
                  accessibilityRole="button"
                >
                  <Text style={[styles.buttonText, { color: theme.colors.text }]}>
                    {t('cancel')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.saveButton,
                    { backgroundColor: theme.colors.primary },
                  ]}
                  onPress={handleSave}
                  accessibilityLabel={t('save')}
                  accessibilityRole="button"
                >
                  <Text style={[styles.buttonText, { color: '#FFFFFF' }]}>
                    {t('save')}
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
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
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
  },
  buttonContainer: {
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  cancelButton: {
    borderWidth: 1,
  },
  saveButton: {},
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default TodoForm;
