'use client';

import React, { useState } from 'react';
import { 
  Bars3Icon, 
  ArrowUpIcon, 
  ArrowDownIcon 
} from '@heroicons/react/24/outline';

const DragDropProvider = ({ 
  children, 
  todos, 
  onReorder, 
  isDarkMode 
}) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverItem, setDragOverItem] = useState(null);

  const handleDragStart = (e, todoId) => {
    setDraggedItem(todoId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.outerHTML);
  };

  const handleDragOver = (e, todoId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverItem(todoId);
  };

  const handleDragLeave = () => {
    setDragOverItem(null);
  };

  const handleDrop = (e, targetTodoId) => {
    e.preventDefault();
    
    if (draggedItem && draggedItem !== targetTodoId) {
      const draggedIndex = todos.findIndex(todo => todo.id === draggedItem);
      const targetIndex = todos.findIndex(todo => todo.id === targetTodoId);
      
      if (draggedIndex !== -1 && targetIndex !== -1) {
        const newTodos = [...todos];
        const [draggedTodo] = newTodos.splice(draggedIndex, 1);
        newTodos.splice(targetIndex, 0, draggedTodo);
        onReorder(newTodos);
      }
    }
    
    setDraggedItem(null);
    setDragOverItem(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverItem(null);
  };

  const moveUp = (todoId) => {
    const currentIndex = todos.findIndex(todo => todo.id === todoId);
    if (currentIndex > 0) {
      const newTodos = [...todos];
      [newTodos[currentIndex], newTodos[currentIndex - 1]] = [newTodos[currentIndex - 1], newTodos[currentIndex]];
      onReorder(newTodos);
    }
  };

  const moveDown = (todoId) => {
    const currentIndex = todos.findIndex(todo => todo.id === todoId);
    if (currentIndex < todos.length - 1) {
      const newTodos = [...todos];
      [newTodos[currentIndex], newTodos[currentIndex + 1]] = [newTodos[currentIndex + 1], newTodos[currentIndex]];
      onReorder(newTodos);
    }
  };

  return (
    <div className="space-y-3">
      {todos.map((todo, index) => (
        <div
          key={todo.id}
          draggable
          onDragStart={(e) => handleDragStart(e, todo.id)}
          onDragOver={(e) => handleDragOver(e, todo.id)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, todo.id)}
          onDragEnd={handleDragEnd}
          className={`transition-all duration-300 ${
            draggedItem === todo.id 
              ? 'opacity-50 scale-95 rotate-2' 
              : dragOverItem === todo.id 
              ? 'scale-105 shadow-xl border-2 border-blue-500 border-dashed' 
              : 'hover:shadow-lg hover:scale-[1.01]'
          }`}
        >
          {/* Drag Handle */}
          <div className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-t-lg p-2 flex items-center justify-between`}>
            <div className="flex items-center space-x-2">
              <Bars3Icon className="w-4 h-4 text-gray-500 cursor-move" />
              <span className="text-xs text-gray-500">
                Drag to reorder • Position {index + 1} of {todos.length}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => moveUp(todo.id)}
                disabled={index === 0}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  index === 0 
                    ? 'text-gray-300 cursor-not-allowed' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 hover:scale-110'
                }`}
                title="Move up"
              >
                <ArrowUpIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => moveDown(todo.id)}
                disabled={index === todos.length - 1}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  index === todos.length - 1 
                    ? 'text-gray-300 cursor-not-allowed' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 hover:scale-110'
                }`}
                title="Move down"
              >
                <ArrowDownIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {/* Todo Content */}
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-b-lg`}>
            {children(todo)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DragDropProvider;
