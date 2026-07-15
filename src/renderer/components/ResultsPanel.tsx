import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Mapping Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🗺️</div>
          <h3>No Results Yet</h3>
          <p>Start a mapping to see network topology here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Mapping Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.hosts && (
          <div className="summary-item">
            <strong>Hosts Found:</strong> {result.hosts.length}
          </div>
        )}
        {result.network && (
          <div className="summary-item">
            <strong>Network Nodes:</strong> {result.network.topology?.nodes || 0}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.hosts && result.hosts.length > 0 ? (
          <div className="hosts-list">
            {result.hosts.map((host: any, index: number) => (
              <div key={index} className="host-card glass-card">
                <div className="host-header">
                  <div className="host-ip">
                    <span className="ip-address">{host.ip}</span>
                    {host.hostname && (
                      <span className="hostname">({host.hostname})</span>
                    )}
                  </div>
                  {host.os && (
                    <div className="host-os">{host.os}</div>
                  )}
                </div>
                {host.ports && host.ports.length > 0 && (
                  <div className="host-ports">
                    <strong>Ports:</strong>
                    <div className="ports-list">
                      {host.ports.map((port: any, pIndex: number) => (
                        <span key={pIndex} className={`port-badge ${port.state}`}>
                          {port.port} {port.service && `(${port.service})`}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {host.services && host.services.length > 0 && (
                  <div className="host-services">
                    <strong>Services:</strong>
                    <div className="services-list">
                      {host.services.map((service: any, sIndex: number) => (
                        <span key={sIndex} className="service-badge">
                          {service.name}:{service.port}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No Hosts Found</h3>
            <p>The mapping completed but no hosts were discovered on the network.</p>
          </div>
        )}
      </div>
    </div>
  );
};
