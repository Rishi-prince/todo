'use client';

import React, { useState } from 'react';
import { 
  ExclamationTriangleIcon,
  XMarkIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

const StorageDisclaimer = ({ isDarkMode, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('storageDisclaimerDismissed', 'true');
    onDismiss();
  };

  if (!isVisible) return null;

  return (
    <div className={`${isDarkMode ? 'bg-amber-900/20 border-amber-500/30' : 'bg-amber-50 border-amber-200'} border rounded-xl p-4 mb-6 transition-all duration-300`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <ExclamationTriangleIcon className={`w-5 h-5 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-sm font-medium ${isDarkMode ? 'text-amber-200' : 'text-amber-800'}`}>
            Important: Local Storage Notice
          </h3>
          <div className={`mt-1 text-sm ${isDarkMode ? 'text-amber-300' : 'text-amber-700'}`}>
            <p>
              All your todo data is stored locally in your browser's storage. 
              <strong className="font-semibold"> If you clear your browser data, modify browser settings, or use incognito mode, all your todos will be permanently deleted.</strong>
            </p>
            <div className="mt-2 space-y-1">
              <p className="text-xs">
                💡 <strong>Tip:</strong> Use the Export feature to backup your data regularly.
              </p>
              <p className="text-xs">
                🔄 <strong>Sync:</strong> Consider using the Import feature to restore data if needed.
              </p>
            </div>
          </div>
        </div>
        <div className="flex-shrink-0">
          <button
            onClick={handleDismiss}
            className={`p-1 rounded-lg transition-colors ${
              isDarkMode 
                ? 'text-amber-400 hover:text-amber-300 hover:bg-amber-800/30' 
                : 'text-amber-600 hover:text-amber-700 hover:bg-amber-100'
            }`}
            title="Dismiss notice"
          >
            <XMarkIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StorageDisclaimer;
