/**
 * All Todos Screen - Shows all todos with search and filter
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
import SearchBar from '../src/components/SearchBar';

// Filter options
const FILTERS = {
  ALL: 'all',
  COMPLETED: 'completed',
  INCOMPLETE: 'incomplete',
};

// Sort options
const SORTS = {
  NEWEST: 'newest',
  OLDEST: 'oldest',
};

export default function AllTodosScreen() {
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

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState(FILTERS.ALL);
  const [sort, setSort] = useState(SORTS.NEWEST);
  const [showFilters, setShowFilters] = useState(false);

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Refresh on focus
  useFocusEffect(
    useCallback(() => {
      refreshTodos();
    }, [refreshTodos])
  );

  // Filter and sort todos
  const filteredTodos = useMemo(() => {
    let result = [...todos];

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (todo) =>
          todo.title.toLowerCase().includes(query) ||
          (todo.description && todo.description.toLowerCase().includes(query))
      );
    }

    // Apply filter
    if (filter === FILTERS.COMPLETED) {
      result = result.filter((todo) => todo.completed);
    } else if (filter === FILTERS.INCOMPLETE) {
      result = result.filter((todo) => !todo.completed);
    }

    // Apply sort
    result.sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return sort === SORTS.NEWEST ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [todos, searchQuery, filter, sort]);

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

  // Filter button component
  const FilterButton = ({ label, isActive, onPress }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        {
          backgroundColor: isActive
            ? theme.colors.primary
            : theme.colors.inputBackground,
          borderColor: isActive ? theme.colors.primary : theme.colors.border,
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.filterButtonText,
          { color: isActive ? '#FFFFFF' : theme.colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['left', 'right']}
    >
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={t('searchPlaceholder')}
        />

        {/* Filter Toggle Button */}
        <TouchableOpacity
          style={[
            styles.filterToggle,
            {
              backgroundColor: showFilters
                ? theme.colors.primary
                : theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Ionicons
            name="options"
            size={20}
            color={showFilters ? '#FFFFFF' : theme.colors.text}
          />
          <Text
            style={[
              styles.filterToggleText,
              { color: showFilters ? '#FFFFFF' : theme.colors.text },
            ]}
          >
            {t('filter')}
          </Text>
        </TouchableOpacity>

        {/* Filter Options */}
        {showFilters && (
          <View style={styles.filtersContainer}>
            {/* Sort Options */}
            <View style={styles.filterGroup}>
              <Text
                style={[
                  styles.filterLabel,
                  {
                    color: theme.colors.textSecondary,
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              >
                {t('sortBy')}
              </Text>
              <View
                style={[
                  styles.filterRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <FilterButton
                  label={t('newestFirst')}
                  isActive={sort === SORTS.NEWEST}
                  onPress={() => setSort(SORTS.NEWEST)}
                />
                <FilterButton
                  label={t('oldestFirst')}
                  isActive={sort === SORTS.OLDEST}
                  onPress={() => setSort(SORTS.OLDEST)}
                />
              </View>
            </View>

            {/* Status Filter */}
            <View style={styles.filterGroup}>
              <Text
                style={[
                  styles.filterLabel,
                  {
                    color: theme.colors.textSecondary,
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              >
                {t('status')}
              </Text>
              <View
                style={[
                  styles.filterRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <FilterButton
                  label={t('all')}
                  isActive={filter === FILTERS.ALL}
                  onPress={() => setFilter(FILTERS.ALL)}
                />
                <FilterButton
                  label={t('completedOnly')}
                  isActive={filter === FILTERS.COMPLETED}
                  onPress={() => setFilter(FILTERS.COMPLETED)}
                />
                <FilterButton
                  label={t('incompleteOnly')}
                  isActive={filter === FILTERS.INCOMPLETE}
                  onPress={() => setFilter(FILTERS.INCOMPLETE)}
                />
              </View>
            </View>
          </View>
        )}
      </View>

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
        {/* Results count */}
        <Text
          style={[
            styles.resultsCount,
            {
              color: theme.colors.textSecondary,
              textAlign: isRTL ? 'right' : 'left',
            },
          ]}
        >
          {filteredTodos.length} {filteredTodos.length === 1 ? 'todo' : 'todos'}
        </Text>

        {/* Todos List */}
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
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
              name="search"
              size={64}
              color={theme.colors.textSecondary}
            />
            <Text
              style={[
                styles.emptyText,
                { color: theme.colors.textSecondary },
              ]}
            >
              {t('noResults')}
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
  searchContainer: {
    padding: 16,
    paddingBottom: 0,
  },
  filterToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    marginBottom: 12,
  },
  filterToggleText: {
    fontSize: 14,
    fontWeight: '500',
  },
  filtersContainer: {
    marginBottom: 8,
  },
  filterGroup: {
    marginBottom: 12,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  filterRow: {
    flexWrap: 'wrap',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 100,
  },
  resultsCount: {
    fontSize: 12,
    marginBottom: 12,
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
