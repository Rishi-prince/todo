'use client';

import React, { useState, useEffect } from 'react';
import { 
  CommandLineIcon,
  XMarkIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  ChartBarIcon,
  SunIcon,
  MoonIcon,
  ArchiveBoxIcon
} from '@heroicons/react/24/outline';

const KeyboardShortcuts = ({ isDarkMode, isVisible, onToggle }) => {

  const shortcuts = [
    {
      key: 'Ctrl + N',
      description: 'Add new todo',
      icon: <PlusIcon className="w-4 h-4" />
    },
    {
      key: 'Ctrl + F',
      description: 'Focus search',
      icon: <MagnifyingGlassIcon className="w-4 h-4" />
    },
    {
      key: 'Ctrl + S',
      description: 'Toggle statistics',
      icon: <ChartBarIcon className="w-4 h-4" />
    },
    {
      key: 'Ctrl + D',
      description: 'Toggle dark mode',
      icon: isDarkMode ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />
    },
    {
      key: 'Ctrl + A',
      description: 'Toggle archived view',
      icon: <ArchiveBoxIcon className="w-4 h-4" />
    },
    {
      key: 'Escape',
      description: 'Close modals/forms',
      icon: <XMarkIcon className="w-4 h-4" />
    },
    {
      key: 'Enter',
      description: 'Save edit/Add todo',
      icon: <PlusIcon className="w-4 h-4" />
    },
    {
      key: 'Delete',
      description: 'Delete selected todo',
      icon: <XMarkIcon className="w-4 h-4" />
    }
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle shortcuts panel
      if (e.ctrlKey && e.key === '/') {
        e.preventDefault();
        onToggle();
      }
      
      // Close shortcuts panel
      if (e.key === 'Escape' && isVisible) {
        onToggle();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, onToggle]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-2xl p-6 max-w-2xl w-full mx-4`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <CommandLineIcon className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Keyboard Shortcuts
            </h2>
          </div>
          <button
            onClick={onToggle}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shortcuts.map((shortcut, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-lg ${
                isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-blue-600">
                  {shortcut.icon}
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  {shortcut.description}
                </span>
              </div>
              <kbd className={`px-2 py-1 text-xs font-mono rounded ${
                isDarkMode 
                  ? 'bg-gray-600 text-gray-200' 
                  : 'bg-gray-200 text-gray-700'
              }`}>
                {shortcut.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            💡 <strong>Tip:</strong> Press <kbd className="px-1 py-0.5 bg-blue-200 dark:bg-blue-800 rounded text-xs">Ctrl + /</kbd> anytime to open this shortcuts panel!
          </p>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcuts;
