'use client';

import React, { useState } from 'react';
import { PlusIcon, ClockIcon, TagIcon, CalendarIcon } from '@heroicons/react/24/outline';

const TodoForm = ({ 
  onAddTodo, 
  isDarkMode, 
  categories, 
  priorities, 
  templates = [],
  onUseTemplate 
}) => {
  const [formData, setFormData] = useState({
    text: '',
    priority: 'medium',
    category: '',
    dueDate: '',
    estimatedTime: '',
    notes: ''
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isUsingTemplate, setIsUsingTemplate] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.text.trim()) {
      const todo = {
        id: Date.now(),
        text: formData.text.trim(),
        completed: false,
        priority: formData.priority,
        category: formData.category || 'General',
        dueDate: formData.dueDate,
        estimatedTime: formData.estimatedTime,
        notes: formData.notes,
        subtasks: [],
        timeSpent: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      onAddTodo(todo);
      setFormData({
        text: '',
        priority: 'medium',
        category: '',
        dueDate: '',
        estimatedTime: '',
        notes: ''
      });
      setShowAdvanced(false);
    }
  };

  const handleTemplateSelect = (template) => {
    setFormData({
      text: template.text,
      priority: template.priority || 'medium',
      category: template.category || '',
      dueDate: template.dueDate || '',
      estimatedTime: template.estimatedTime || '',
      notes: template.notes || ''
    });
    setIsUsingTemplate(true);
  };

  const quickAdd = (text, category = '') => {
    if (text.trim()) {
      const todo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        priority: 'medium',
        category: category || 'General',
        dueDate: '',
        estimatedTime: '',
        notes: '',
        subtasks: [],
        timeSpent: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      onAddTodo(todo);
    }
  };

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl`}>
      <div className="mb-4 text-xs text-amber-600 dark:text-amber-400">
        💾 Data is saved automatically to your browser's local storage
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Main Input */}
        <div className="flex space-x-2">
          <input
            type="text"
            value={formData.text}
            onChange={(e) => setFormData({ ...formData, text: e.target.value })}
            placeholder="What needs to be done?"
            className={`flex-1 px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
              isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
            }`}
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center space-x-2 hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <PlusIcon className="w-5 h-5" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>

        {/* Quick Add Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => quickAdd('Buy groceries', 'Shopping')}
            className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full hover:bg-green-200 dark:bg-green-900 dark:text-green-300 dark:hover:bg-green-800 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            🛒 Groceries
          </button>
          <button
            type="button"
            onClick={() => quickAdd('Call mom', 'Personal')}
            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            📞 Call
          </button>
          <button
            type="button"
            onClick={() => quickAdd('Exercise', 'Health')}
            className="px-3 py-1 text-xs bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 dark:bg-purple-900 dark:text-purple-300 dark:hover:bg-purple-800 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            💪 Exercise
          </button>
          <button
            type="button"
            onClick={() => quickAdd('Read book', 'Learning')}
            className="px-3 py-1 text-xs bg-orange-100 text-orange-700 rounded-full hover:bg-orange-200 dark:bg-orange-900 dark:text-orange-300 dark:hover:bg-orange-800 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            📚 Read
          </button>
        </div>

        {/* Advanced Options Toggle */}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1"
        >
          <span>{showAdvanced ? 'Hide' : 'Show'} advanced options</span>
        </button>

        {/* Advanced Options */}
        {showAdvanced && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            {/* Priority */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className={`w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                {priorities.map(priority => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label} Priority
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className={`w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                <option value="">Select Category</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className={`w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>

            {/* Estimated Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Estimated Time (min)
              </label>
              <input
                type="number"
                value={formData.estimatedTime}
                onChange={(e) => setFormData({ ...formData, estimatedTime: e.target.value })}
                placeholder="30"
                className={`w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>

            {/* Notes */}
            <div className="md:col-span-2 lg:col-span-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes..."
                rows="2"
                className={`w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>
          </div>
        )}

        {/* Templates */}
        {templates.length > 0 && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Quick Templates
            </label>
            <div className="flex flex-wrap gap-2">
              {templates.map((template, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleTemplateSelect(template)}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                >
                  {template.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default TodoForm;
