'use client';

import React, { useState, useEffect } from 'react';
import { 
  PlayIcon, 
  PauseIcon, 
  StopIcon, 
  ClockIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

const TimeTracker = ({ 
  todo, 
  onUpdateTime, 
  isDarkMode 
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentSession, setCurrentSession] = useState(0);
  const [totalTime, setTotalTime] = useState(todo.timeSpent || 0);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setCurrentSession(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
    const newTotalTime = totalTime + currentSession;
    setTotalTime(newTotalTime);
    onUpdateTime(todo.id, newTotalTime);
    setCurrentSession(0);
  };

  const stopTimer = () => {
    setIsRunning(false);
    const newTotalTime = totalTime + currentSession;
    setTotalTime(newTotalTime);
    onUpdateTime(todo.id, newTotalTime);
    setCurrentSession(0);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getEfficiency = () => {
    if (!todo.estimatedTime) return null;
    const estimatedSeconds = parseInt(todo.estimatedTime) * 60;
    const actualSeconds = totalTime + currentSession;
    return Math.round((actualSeconds / estimatedSeconds) * 100);
  };

  const efficiency = getEfficiency();

  return (
    <div className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-3 mt-2 transition-all duration-300 hover:shadow-md`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <ClockIcon className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Time Tracking</span>
        </div>
        <div className="flex items-center space-x-1">
          {!isRunning ? (
            <button
              onClick={startTimer}
              className="p-2 text-green-600 hover:text-green-700 hover:bg-green-100 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-md"
              title="Start timer"
            >
              <PlayIcon className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              className="p-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-100 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-md animate-pulse"
              title="Pause timer"
            >
              <PauseIcon className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={stopTimer}
            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-100 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-md"
            title="Stop timer"
          >
            <StopIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {/* Current Session */}
        {currentSession > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Current Session:</span>
            <span className="font-mono font-medium text-blue-600">
              {formatTime(currentSession)}
            </span>
          </div>
        )}

        {/* Total Time */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Total Time:</span>
          <span className="font-mono font-medium">
            {formatTime(totalTime + currentSession)}
          </span>
        </div>

        {/* Estimated Time */}
        {todo.estimatedTime && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Estimated:</span>
            <span className="font-mono">
              {formatTime(parseInt(todo.estimatedTime) * 60)}
            </span>
          </div>
        )}

        {/* Efficiency */}
        {efficiency !== null && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Efficiency:</span>
            <span className={`font-medium ${
              efficiency <= 100 ? 'text-green-600' : 'text-red-600'
            }`}>
              {efficiency}%
              {efficiency <= 100 ? (
                <CheckIcon className="w-3 h-3 inline ml-1" />
              ) : null}
            </span>
          </div>
        )}

        {/* Progress Bar */}
        {todo.estimatedTime && (
          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
            <div 
              className={`h-1.5 rounded-full transition-all duration-300 ${
                efficiency <= 100 ? 'bg-green-500' : 'bg-red-500'
              }`}
              style={{ 
                width: `${Math.min(100, efficiency || 0)}%` 
              }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimeTracker;
