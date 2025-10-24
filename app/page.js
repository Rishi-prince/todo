'use client';

import React, { useState, useEffect } from 'react';
import { 
  SunIcon,
  MoonIcon,
  ChartBarIcon,
  Bars3Icon,
  ArchiveBoxIcon,
  DocumentArrowDownIcon,
  DocumentArrowUpIcon
} from '@heroicons/react/24/outline';

// Import components
import TodoItem from './components/TodoItem';
import TodoForm from './components/TodoForm';
import FilterBar from './components/FilterBar';
import StatsPanel from './components/StatsPanel';
import TimeTracker from './components/TimeTracker';
import DragDropProvider from './components/DragDropProvider';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import StorageDisclaimer from './components/StorageDisclaimer';

const TodoApp = () => {
  // State management
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [filter, setFilter] = useState('all'); // all, active, completed, overdue, high
  const [sortBy, setSortBy] = useState('created'); // created, priority, dueDate, alphabetically, category, timeSpent
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showCompleted, setShowCompleted] = useState(true);
  const [archivedTodos, setArchivedTodos] = useState([]);
  const [showArchived, setShowArchived] = useState(false);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [showStorageDisclaimer, setShowStorageDisclaimer] = useState(true);

  // Categories and priorities
  const categories = ['Work', 'Personal', 'Shopping', 'Health', 'Learning', 'Other'];
  const priorities = [
    { value: 'low', label: 'Low', color: 'text-green-500' },
    { value: 'medium', label: 'Medium', color: 'text-yellow-500' },
    { value: 'high', label: 'High', color: 'text-red-500' }
  ];

  // Todo templates
  const templates = [
    {
      name: 'Daily Standup',
      text: 'Prepare for daily standup meeting',
      priority: 'high',
      category: 'Work',
      estimatedTime: '15'
    },
    {
      name: 'Grocery Shopping',
      text: 'Buy groceries for the week',
      priority: 'medium',
      category: 'Shopping',
      estimatedTime: '60'
    },
    {
      name: 'Exercise',
      text: '30 minutes of exercise',
      priority: 'high',
      category: 'Health',
      estimatedTime: '30'
    }
  ];

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    const savedArchived = localStorage.getItem('archivedTodos');
    const savedTheme = localStorage.getItem('isDarkMode');
    const savedShowCompleted = localStorage.getItem('showCompleted');
    const savedDisclaimerDismissed = localStorage.getItem('storageDisclaimerDismissed');
    
    // Only load todos if they exist and are not empty
    if (savedTodos && savedTodos !== '[]') {
      try {
        const parsedTodos = JSON.parse(savedTodos);
        if (Array.isArray(parsedTodos) && parsedTodos.length > 0) {
          setTodos(parsedTodos);
        }
      } catch (error) {
        console.error('Error parsing saved todos:', error);
        // Clear invalid data
        localStorage.removeItem('todos');
      }
    }
    
    if (savedArchived) {
      try {
        const parsedArchived = JSON.parse(savedArchived);
        if (Array.isArray(parsedArchived)) {
          setArchivedTodos(parsedArchived);
        }
      } catch (error) {
        console.error('Error parsing saved archived todos:', error);
        localStorage.removeItem('archivedTodos');
      }
    }
    
    if (savedTheme) {
      setIsDarkMode(JSON.parse(savedTheme));
    }
    if (savedShowCompleted) {
      setShowCompleted(JSON.parse(savedShowCompleted));
    }
    if (savedDisclaimerDismissed) {
      setShowStorageDisclaimer(!JSON.parse(savedDisclaimerDismissed));
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Save archived todos to localStorage
  useEffect(() => {
    localStorage.setItem('archivedTodos', JSON.stringify(archivedTodos));
  }, [archivedTodos]);

  // Save theme to localStorage
  useEffect(() => {
    localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Save showCompleted preference
  useEffect(() => {
    localStorage.setItem('showCompleted', JSON.stringify(showCompleted));
  }, [showCompleted]);

  // Filter and sort todos
  useEffect(() => {
    let filtered = [...todos];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(todo => 
        todo.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (todo.category && todo.category.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (todo.notes && todo.notes.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply status filter
    if (filter === 'active') {
      filtered = filtered.filter(todo => !todo.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    } else if (filter === 'overdue') {
      filtered = filtered.filter(todo => 
        todo.dueDate && 
        new Date(todo.dueDate) < new Date() && 
        !todo.completed
      );
    } else if (filter === 'high') {
      filtered = filtered.filter(todo => todo.priority === 'high' && !todo.completed);
    }

    // Hide completed todos if showCompleted is false
    if (!showCompleted) {
      filtered = filtered.filter(todo => !todo.completed);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'alphabetically':
          return a.text.localeCompare(b.text);
        case 'category':
          return (a.category || 'General').localeCompare(b.category || 'General');
        case 'timeSpent':
          return (b.timeSpent || 0) - (a.timeSpent || 0);
        case 'created':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    setFilteredTodos(filtered);
  }, [todos, filter, sortBy, searchTerm, showCompleted]);

  // Todo management functions
  const addTodo = (todo) => {
    setTodos([todo, ...todos]);
  };

  const updateTodo = (id, updates) => {
    setTodos(todos.map(todo => 
      todo.id === id 
        ? { ...todo, ...updates, updatedAt: new Date().toISOString() }
        : todo
    ));
  };

  const toggleTodo = (id) => {
    updateTodo(id, { completed: !todos.find(t => t.id === id).completed });
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const archiveTodo = (id) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      setArchivedTodos([...archivedTodos, { ...todo, archivedAt: new Date().toISOString() }]);
      setTodos(todos.filter(t => t.id !== id));
    }
  };

  const restoreTodo = (id) => {
    const todo = archivedTodos.find(t => t.id === id);
    if (todo) {
      setTodos([{ ...todo, restoredAt: new Date().toISOString() }, ...todos]);
      setArchivedTodos(archivedTodos.filter(t => t.id !== id));
    }
  };

  const reorderTodos = (newOrder) => {
    setTodos(newOrder);
  };

  const updateTimeSpent = (id, timeSpent) => {
    updateTodo(id, { timeSpent });
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const toggleCompleted = () => {
    setShowCompleted(!showCompleted);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Export/Import functions
  const exportTodos = () => {
    const data = {
      todos,
      archivedTodos,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `todos-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importTodos = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = JSON.parse(e.target.result);
            if (data.todos) {
              setTodos(data.todos);
            }
            if (data.archivedTodos) {
              setArchivedTodos(data.archivedTodos);
            }
          } catch (error) {
            alert('Invalid file format');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  // Get statistics
  const getStats = () => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { total, completed, active, completionRate };
  };

  const stats = getStats();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900'
    }`}>
      {/* Header */}
      <header className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border-b`}>
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Bars3Icon className="w-6 h-6" />
              </button>
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  TodoMaster Pro
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Data stored locally in browser
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowKeyboardShortcuts(!showKeyboardShortcuts)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110"
                title="Keyboard Shortcuts (Ctrl+/)"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>
              <button
                onClick={() => setShowArchived(!showArchived)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110"
                title="Archived Todos"
              >
                <ArchiveBoxIcon className="w-6 h-6" />
              </button>
              <button
                onClick={() => setShowStats(!showStats)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110"
                title="Statistics"
              >
                <ChartBarIcon className="w-6 h-6" />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110"
                title="Toggle theme"
              >
                {isDarkMode ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Storage Disclaimer */}
        <StorageDisclaimer 
          isDarkMode={isDarkMode}
          onDismiss={() => setShowStorageDisclaimer(false)}
        />

        {/* Statistics Panel */}
        <StatsPanel 
          todos={todos}
          isDarkMode={isDarkMode}
          isVisible={showStats}
          onToggle={() => setShowStats(!showStats)}
        />

        {/* Add Todo Form */}
        <TodoForm 
          onAddTodo={addTodo}
          isDarkMode={isDarkMode}
          categories={categories}
          priorities={priorities}
          templates={templates}
        />

        {/* Filters and Search */}
        <FilterBar 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filter={filter}
          setFilter={setFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          isDarkMode={isDarkMode}
          onClearCompleted={clearCompleted}
          showCompleted={showCompleted}
          onToggleCompleted={toggleCompleted}
          onExport={exportTodos}
          onImport={importTodos}
          totalTodos={todos.length}
          completedTodos={stats.completed}
        />

        {/* Todo List */}
        {showArchived ? (
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Archived Todos ({archivedTodos.length})
            </h2>
            {archivedTodos.length === 0 ? (
              <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 text-center`}>
                <div className="text-gray-500 dark:text-gray-400">
                  No archived todos yet.
                </div>
              </div>
            ) : (
              archivedTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={() => {}}
                  onUpdate={updateTodo}
                  isDarkMode={isDarkMode}
                  priorities={priorities}
                  onArchive={() => {}}
                  onRestore={restoreTodo}
                  isArchived={true}
                />
              ))
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTodos.length === 0 ? (
              <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 text-center`}>
                <div className="text-gray-500 dark:text-gray-400">
                  {searchTerm ? 'No todos match your search.' : 'No todos yet. Add one above!'}
                </div>
                <div className="mt-4 text-xs text-amber-600 dark:text-amber-400">
                  💡 Remember: Your data is stored locally in your browser
                </div>
              </div>
            ) : (
              <DragDropProvider 
                todos={filteredTodos}
                onReorder={reorderTodos}
                isDarkMode={isDarkMode}
              >
                {(todo) => (
    <div>
                    <TodoItem
                      todo={todo}
                      onToggle={toggleTodo}
                      onDelete={deleteTodo}
                      onEdit={() => {}}
                      onUpdate={updateTodo}
                      isDarkMode={isDarkMode}
                      priorities={priorities}
                      onMoveUp={(id) => {
                        const currentIndex = filteredTodos.findIndex(t => t.id === id);
                        if (currentIndex > 0) {
                          const newOrder = [...filteredTodos];
                          [newOrder[currentIndex], newOrder[currentIndex - 1]] = [newOrder[currentIndex - 1], newOrder[currentIndex]];
                          reorderTodos(newOrder);
                        }
                      }}
                      onMoveDown={(id) => {
                        const currentIndex = filteredTodos.findIndex(t => t.id === id);
                        if (currentIndex < filteredTodos.length - 1) {
                          const newOrder = [...filteredTodos];
                          [newOrder[currentIndex], newOrder[currentIndex + 1]] = [newOrder[currentIndex + 1], newOrder[currentIndex]];
                          reorderTodos(newOrder);
                        }
                      }}
                      onArchive={archiveTodo}
                      onRestore={() => {}}
                      isArchived={false}
                    />
                    {todo.estimatedTime && (
                      <TimeTracker
                        todo={todo}
                        onUpdateTime={updateTimeSpent}
                        isDarkMode={isDarkMode}
                      />
                    )}
                  </div>
                )}
              </DragDropProvider>
            )}
          </div>
        )}
      </div>

      {/* Footer with Storage Notice */}
      <footer className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} border-t mt-12`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p>
              ⚠️ <strong>Important:</strong> All data is stored locally in your browser. 
              Clearing browser data will permanently delete all todos. 
              Use Export/Import features to backup your data.
            </p>
          </div>
        </div>
      </footer>

      {/* Keyboard Shortcuts */}
      <KeyboardShortcuts 
        isDarkMode={isDarkMode}
        isVisible={showKeyboardShortcuts}
        onToggle={() => setShowKeyboardShortcuts(!showKeyboardShortcuts)}
      />
    </div>
  );
};

export default TodoApp;