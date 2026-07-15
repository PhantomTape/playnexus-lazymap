import React from 'react';
import './StatusBar.css';

interface StatusBarProps {
  isMapping?: boolean;
  progress?: number;
}

export const StatusBar: React.FC<StatusBarProps> = ({ isMapping = false, progress = 0 }) => {
  return (
    <div className="status-bar">
      <div className="status-bar-content">
        <div className="status-indicator">
          <div className={`status-dot ${isMapping ? 'active' : ''}`}></div>
          <span className="status-text">
            {isMapping ? 'Mapping...' : 'Ready'}
          </span>
        </div>
        {isMapping && (
          <div className="status-progress">
            <span className="progress-label">Progress:</span>
            <span className="progress-value">{progress}%</span>
          </div>
        )}
        <div className="status-brand">
          <span>Play Nexus</span>
          <span className="brand-separator">|</span>
          <span>LazyMap v2.0</span>
        </div>
      </div>
    </div>
  );
};

