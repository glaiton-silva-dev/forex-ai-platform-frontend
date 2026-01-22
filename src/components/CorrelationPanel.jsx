/**
 * ========================================
 * CORRELATION PANEL COMPONENT
 * ========================================
 *
 * Painel de correlacoes de mercado:
 * - Matriz de correlacao
 * - Pares correlacionados
 * - Divergencias
 * - Risk-off/Risk-on
 */

import React, { useState, useEffect } from 'react';
import '../styles/CorrelationPanel.css';

function CorrelationPanel({ currentPair }) {
  const [viewMode, setViewMode] = useState('matrix');
  const [correlations, setCorrelations] = useState({});
  const [marketSentiment, setMarketSentiment] = useState('neutral');

  const pairs = ['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD', 'XAUUSD', 'BTCUSD', 'US30'];

  useEffect(() => {
    calculateCorrelations();
  }, [currentPair]);

  const calculateCorrelations = () => {
    // Mock correlation data
    const corrMatrix = {};

    pairs.forEach(pair1 => {
      corrMatrix[pair1] = {};
      pairs.forEach(pair2 => {
        if (pair1 === pair2) {
          corrMatrix[pair1][pair2] = 1.0;
        } else {
          // Generate realistic correlations
          let corr = (Math.random() * 2 - 1);

          // Known correlations
          if ((pair1 === 'EURUSD' && pair2 === 'GBPUSD') ||
              (pair1 === 'GBPUSD' && pair2 === 'EURUSD')) {
            corr = 0.85 + (Math.random() * 0.1 - 0.05);
          }
          if ((pair1 === 'EURUSD' && pair2 === 'USDCHF') ||
              (pair1 === 'USDCHF' && pair2 === 'EURUSD')) {
            corr = -0.90 + (Math.random() * 0.1 - 0.05);
          }
          if ((pair1 === 'XAUUSD' && pair2 === 'USDJPY') ||
              (pair1 === 'USDJPY' && pair2 === 'XAUUSD')) {
            corr = -0.60 + (Math.random() * 0.2 - 0.1);
          }
          if ((pair1 === 'AUDUSD' && pair2 === 'XAUUSD') ||
              (pair1 === 'XAUUSD' && pair2 === 'AUDUSD')) {
            corr = 0.70 + (Math.random() * 0.1 - 0.05);
          }

          corrMatrix[pair1][pair2] = Math.max(-1, Math.min(1, corr));
        }
      });
    });

    setCorrelations(corrMatrix);

    // Determine market sentiment
    const riskPairs = ['AUDUSD', 'BTCUSD', 'US30'];
    const safePairs = ['USDJPY', 'XAUUSD'];

    const riskAvg = riskPairs.reduce((sum, pair) =>
      sum + (corrMatrix[currentPair]?.[pair] || 0), 0) / riskPairs.length;

    if (riskAvg > 0.3) setMarketSentiment('risk-on');
    else if (riskAvg < -0.3) setMarketSentiment('risk-off');
    else setMarketSentiment('neutral');
  };

  const getCorrelationColor = (value) => {
    if (value >= 0.7) return '#26a69a';
    if (value >= 0.3) return '#4caf50';
    if (value > -0.3) return '#ffa726';
    if (value > -0.7) return '#ff7043';
    return '#ef5350';
  };

  const getCorrelationBg = (value) => {
    const intensity = Math.abs(value) * 0.5;
    if (value >= 0) {
      return `rgba(38, 166, 154, ${intensity})`;
    }
    return `rgba(239, 83, 80, ${intensity})`;
  };

  const getCorrelationStrength = (value) => {
    const abs = Math.abs(value);
    if (abs >= 0.8) return 'Very Strong';
    if (abs >= 0.6) return 'Strong';
    if (abs >= 0.4) return 'Moderate';
    if (abs >= 0.2) return 'Weak';
    return 'Very Weak';
  };

  const getTopCorrelations = (pair) => {
    if (!correlations[pair]) return [];

    return Object.entries(correlations[pair])
      .filter(([p]) => p !== pair)
      .map(([p, value]) => ({ pair: p, correlation: value }))
      .sort((a, b) => Math.abs(b.correlation) - Math.abs(a.correlation));
  };

  const getDivergences = () => {
    // Find pairs that should be correlated but aren't
    const divergences = [];
    const knownCorrelations = [
      { pair1: 'EURUSD', pair2: 'GBPUSD', expected: 0.8 },
      { pair1: 'EURUSD', pair2: 'USDCHF', expected: -0.9 },
      { pair1: 'AUDUSD', pair2: 'XAUUSD', expected: 0.7 }
    ];

    knownCorrelations.forEach(({ pair1, pair2, expected }) => {
      const actual = correlations[pair1]?.[pair2] || 0;
      const diff = Math.abs(actual - expected);
      if (diff > 0.3) {
        divergences.push({
          pair1,
          pair2,
          expected,
          actual,
          type: actual > expected ? 'Overbought' : 'Oversold'
        });
      }
    });

    return divergences;
  };

  return (
    <div className="correlation-panel">
      {/* Header */}
      <div className="cp-header">
        <h3>
          <span className="icon">🔗</span>
          Market Correlations
        </h3>
        <div className={`sentiment-badge ${marketSentiment}`}>
          {marketSentiment === 'risk-on' && '📈 Risk-On'}
          {marketSentiment === 'risk-off' && '📉 Risk-Off'}
          {marketSentiment === 'neutral' && '➖ Neutral'}
        </div>
      </div>

      {/* View Modes */}
      <div className="view-modes">
        <button
          className={viewMode === 'matrix' ? 'active' : ''}
          onClick={() => setViewMode('matrix')}
        >
          Matrix
        </button>
        <button
          className={viewMode === 'list' ? 'active' : ''}
          onClick={() => setViewMode('list')}
        >
          List
        </button>
        <button
          className={viewMode === 'divergence' ? 'active' : ''}
          onClick={() => setViewMode('divergence')}
        >
          Divergence
        </button>
      </div>

      {/* Matrix View */}
      {viewMode === 'matrix' && (
        <div className="matrix-container">
          <div className="correlation-matrix">
            <div className="matrix-header">
              <div className="corner-cell"></div>
              {pairs.slice(0, 6).map(pair => (
                <div key={pair} className="header-cell">
                  {pair.slice(0, 3)}
                </div>
              ))}
            </div>

            {pairs.slice(0, 6).map(pair1 => (
              <div key={pair1} className="matrix-row">
                <div className="row-header">{pair1.slice(0, 3)}</div>
                {pairs.slice(0, 6).map(pair2 => {
                  const value = correlations[pair1]?.[pair2] || 0;
                  return (
                    <div
                      key={pair2}
                      className={`matrix-cell ${pair1 === pair2 ? 'diagonal' : ''}`}
                      style={{ background: getCorrelationBg(value) }}
                      title={`${pair1} vs ${pair2}: ${value.toFixed(2)}`}
                    >
                      {pair1 !== pair2 ? value.toFixed(2) : '1.00'}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="matrix-legend">
            <div className="legend-gradient">
              <span className="neg">-1.0</span>
              <div className="gradient-bar"></div>
              <span className="pos">+1.0</span>
            </div>
            <div className="legend-labels">
              <span>Inverse</span>
              <span>No Correlation</span>
              <span>Direct</span>
            </div>
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="list-container">
          <div className="current-pair-section">
            <h4>Correlacoes para {currentPair || 'EURUSD'}</h4>
            <div className="correlations-list">
              {getTopCorrelations(currentPair || 'EURUSD').map((item, i) => (
                <div key={i} className="correlation-item">
                  <div className="pair-info">
                    <span className="pair-name">{item.pair}</span>
                    <span className="correlation-strength">
                      {getCorrelationStrength(item.correlation)}
                    </span>
                  </div>
                  <div className="correlation-bar-container">
                    <div
                      className={`correlation-bar ${item.correlation >= 0 ? 'positive' : 'negative'}`}
                      style={{
                        width: `${Math.abs(item.correlation) * 100}%`,
                        background: getCorrelationColor(item.correlation)
                      }}
                    ></div>
                  </div>
                  <span
                    className="correlation-value"
                    style={{ color: getCorrelationColor(item.correlation) }}
                  >
                    {item.correlation.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="correlation-groups">
            <div className="group positive-group">
              <h4>🟢 Correlacao Positiva</h4>
              <div className="group-pairs">
                {getTopCorrelations(currentPair || 'EURUSD')
                  .filter(c => c.correlation > 0.5)
                  .map((item, i) => (
                    <span key={i} className="group-pair">{item.pair}</span>
                  ))}
              </div>
            </div>

            <div className="group negative-group">
              <h4>🔴 Correlacao Negativa</h4>
              <div className="group-pairs">
                {getTopCorrelations(currentPair || 'EURUSD')
                  .filter(c => c.correlation < -0.5)
                  .map((item, i) => (
                    <span key={i} className="group-pair">{item.pair}</span>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Divergence View */}
      {viewMode === 'divergence' && (
        <div className="divergence-container">
          <div className="divergence-intro">
            <p>Divergencias ocorrem quando pares correlacionados se movem em direcoes inesperadas.</p>
          </div>

          <div className="divergences-list">
            {getDivergences().length > 0 ? (
              getDivergences().map((div, i) => (
                <div key={i} className={`divergence-item ${div.type.toLowerCase()}`}>
                  <div className="div-pairs">
                    <span className="div-pair">{div.pair1}</span>
                    <span className="vs">vs</span>
                    <span className="div-pair">{div.pair2}</span>
                  </div>
                  <div className="div-values">
                    <div className="expected">
                      <span className="label">Esperado</span>
                      <span className="value">{div.expected.toFixed(2)}</span>
                    </div>
                    <div className="actual">
                      <span className="label">Atual</span>
                      <span className="value">{div.actual.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="div-signal">
                    <span className={`signal-badge ${div.type.toLowerCase()}`}>
                      {div.type}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-divergences">
                <span className="icon">✅</span>
                <p>Nenhuma divergencia significativa detectada</p>
              </div>
            )}
          </div>

          <div className="trading-implication">
            <h4>Implicacoes de Trading</h4>
            <ul>
              <li>Divergencias podem indicar reversoes pendentes</li>
              <li>Use como confirmacao, nao como sinal primario</li>
              <li>Considere o timeframe da divergencia</li>
            </ul>
          </div>
        </div>
      )}

      {/* Risk Indicator */}
      <div className="risk-indicator">
        <h4>Indicador de Risco Global</h4>
        <div className="risk-scale">
          <div className="scale-labels">
            <span>Risk-Off</span>
            <span>Neutral</span>
            <span>Risk-On</span>
          </div>
          <div className="scale-bar">
            <div
              className="scale-pointer"
              style={{
                left: marketSentiment === 'risk-off' ? '15%' :
                      marketSentiment === 'risk-on' ? '85%' : '50%'
              }}
            ></div>
          </div>
        </div>
        <p className="risk-description">
          {marketSentiment === 'risk-on' &&
            'Mercado favorecendo ativos de risco. Moedas commodity e acoes em alta.'}
          {marketSentiment === 'risk-off' &&
            'Mercado buscando seguranca. USD, JPY e Ouro em alta.'}
          {marketSentiment === 'neutral' &&
            'Mercado sem direcao clara. Aguardar catalisador.'}
        </p>
      </div>
    </div>
  );
}

export default CorrelationPanel;
