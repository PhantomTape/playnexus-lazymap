import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onMapStart: (options: any) => void;
  onMapStop: () => void;
  isMapping: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onMapStart, onMapStop, isMapping, progress }) => {
  const [target, setTarget] = useState('127.0.0.1');
  const [ports, setPorts] = useState('');
  const [threads, setThreads] = useState(100);
  const [timeout, setTimeout] = useState(1000);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isMapping) {
      onMapStop();
    } else {
      onMapStart({
        target,
        ports: ports || undefined,
        threads,
        timeout
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">LazyMap Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target</label>
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="192.168.1.0/24 or example.com"
            className="glass-input neon-input"
            disabled={isMapping}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Ports (optional)</label>
          <input
            type="text"
            value={ports}
            onChange={(e) => setPorts(e.target.value)}
            placeholder="80,443,22 or 1-1000"
            className="glass-input neon-input"
            disabled={isMapping}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Threads</label>
          <input
            type="number"
            value={threads}
            onChange={(e) => setThreads(parseInt(e.target.value))}
            className="glass-input neon-input"
            disabled={isMapping}
            min="1"
            max="1000"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Timeout (ms)</label>
          <input
            type="number"
            value={timeout}
            onChange={(e) => setTimeout(parseInt(e.target.value))}
            className="glass-input neon-input"
            disabled={isMapping}
            min="100"
            max="10000"
          />
        </div>
        {isMapping && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isMapping ? 'pulsing' : ''}`}>
          {isMapping ? 'Stop Mapping' : 'Start LazyMap'}
        </button>
      </form>
    </div>
  );
};
