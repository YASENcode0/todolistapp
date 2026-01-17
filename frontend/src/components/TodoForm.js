/**
 * TodoForm Component - Reusable form for creating and editing todos
 * Features: Title, Description, Color selection, Checklist items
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
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { t } from '../i18n';

// Available colors for todos
const COLORS = [
  { id: 'gray', value: '#9E9E9E' },
  { id: 'orange', value: '#FF9800' },
  { id: 'red', value: '#F44336' },
  { id: 'green', value: '#4CAF50' },
];

const TodoForm = ({ visible, onClose, onSave, initialData, isEditing }) => {
  const { theme, isRTL } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState('gray');
  const [checklist, setChecklist] = useState([]);
  const [newChecklistItem, setNewChecklistItem] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setTitle(initialData.title || '');
        setDescription(initialData.description || '');
        setSelectedColor(initialData.color || 'gray');
        setChecklist(initialData.checklist || []);
      } else {
        setTitle('');
        setDescription('');
        setSelectedColor('gray');
        setChecklist([]);
      }
      setNewChecklistItem('');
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
      color: selectedColor,
      checklist: checklist,
    });
    onClose();
  };

  // Add new checklist item
  const addChecklistItem = () => {
    if (newChecklistItem.trim()) {
      setChecklist([
        ...checklist,
        { id: Date.now().toString(), text: newChecklistItem.trim(), completed: false },
      ]);
      setNewChecklistItem('');
    }
  };

  // Toggle checklist item completion
  const toggleChecklistItem = (itemId) => {
    setChecklist(
      checklist.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Remove checklist item
  const removeChecklistItem = (itemId) => {
    setChecklist(checklist.filter((item) => item.id !== itemId));
  };

  // Get color name translation
  const getColorName = (colorId) => {
    const names = {
      gray: t('colorGray'),
      orange: t('colorOrange'),
      red: t('colorRed'),
      green: t('colorGreen'),
    };
    return names[colorId] || colorId;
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

              {/* Title Input */}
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

              {/* Color Selection */}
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
                  {t('selectColor')}
                </Text>
                <View
                  style={[
                    styles.colorContainer,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  {COLORS.map((color) => (
                    <TouchableOpacity
                      key={color.id}
                      style={[
                        styles.colorOption,
                        {
                          backgroundColor: color.value,
                          borderWidth: selectedColor === color.id ? 3 : 0,
                          borderColor: theme.colors.text,
                        },
                      ]}
                      onPress={() => setSelectedColor(color.id)}
                      accessibilityLabel={getColorName(color.id)}
                    >
                      {selectedColor === color.id && (
                        <Ionicons name="checkmark" size={20} color="#FFFFFF" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Description Input */}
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
                  numberOfLines={3}
                  textAlignVertical="top"
                  maxLength={500}
                  accessibilityLabel={t('description')}
                />
              </View>

              {/* Checklist Section */}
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
                  {t('checklist')}
                </Text>

                {/* Existing checklist items */}
                {checklist.map((item) => (
                  <View
                    key={item.id}
                    style={[
                      styles.checklistItem,
                      {
                        backgroundColor: theme.colors.inputBackground,
                        flexDirection: isRTL ? 'row-reverse' : 'row',
                      },
                    ]}
                  >
                    <TouchableOpacity
                      onPress={() => toggleChecklistItem(item.id)}
                      style={styles.checklistCheckbox}
                    >
                      <Ionicons
                        name={item.completed ? 'checkbox' : 'square-outline'}
                        size={22}
                        color={
                          item.completed
                            ? theme.colors.success
                            : theme.colors.textSecondary
                        }
                      />
                    </TouchableOpacity>
                    <Text
                      style={[
                        styles.checklistText,
                        {
                          color: theme.colors.text,
                          textDecorationLine: item.completed
                            ? 'line-through'
                            : 'none',
                          opacity: item.completed ? 0.6 : 1,
                          flex: 1,
                          textAlign: isRTL ? 'right' : 'left',
                        },
                      ]}
                    >
                      {item.text}
                    </Text>
                    <TouchableOpacity
                      onPress={() => removeChecklistItem(item.id)}
                      style={styles.checklistRemove}
                    >
                      <Ionicons
                        name="close-circle"
                        size={20}
                        color={theme.colors.danger}
                      />
                    </TouchableOpacity>
                  </View>
                ))}

                {/* Add new checklist item */}
                <View
                  style={[
                    styles.addChecklistContainer,
                    {
                      backgroundColor: theme.colors.inputBackground,
                      borderColor: theme.colors.border,
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  <TextInput
                    style={[
                      styles.checklistInput,
                      {
                        color: theme.colors.text,
                        textAlign: isRTL ? 'right' : 'left',
                      },
                    ]}
                    value={newChecklistItem}
                    onChangeText={setNewChecklistItem}
                    placeholder={t('checklistPlaceholder')}
                    placeholderTextColor={theme.colors.textSecondary}
                    onSubmitEditing={addChecklistItem}
                    returnKeyType="done"
                  />
                  <TouchableOpacity
                    style={[
                      styles.addButton,
                      { backgroundColor: theme.colors.primary },
                    ]}
                    onPress={addChecklistItem}
                  >
                    <Ionicons name="add" size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Action Buttons */}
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
    maxHeight: '90%',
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
    minHeight: 80,
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
  },
  colorContainer: {
    gap: 12,
  },
  colorOption: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checklistItem: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  checklistCheckbox: {
    marginRight: 8,
  },
  checklistText: {
    fontSize: 14,
  },
  checklistRemove: {
    marginLeft: 8,
  },
  addChecklistContainer: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  checklistInput: {
    flex: 1,
    padding: 12,
    fontSize: 14,
  },
  addButton: {
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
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
