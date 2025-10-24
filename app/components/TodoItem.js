'use client';

import React, { useState } from 'react';
import { 
  TrashIcon, 
  PencilIcon, 
  CheckIcon, 
  XMarkIcon, 
  CalendarIcon, 
  FlagIcon,
  ClockIcon,
  ArchiveBoxIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';

const TodoItem = ({ 
  todo, 
  onToggle, 
  onDelete, 
  onEdit, 
  onUpdate, 
  isDarkMode, 
  priorities,
  onMoveUp,
  onMoveDown,
  onArchive,
  onRestore,
  isArchived = false
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [showSubtasks, setShowSubtasks] = useState(false);
  const [newSubtask, setNewSubtask] = useState('');

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, { text: editText.trim() });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditText(todo.text);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const addSubtask = () => {
    if (newSubtask.trim()) {
      const subtask = {
        id: Date.now(),
        text: newSubtask.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      onUpdate(todo.id, { 
        subtasks: [...(todo.subtasks || []), subtask] 
      });
      setNewSubtask('');
    }
  };

  const toggleSubtask = (subtaskId) => {
    const updatedSubtasks = (todo.subtasks || []).map(subtask =>
      subtask.id === subtaskId 
        ? { ...subtask, completed: !subtask.completed }
        : subtask
    );
    onUpdate(todo.id, { subtasks: updatedSubtasks });
  };

  const deleteSubtask = (subtaskId) => {
    const updatedSubtasks = (todo.subtasks || []).filter(subtask => subtask.id !== subtaskId);
    onUpdate(todo.id, { subtasks: updatedSubtasks });
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;
  const priority = priorities.find(p => p.value === todo.priority);
  const subtaskCompletionRate = todo.subtasks ? 
    Math.round((todo.subtasks.filter(st => st.completed).length / todo.subtasks.length) * 100) : 0;

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-4 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] todo-item group`}>
      <div className="flex items-center space-x-4">
        <button
          onClick={() => onToggle(todo.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 hover:scale-110 ${
            todo.completed
              ? 'bg-green-500 border-green-500 text-white shadow-lg'
              : 'border-gray-300 hover:border-green-500 hover:shadow-md'
          }`}
        >
          {todo.completed && <CheckIcon className="w-4 h-4 animate-pulse" />}
        </button>
        
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyPress}
                className={`flex-1 px-3 py-1 rounded border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                autoFocus
              />
              <button
                onClick={handleSave}
                className="p-1 text-green-600 hover:text-green-700"
                title="Save"
              >
                <CheckIcon className="w-5 h-5" />
              </button>
              <button
                onClick={handleCancel}
                className="p-1 text-red-600 hover:text-red-700"
                title="Cancel"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className={`${todo.completed ? 'line-through text-gray-500' : ''} flex-1`}>
                  {todo.text}
                </span>
                <div className="flex items-center space-x-2 text-sm">
                  {todo.category && (
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {todo.category}
                    </span>
                  )}
                  {todo.dueDate && (
                    <span className={`flex items-center space-x-1 ${
                      isOverdue ? 'text-red-500' : 'text-gray-500'
                    }`}>
                      <CalendarIcon className="w-4 h-4" />
                      <span>{new Date(todo.dueDate).toLocaleDateString()}</span>
                    </span>
                  )}
                  <span className={`flex items-center space-x-1 ${priority?.color}`}>
                    <FlagIcon className="w-4 h-4" />
                    <span className="capitalize">{todo.priority}</span>
                  </span>
                  {todo.timeSpent > 0 && (
                    <span className="flex items-center space-x-1 text-blue-500">
                      <ClockIcon className="w-4 h-4" />
                      <span>{Math.round(todo.timeSpent / 60)}m</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Subtasks */}
              {todo.subtasks && todo.subtasks.length > 0 && (
                <div className="ml-6 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Subtasks ({todo.subtasks.filter(st => st.completed).length}/{todo.subtasks.length})
                    </span>
                    <button
                      onClick={() => setShowSubtasks(!showSubtasks)}
                      className="text-xs text-blue-500 hover:text-blue-700"
                    >
                      {showSubtasks ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  {showSubtasks && (
                    <div className="space-y-1">
                      {todo.subtasks.map(subtask => (
                        <div key={subtask.id} className="flex items-center space-x-2 text-sm">
                          <button
                            onClick={() => toggleSubtask(subtask.id)}
                            className={`w-4 h-4 rounded border flex items-center justify-center ${
                              subtask.completed
                                ? 'bg-green-500 border-green-500 text-white'
                                : 'border-gray-300'
                            }`}
                          >
                            {subtask.completed && <CheckIcon className="w-3 h-3" />}
                          </button>
                          <span className={`flex-1 ${subtask.completed ? 'line-through text-gray-500' : ''}`}>
                            {subtask.text}
                          </span>
                          <button
                            onClick={() => deleteSubtask(subtask.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Add Subtask */}
              <div className="ml-6 flex items-center space-x-2">
                <input
                  type="text"
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSubtask()}
                  placeholder="Add subtask..."
                  className={`flex-1 px-2 py-1 text-sm rounded border focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                />
                <button
                  onClick={addSubtask}
                  className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                >
                  Add
                </button>
              </div>
            </div>
          )}
        </div>
        
                  {!isEditing && (
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {onMoveUp && (
                        <button
                          onClick={() => onMoveUp(todo.id)}
                          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110"
                          title="Move up"
                        >
                          <ArrowUpIcon className="w-4 h-4" />
                        </button>
                      )}
                      {onMoveDown && (
                        <button
                          onClick={() => onMoveDown(todo.id)}
                          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110"
                          title="Move down"
                        >
                          <ArrowDownIcon className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={handleEdit}
                        className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-md"
                        title="Edit"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      {isArchived ? (
                        <button
                          onClick={() => onRestore(todo.id)}
                          className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-md"
                          title="Restore"
                        >
                          <ArchiveBoxIcon className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => onArchive(todo.id)}
                          className="p-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-md"
                          title="Archive"
                        >
                          <ArchiveBoxIcon className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => onDelete(todo.id)}
                        className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-md"
                        title="Delete"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  )}
      </div>
    </div>
  );
};

export default TodoItem;
