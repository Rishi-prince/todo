'use client';

import React from 'react';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon, 
  ArrowUpIcon, 
  ArrowDownIcon,
  XMarkIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

const FilterBar = ({ 
  searchTerm, 
  setSearchTerm, 
  filter, 
  setFilter, 
  sortBy, 
  setSortBy, 
  isDarkMode, 
  onClearCompleted,
  showCompleted,
  onToggleCompleted,
  onExport,
  onImport,
  totalTodos,
  completedTodos
}) => {
  const sortOptions = [
    { value: 'created', label: 'Created Date' },
    { value: 'priority', label: 'Priority' },
    { value: 'dueDate', label: 'Due Date' },
    { value: 'alphabetically', label: 'Alphabetical' },
    { value: 'category', label: 'Category' },
    { value: 'timeSpent', label: 'Time Spent' }
  ];

  const filterOptions = [
    { value: 'all', label: 'All', count: totalTodos },
    { value: 'active', label: 'Active', count: totalTodos - completedTodos },
    { value: 'completed', label: 'Completed', count: completedTodos },
    { value: 'overdue', label: 'Overdue', count: 0 }, // This would need to be calculated
    { value: 'high', label: 'High Priority', count: 0 }, // This would need to be calculated
  ];

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl`}>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
        {/* Search */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search todos..."
              className={`pl-10 pr-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-80 ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        
        {/* Filters and Controls */}
        <div className="flex flex-wrap items-center space-x-4">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map(filterType => (
              <button
                key={filterType.value}
                onClick={() => setFilter(filterType.value)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 capitalize flex items-center space-x-2 hover:scale-105 active:scale-95 ${
                  filter === filterType.value
                    ? 'bg-blue-600 text-white shadow-lg'
                    : isDarkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                }`}
              >
                <span>{filterType.label}</span>
                <span className={`text-xs px-2 py-1 rounded-full transition-all duration-200 ${
                  filter === filterType.value 
                    ? 'bg-blue-500 animate-pulse' 
                    : isDarkMode 
                    ? 'bg-gray-600' 
                    : 'bg-gray-200'
                }`}>
                  {filterType.count}
                </span>
              </button>
            ))}
          </div>
          
          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2">
            <FunnelIcon className="w-4 h-4 text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  Sort by {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Additional Controls */}
          <div className="flex items-center space-x-2">
            {/* Show/Hide Completed Toggle */}
            <button
              onClick={onToggleCompleted}
              className={`px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-2 hover:scale-105 active:scale-95 ${
                showCompleted
                  ? 'bg-green-600 text-white shadow-lg'
                  : isDarkMode
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
              }`}
              title={showCompleted ? 'Hide completed todos' : 'Show completed todos'}
            >
              <AdjustmentsHorizontalIcon className="w-4 h-4" />
              <span className="hidden sm:inline">
                {showCompleted ? 'Hide' : 'Show'} Completed
              </span>
            </button>

            {/* Clear Completed */}
            {filter === 'completed' && completedTodos > 0 && (
              <button
                onClick={onClearCompleted}
                className="px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
              >
                Clear Completed ({completedTodos})
              </button>
            )}

            {/* Export/Import */}
            <div className="flex space-x-2">
              <button
                onClick={onExport}
                className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
                title="Export todos - Backup your data!"
              >
                Export
              </button>
              <button
                onClick={onImport}
                className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
                title="Import todos - Restore your data!"
              >
                Import
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      {(searchTerm || filter !== 'all' || sortBy !== 'created') && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
            
            {searchTerm && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full dark:bg-blue-900 dark:text-blue-300">
                Search: "{searchTerm}"
              </span>
            )}
            
            {filter !== 'all' && (
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full dark:bg-green-900 dark:text-green-300">
                Filter: {filterOptions.find(f => f.value === filter)?.label}
              </span>
            )}
            
            {sortBy !== 'created' && (
              <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full dark:bg-purple-900 dark:text-purple-300">
                Sort: {sortOptions.find(s => s.value === sortBy)?.label}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
