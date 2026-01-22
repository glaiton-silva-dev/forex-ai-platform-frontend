/**
 * ========================================
 * SCANNER - Identifica Melhores Oportunidades
 * ========================================
 *
 * Analisa múltiplos pares e mostra os melhores setups
 */

import React, { useState, useEffect } from 'react';
import '../styles/Scanner.css';
import api from '../services/api';

function Scanner({ onPairSelect }) {
  const [scannerData, setScannerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);

  useEffect(() => {
    loadScannerData();
  }, []);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        loadScannerData();
      }, 60000); // Atualiza a cada 1 minuto
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const loadScannerData = async () => {
    setLoading(true);
    try {
      const data = await api.getScanner();
      setScannerData(data);
    } catch (error) {
      console.error('Erro ao carregar scanner:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = (trend) => {
    if (trend === 'BULLISH') return '📈';
    if (trend === 'BEARISH') return '📉';
    return '➡️';
  };

  const getTrendColor = (trend) => {
    if (trend === 'BULLISH') return '#26a69a';
    if (trend === 'BEARISH') return '#ef5350';
    return '#9e9e9e';
  };

  const getScoreColor = (score) => {
    if (score >= 70) return '#26a69a';
    if (score >= 60) return '#ffa726';
    return '#9e9e9e';
  };

  const handlePairClick = (pair) => {
    if (onPairSelect) {
      onPairSelect(pair);
    }
  };

  const renderPairCard = (pairData, category) => {
    return (
      <div
        key={pairData.pair}
        className="scanner-pair-card"
        onClick={() => handlePairClick(pairData.pair)}
        style={{ borderLeftColor: getScoreColor(pairData.score) }}
      >
        <div className="pair-header">
          <div className="pair-name">{pairData.pair}</div>
          <div
            className="pair-score"
            style={{ color: getScoreColor(pairData.score) }}
          >
            {pairData.score}
          </div>
        </div>

        <div className="pair-trend">
          <span style={{ color: getTrendColor(pairData.trend) }}>
            {getTrendIcon(pairData.trend)} {pairData.trend}
          </span>
        </div>

        <div className="pair-metrics">
          <div className="metric">
            <span className="metric-label">Smart Money</span>
            <span className="metric-value">{pairData.confidence}%</span>
          </div>
          <div className="metric">
            <span className="metric-label">ML Probability</span>
            <span className="metric-value">{pairData.mlProbability}%</span>
          </div>
        </div>

        <div className="pair-timeframes">
          {Object.entries(pairData.timeframes).map(([tf, trend]) => (
            <div key={tf} className="tf-indicator">
              <span className="tf-label">{tf}</span>
              <span
                className="tf-trend"
                style={{ color: getTrendColor(trend) }}
              >
                {getTrendIcon(trend)}
              </span>
            </div>
          ))}
        </div>

        {pairData.readyToTrade && (
          <div className="ready-badge">✓ Ready</div>
        )}
      </div>
    );
  };

  if (!scannerData) {
    return (
      <div className="scanner">
        <div className="scanner-header">
          <h3>Market Scanner</h3>
          <button
            className="refresh-button"
            onClick={loadScannerData}
            disabled={loading}
          >
            {loading ? '⏳' : '🔄'}
          </button>
        </div>
        <div className="scanner-loading">
          <div className="spinner"></div>
          <p>Carregando scanner...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="scanner">
      <div className="scanner-header">
        <div className="scanner-title">
          <h3>Market Scanner</h3>
          <div className="scanner-summary">
            {scannerData.summary.totalPairs} pares analisados
          </div>
        </div>
        <div className="scanner-controls">
          <label className="auto-refresh-toggle">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
            />
            Auto
          </label>
          <button
            className="refresh-button"
            onClick={loadScannerData}
            disabled={loading}
          >
            {loading ? '⏳' : '🔄'}
          </button>
        </div>
      </div>

      <div className="scanner-stats">
        <div className="stat-item stat-top">
          <div className="stat-value">{scannerData.summary.topOpportunities}</div>
          <div className="stat-label">Top</div>
        </div>
        <div className="stat-item stat-good">
          <div className="stat-value">{scannerData.summary.goodSetups}</div>
          <div className="stat-label">Good</div>
        </div>
        <div className="stat-item stat-watch">
          <div className="stat-value">{scannerData.summary.watchList}</div>
          <div className="stat-label">Watch</div>
        </div>
      </div>

      <div className="scanner-content">
        {scannerData.results.topOpportunities.length > 0 && (
          <div className="scanner-category">
            <div className="category-header category-top">
              <span className="category-icon">⭐</span>
              <span className="category-title">Top Opportunities</span>
            </div>
            <div className="pairs-grid">
              {scannerData.results.topOpportunities.map(pair =>
                renderPairCard(pair, 'top')
              )}
            </div>
          </div>
        )}

        {scannerData.results.goodSetups.length > 0 && (
          <div className="scanner-category">
            <div className="category-header category-good">
              <span className="category-icon">👍</span>
              <span className="category-title">Good Setups</span>
            </div>
            <div className="pairs-grid">
              {scannerData.results.goodSetups.map(pair =>
                renderPairCard(pair, 'good')
              )}
            </div>
          </div>
        )}

        {scannerData.results.watchList.length > 0 && (
          <div className="scanner-category">
            <div className="category-header category-watch">
              <span className="category-icon">👀</span>
              <span className="category-title">Watch List</span>
            </div>
            <div className="pairs-grid">
              {scannerData.results.watchList.map(pair =>
                renderPairCard(pair, 'watch')
              )}
            </div>
          </div>
        )}

        {scannerData.results.all.length === 0 && (
          <div className="no-results">
            <div className="icon-large">🔍</div>
            <p>Nenhum resultado encontrado</p>
          </div>
        )}
      </div>

      <div className="scanner-footer">
        <small>
          Última atualização: {new Date(scannerData.timestamp).toLocaleTimeString('pt-BR')}
        </small>
      </div>
    </div>
  );
}

export default Scanner;
