/**
 * ========================================
 * LEARNING REPORT COMPONENT
 * ========================================
 *
 * Relatório de aprendizado da IA:
 * - Evolução dos modelos
 * - Padrões vencedores
 * - Ajustes de pesos
 * - Histórico de performance
 */

import React, { useState, useEffect } from 'react';
import '../styles/LearningReport.css';
import api from '../services/api';

function LearningReport() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  useEffect(() => {
    loadReport();
  }, [selectedPeriod]);

  const loadReport = async () => {
    setLoading(true);
    try {
      const data = await api.getLearningReport();
      setReport(data);
    } catch (error) {
      // Mock data for demonstration
      setReport(generateMockReport());
    } finally {
      setLoading(false);
    }
  };

  const generateMockReport = () => {
    return {
      summary: {
        totalTradesAnalyzed: 1247,
        modelAccuracy: 68.5,
        accuracyChange: +2.3,
        lastUpdated: new Date().toISOString(),
        learningCycles: 47
      },
      patterns: {
        winning: [
          { name: 'Bullish OB + FVG', winRate: 78, occurrences: 156, avgRR: 3.2 },
          { name: 'Sweep + BOS', winRate: 74, occurrences: 203, avgRR: 2.8 },
          { name: 'CHoCH Confirmation', winRate: 71, occurrences: 89, avgRR: 3.1 },
          { name: 'London Killzone Entry', winRate: 69, occurrences: 234, avgRR: 2.5 },
          { name: 'NY Session Breakout', winRate: 67, occurrences: 178, avgRR: 2.7 }
        ],
        losing: [
          { name: 'Counter-trend FVG', winRate: 32, occurrences: 67, avgRR: 1.8 },
          { name: 'Ranging Market Entry', winRate: 38, occurrences: 89, avgRR: 1.5 },
          { name: 'News Event Trade', winRate: 41, occurrences: 45, avgRR: 2.1 }
        ]
      },
      weights: {
        smartMoney: { current: 0.35, previous: 0.32, trend: 'up' },
        technical: { current: 0.25, previous: 0.28, trend: 'down' },
        fundamental: { current: 0.20, previous: 0.20, trend: 'stable' },
        correlation: { current: 0.20, previous: 0.20, trend: 'stable' }
      },
      timeframePerformance: {
        '4H': { winRate: 72, confidence: 85, trades: 156 },
        '1H': { winRate: 68, confidence: 78, trades: 287 },
        '15M': { winRate: 64, confidence: 72, trades: 445 },
        '5M': { winRate: 58, confidence: 65, trades: 359 }
      },
      recentAdjustments: [
        { date: '2024-01-20', type: 'Weight Increase', detail: 'Smart Money weight +3%', impact: '+1.2% accuracy' },
        { date: '2024-01-18', type: 'Pattern Added', detail: 'New sweep detection algorithm', impact: '+0.8% accuracy' },
        { date: '2024-01-15', type: 'Threshold Change', detail: 'Min confluence 4→5', impact: '-5% trades, +2% winrate' },
        { date: '2024-01-12', type: 'Weight Decrease', detail: 'Technical ML weight -3%', impact: 'Reduced false signals' }
      ],
      evolutionData: Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        accuracy: 60 + Math.random() * 15 + (i * 0.3),
        trades: Math.floor(20 + Math.random() * 30)
      }))
    };
  };

  if (loading) {
    return (
      <div className="learning-report loading">
        <div className="loading-spinner"></div>
        <p>Carregando relatório de aprendizado...</p>
      </div>
    );
  }

  return (
    <div className="learning-report">
      {/* Header */}
      <div className="lr-header">
        <div className="header-info">
          <h2>
            <span className="icon">🧠</span>
            AI Learning Report
          </h2>
          <p className="subtitle">
            Última atualização: {new Date(report.summary.lastUpdated).toLocaleString('pt-BR')}
          </p>
        </div>
        <div className="period-selector">
          <button
            className={selectedPeriod === '7d' ? 'active' : ''}
            onClick={() => setSelectedPeriod('7d')}
          >
            7 dias
          </button>
          <button
            className={selectedPeriod === '30d' ? 'active' : ''}
            onClick={() => setSelectedPeriod('30d')}
          >
            30 dias
          </button>
          <button
            className={selectedPeriod === '90d' ? 'active' : ''}
            onClick={() => setSelectedPeriod('90d')}
          >
            90 dias
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="lr-summary">
        <div className="summary-stat highlight">
          <span className="stat-icon">🎯</span>
          <div className="stat-info">
            <span className="stat-value">
              {report.summary.modelAccuracy}%
              <span className={`change ${report.summary.accuracyChange >= 0 ? 'positive' : 'negative'}`}>
                {report.summary.accuracyChange >= 0 ? '+' : ''}{report.summary.accuracyChange}%
              </span>
            </span>
            <span className="stat-label">Precisão do Modelo</span>
          </div>
        </div>

        <div className="summary-stat">
          <span className="stat-icon">📊</span>
          <div className="stat-info">
            <span className="stat-value">{report.summary.totalTradesAnalyzed.toLocaleString()}</span>
            <span className="stat-label">Trades Analisados</span>
          </div>
        </div>

        <div className="summary-stat">
          <span className="stat-icon">🔄</span>
          <div className="stat-info">
            <span className="stat-value">{report.summary.learningCycles}</span>
            <span className="stat-label">Ciclos de Aprendizado</span>
          </div>
        </div>
      </div>

      {/* Evolution Chart */}
      <div className="lr-section evolution-section">
        <h3>Evolução da Precisão</h3>
        <div className="evolution-chart">
          <svg viewBox="0 0 800 200" preserveAspectRatio="none">
            {/* Grid */}
            {[0, 25, 50, 75, 100].map(y => (
              <g key={y}>
                <line
                  x1="40"
                  y1={180 - y * 1.6}
                  x2="780"
                  y2={180 - y * 1.6}
                  stroke="rgba(255,255,255,0.1)"
                />
                <text x="30" y={185 - y * 1.6} fill="#9e9e9e" fontSize="10" textAnchor="end">
                  {y}%
                </text>
              </g>
            ))}

            {/* Line */}
            <polyline
              fill="none"
              stroke="#00d4ff"
              strokeWidth="2"
              points={report.evolutionData.map((point, i) => {
                const x = 40 + (i / (report.evolutionData.length - 1)) * 740;
                const y = 180 - (point.accuracy - 50) * 3.2;
                return `${x},${y}`;
              }).join(' ')}
            />

            {/* Fill */}
            <polygon
              fill="url(#evolutionGradient)"
              points={`40,180 ${report.evolutionData.map((point, i) => {
                const x = 40 + (i / (report.evolutionData.length - 1)) * 740;
                const y = 180 - (point.accuracy - 50) * 3.2;
                return `${x},${y}`;
              }).join(' ')} 780,180`}
            />

            {/* Dots */}
            {report.evolutionData.filter((_, i) => i % 5 === 0).map((point, i) => {
              const x = 40 + ((i * 5) / (report.evolutionData.length - 1)) * 740;
              const y = 180 - (point.accuracy - 50) * 3.2;
              return (
                <circle key={i} cx={x} cy={y} r="4" fill="#00d4ff" />
              );
            })}

            <defs>
              <linearGradient id="evolutionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(0, 212, 255, 0.3)" />
                <stop offset="100%" stopColor="rgba(0, 212, 255, 0)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="lr-grid">
        {/* Winning Patterns */}
        <div className="lr-section">
          <h3>
            <span className="icon">✅</span>
            Padrões Vencedores
          </h3>
          <div className="patterns-list">
            {report.patterns.winning.map((pattern, i) => (
              <div key={i} className="pattern-item winning">
                <div className="pattern-rank">#{i + 1}</div>
                <div className="pattern-info">
                  <span className="pattern-name">{pattern.name}</span>
                  <div className="pattern-stats">
                    <span className="win-rate">{pattern.winRate}% WR</span>
                    <span className="occurrences">{pattern.occurrences} trades</span>
                    <span className="avg-rr">{pattern.avgRR}:1 RR</span>
                  </div>
                </div>
                <div className="pattern-bar">
                  <div className="bar-fill" style={{ width: `${pattern.winRate}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Model Weights */}
        <div className="lr-section">
          <h3>
            <span className="icon">⚖️</span>
            Pesos dos Modelos
          </h3>
          <div className="weights-list">
            {Object.entries(report.weights).map(([key, data]) => (
              <div key={key} className="weight-item">
                <div className="weight-header">
                  <span className="weight-name">
                    {key === 'smartMoney' && '🎯 Smart Money'}
                    {key === 'technical' && '📈 Technical ML'}
                    {key === 'fundamental' && '📰 Fundamental'}
                    {key === 'correlation' && '🔗 Correlation'}
                  </span>
                  <span className={`weight-trend ${data.trend}`}>
                    {data.trend === 'up' && '↑'}
                    {data.trend === 'down' && '↓'}
                    {data.trend === 'stable' && '→'}
                  </span>
                </div>
                <div className="weight-bar">
                  <div
                    className="bar-fill"
                    style={{ width: `${data.current * 100}%` }}
                  ></div>
                </div>
                <div className="weight-values">
                  <span className="current">{(data.current * 100).toFixed(0)}%</span>
                  <span className="previous">anterior: {(data.previous * 100).toFixed(0)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeframe Performance */}
      <div className="lr-section">
        <h3>
          <span className="icon">⏱️</span>
          Performance por Timeframe
        </h3>
        <div className="tf-performance-grid">
          {Object.entries(report.timeframePerformance).map(([tf, data]) => (
            <div key={tf} className="tf-perf-card">
              <span className="tf-label">{tf}</span>
              <div className="tf-metrics">
                <div className="metric">
                  <span className="metric-value">{data.winRate}%</span>
                  <span className="metric-label">Win Rate</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{data.confidence}%</span>
                  <span className="metric-label">Confiança</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{data.trades}</span>
                  <span className="metric-label">Trades</span>
                </div>
              </div>
              <div className="confidence-bar">
                <div className="bar-fill" style={{ width: `${data.confidence}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Adjustments */}
      <div className="lr-section">
        <h3>
          <span className="icon">🔧</span>
          Ajustes Recentes
        </h3>
        <div className="adjustments-list">
          {report.recentAdjustments.map((adj, i) => (
            <div key={i} className="adjustment-item">
              <div className="adj-date">{adj.date}</div>
              <div className="adj-info">
                <span className="adj-type">{adj.type}</span>
                <span className="adj-detail">{adj.detail}</span>
              </div>
              <div className="adj-impact">{adj.impact}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Losing Patterns (Avoid) */}
      <div className="lr-section warning-section">
        <h3>
          <span className="icon">⚠️</span>
          Padrões a Evitar
        </h3>
        <div className="patterns-list">
          {report.patterns.losing.map((pattern, i) => (
            <div key={i} className="pattern-item losing">
              <div className="pattern-info">
                <span className="pattern-name">{pattern.name}</span>
                <div className="pattern-stats">
                  <span className="win-rate">{pattern.winRate}% WR</span>
                  <span className="occurrences">{pattern.occurrences} trades</span>
                </div>
              </div>
              <div className="pattern-bar losing">
                <div className="bar-fill" style={{ width: `${pattern.winRate}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LearningReport;
