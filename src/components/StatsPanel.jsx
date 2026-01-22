/**
 * Stats Panel Component
 */

import React from 'react';
import '../styles/StatsPanel.css';

function StatsPanel({ stats, onRefresh }) {
  if (!stats || !stats.global) return null;

  const { global, byTimeframe } = stats;

  return (
    <div className="stats-panel">
      <div className="stats-header">
        <h3>📊 Estatísticas</h3>
        <button className="refresh-btn" onClick={onRefresh}>🔄</button>
      </div>

      <div className="stat-item">
        <span className="stat-label">Total Trades</span>
        <span className="stat-value">{global.totalTrades || 0}</span>
      </div>

      <div className="stat-item">
        <span className="stat-label">Win Rate</span>
        <span className="stat-value green">{global.winRate || 0}%</span>
      </div>

      <div className="stat-item">
        <span className="stat-label">Profit Factor</span>
        <span className="stat-value">{global.profitFactor || 0}</span>
      </div>

      <div className="stat-item">
        <span className="stat-label">Avg RR</span>
        <span className="stat-value">{global.avgRR || 0}:1</span>
      </div>

      {byTimeframe && (
        <div className="timeframe-stats">
          <h4>Por Timeframe</h4>
          {Object.entries(byTimeframe).map(([tf, data]) => (
            <div key={tf} className="tf-stat">
              <span className="tf-name">{tf}</span>
              <span className="tf-wr">{data.winRate}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StatsPanel;
