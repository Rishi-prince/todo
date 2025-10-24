'use client';

import React from 'react';
import { 
  ChartBarIcon, 
  ClockIcon, 
  CheckCircleIcon, 
  ExclamationTriangleIcon,
  CalendarIcon,
  FlagIcon,
  ArchiveBoxIcon
} from '@heroicons/react/24/outline';

const StatsPanel = ({ 
  todos, 
  isDarkMode, 
  isVisible, 
  onToggle 
}) => {
  if (!isVisible) return null;

  const stats = {
    total: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    active: todos.filter(todo => !todo.completed).length,
    overdue: todos.filter(todo => 
      todo.dueDate && 
      new Date(todo.dueDate) < new Date() && 
      !todo.completed
    ).length,
    highPriority: todos.filter(todo => 
      todo.priority === 'high' && !todo.completed
    ).length,
    timeSpent: todos.reduce((total, todo) => total + (todo.timeSpent || 0), 0),
    estimatedTime: todos.reduce((total, todo) => total + (parseInt(todo.estimatedTime) || 0), 0),
    completionRate: todos.length > 0 ? Math.round((todos.filter(todo => todo.completed).length / todos.length) * 100) : 0,
    categories: todos.reduce((acc, todo) => {
      const category = todo.category || 'General';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {}),
    subtasks: todos.reduce((total, todo) => total + (todo.subtasks?.length || 0), 0),
    completedSubtasks: todos.reduce((total, todo) => 
      total + (todo.subtasks?.filter(st => st.completed).length || 0), 0
    )
  };

  const getProductivityScore = () => {
    const completionWeight = 0.4;
    const timeWeight = 0.3;
    const priorityWeight = 0.3;
    
    const completionScore = stats.completionRate;
    const timeScore = stats.estimatedTime > 0 ? 
      Math.min(100, (stats.timeSpent / stats.estimatedTime) * 100) : 50;
    const priorityScore = stats.total > 0 ? 
      ((stats.total - stats.highPriority) / stats.total) * 100 : 50;
    
    return Math.round(
      completionScore * completionWeight + 
      timeScore * timeWeight + 
      priorityScore * priorityWeight
    );
  };

  const productivityScore = getProductivityScore();

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl animate-in slide-in-from-top-4`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
          <ChartBarIcon className="w-5 h-5" />
          <span>Statistics Dashboard</span>
        </h3>
        <button
          onClick={onToggle}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          ×
        </button>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md">
          <div className="text-2xl font-bold text-blue-600 animate-pulse">{stats.total}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Todos</div>
        </div>
        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md">
          <div className="text-2xl font-bold text-green-600 animate-pulse">{stats.active}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Active</div>
        </div>
        <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md">
          <div className="text-2xl font-bold text-purple-600 animate-pulse">{stats.completed}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
        </div>
        <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md">
          <div className="text-2xl font-bold text-orange-600 animate-pulse">{stats.completionRate}%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Progress</div>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Productivity Score */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-gray-900 dark:text-white">Productivity Score</h4>
            <span className="text-2xl font-bold text-blue-600">{productivityScore}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${productivityScore}%` }}
            ></div>
          </div>
        </div>

        {/* Time Tracking */}
        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h4 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center space-x-2">
            <ClockIcon className="w-4 h-4" />
            <span>Time Tracking</span>
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Time Spent:</span>
              <span className="font-medium">{Math.round(stats.timeSpent / 60)}h {stats.timeSpent % 60}m</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Estimated:</span>
              <span className="font-medium">{Math.round(stats.estimatedTime / 60)}h {stats.estimatedTime % 60}m</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Efficiency:</span>
              <span className="font-medium">
                {stats.estimatedTime > 0 ? 
                  Math.round((stats.timeSpent / stats.estimatedTime) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Priority & Status */}
        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h4 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center space-x-2">
            <FlagIcon className="w-4 h-4" />
            <span>Priority & Status</span>
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">High Priority:</span>
              <span className="font-medium text-red-600">{stats.highPriority}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Overdue:</span>
              <span className="font-medium text-red-600">{stats.overdue}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Subtasks:</span>
              <span className="font-medium">{stats.completedSubtasks}/{stats.subtasks}</span>
            </div>
          </div>
        </div>

        {/* Categories Breakdown */}
        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h4 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center space-x-2">
            <ArchiveBoxIcon className="w-4 h-4" />
            <span>Categories</span>
          </h4>
          <div className="space-y-1">
            {Object.entries(stats.categories)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 5)
              .map(([category, count]) => (
                <div key={category} className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 truncate">{category}:</span>
                  <span className="font-medium">{count}</span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="mt-4 p-3 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg">
        <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
          {stats.completionRate === 100 ? 
            "🎉 Amazing! You've completed all your todos!" :
            stats.completionRate >= 75 ? 
            "🔥 Great progress! You're almost there!" :
            stats.completionRate >= 50 ? 
            "💪 Good work! Keep it up!" :
            "🚀 Let's get started! Every journey begins with a single step."
          }
        </p>
      </div>
    </div>
  );
};

export default StatsPanel;
