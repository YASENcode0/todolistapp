/**
 * Home Screen - Shows latest 5 todos
 */

import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useApp } from '../src/context/AppContext';
import { t } from '../src/i18n';
import TodoCard from '../src/components/TodoCard';
import TodoForm from '../src/components/TodoForm';
import ModalConfirm from '../src/components/ModalConfirm';
import TodoDetailModal from '../src/components/TodoDetailModal';

export default function HomeScreen() {
  const {
    todos,
    theme,
    isRTL,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodoComplete,
    refreshTodos,
    showToast,
  } = useApp();

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Get latest 5 todos (sorted by creation date, newest first)
  const latestTodos = useMemo(() => {
    return [...todos]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [todos]);

  // Refresh on focus
  useFocusEffect(
    useCallback(() => {
      refreshTodos();
    }, [refreshTodos])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshTodos();
    setRefreshing(false);
  };

  // Handle add todo
  const handleAddTodo = async (todoData) => {
    await addTodo(todoData);
    showToast(t('todoAdded'));
  };

  // Handle view todo
  const handleViewTodo = (todo) => {
    setSelectedTodo(todo);
    setIsDetailModalVisible(true);
  };

  // Handle edit todo
  const handleEditTodo = (todo) => {
    setSelectedTodo(todo);
    setIsEditModalVisible(true);
  };

  // Handle save edited todo
  const handleSaveEdit = async (todoData) => {
    if (selectedTodo) {
      await updateTodo(selectedTodo.id, todoData);
      showToast(t('todoUpdated'));
    }
  };

  // Handle delete todo prompt
  const handleDeletePrompt = (todo) => {
    setSelectedTodo(todo);
    setIsDeleteModalVisible(true);
  };

  // Handle confirm delete
  const handleConfirmDelete = async () => {
    if (selectedTodo) {
      await deleteTodo(selectedTodo.id);
      showToast(t('todoDeleted'));
      setIsDeleteModalVisible(false);
      setSelectedTodo(null);
    }
  };

  // Handle toggle complete
  const handleToggleComplete = async (todoId) => {
    await toggleTodoComplete(todoId || selectedTodo?.id);
    showToast(t('todoUpdated'));
  };

  // Handle toggle checklist item
  const handleToggleChecklistItem = async (itemId) => {
    if (selectedTodo) {
      const updatedChecklist = selectedTodo.checklist.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      );
      await updateTodo(selectedTodo.id, { checklist: updatedChecklist });
      setSelectedTodo({ ...selectedTodo, checklist: updatedChecklist });
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['left', 'right']}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
          />
        }
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}
        >
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.text,
                textAlign: isRTL ? 'right' : 'left',
              },
            ]}
          >
            {t('latestTodos')}
          </Text>
        </View>

        {/* Todos List */}
        {latestTodos.length > 0 ? (
          latestTodos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onView={() => handleViewTodo(todo)}
              onEdit={() => handleEditTodo(todo)}
              onDelete={() => handleDeletePrompt(todo)}
              onToggleComplete={() => handleToggleComplete(todo.id)}
            />
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="clipboard-outline"
              size={64}
              color={theme.colors.textSecondary}
            />
            <Text
              style={[
                styles.emptyText,
                { color: theme.colors.textSecondary },
              ]}
            >
              {t('noTodos')}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[
          styles.fab,
          { backgroundColor: theme.colors.primary },
          isRTL ? styles.fabLeft : styles.fabRight,
        ]}
        onPress={() => setIsAddModalVisible(true)}
        accessibilityLabel={t('addTodo')}
        accessibilityRole="button"
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Add Todo Modal */}
      <TodoForm
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
        onSave={handleAddTodo}
        isEditing={false}
      />

      {/* Edit Todo Modal */}
      <TodoForm
        visible={isEditModalVisible}
        onClose={() => {
          setIsEditModalVisible(false);
          setSelectedTodo(null);
        }}
        onSave={handleSaveEdit}
        initialData={selectedTodo}
        isEditing={true}
      />

      {/* Delete Confirmation Modal */}
      <ModalConfirm
        visible={isDeleteModalVisible}
        title={t('deleteTodo')}
        message={t('deleteConfirmMessage')}
        confirmLabel={t('delete')}
        cancelLabel={t('cancel')}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setIsDeleteModalVisible(false);
          setSelectedTodo(null);
        }}
        isDanger={true}
      />

      {/* Todo Detail Modal */}
      <TodoDetailModal
        visible={isDetailModalVisible}
        todo={selectedTodo}
        onClose={() => {
          setIsDetailModalVisible(false);
          setSelectedTodo(null);
        }}
        onToggleComplete={() => handleToggleComplete()}
        onEdit={() => {
          setIsDetailModalVisible(false);
          setIsEditModalVisible(true);
        }}
        onToggleChecklistItem={handleToggleChecklistItem}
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
    paddingBottom: 100,
  },
  header: {
    marginBottom: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 16,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  fabRight: {
    right: 20,
  },
  fabLeft: {
    left: 20,
  },
});
