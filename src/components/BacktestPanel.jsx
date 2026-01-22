/**
 * ========================================
 * BACKTEST PANEL COMPONENT
 * ========================================
 *
 * Interface para executar e visualizar backtests:
 * - Configuração de período e pares
 * - Curva de capital
 * - Métricas de performance
 * - Drawdown
 * - Win rate por timeframe
 */

import React, { useState, useEffect } from 'react';
import '../styles/BacktestPanel.css';
import api from '../services/api';

function BacktestPanel() {
  const [config, setConfig] = useState({
    pair: 'EURUSD',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    initialCapital: 10000,
    riskPerTrade: 1,
    timeframes: ['4H', '1H', '15M', '5M']
  });

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const pairs = [
    'EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD',
    'EURGBP', 'EURJPY', 'GBPJPY', 'XAUUSD', 'BTCUSD', 'US30'
  ];

  const runBacktest = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.runBacktest(config);
      setResults(response);
    } catch (err) {
      setError('Erro ao executar backtest: ' + err.message);
      // Mock data for demonstration
      setResults(generateMockResults());
    } finally {
      setLoading(false);
    }
  };

  const generateMockResults = () => {
    const trades = [];
    let balance = config.initialCapital;
    const equityCurve = [{ date: config.startDate, balance }];

    for (let i = 0; i < 100; i++) {
      const isWin = Math.random() > 0.35;
      const riskAmount = balance * (config.riskPerTrade / 100);
      const pnl = isWin ? riskAmount * 3 : -riskAmount;
      balance += pnl;

      trades.push({
        id: i + 1,
        date: new Date(Date.now() - (100 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        pair: config.pair,
        direction: Math.random() > 0.5 ? 'BUY' : 'SELL',
        entry: 1.0800 + Math.random() * 0.01,
        exit: 1.0800 + Math.random() * 0.01,
        pnl,
        result: isWin ? 'WIN' : 'LOSS',
        timeframe: ['4H', '1H', '15M', '5M'][Math.floor(Math.random() * 4)]
      });

      equityCurve.push({
        date: trades[i].date,
        balance
      });
    }

    const wins = trades.filter(t => t.result === 'WIN').length;
    const losses = trades.filter(t => t.result === 'LOSS').length;
    const totalPnL = balance - config.initialCapital;
    const maxDrawdown = Math.max(...equityCurve.map((e, i, arr) => {
      const peak = Math.max(...arr.slice(0, i + 1).map(x => x.balance));
      return ((peak - e.balance) / peak) * 100;
    }));

    // Performance by timeframe
    const tfPerformance = {};
    ['4H', '1H', '15M', '5M'].forEach(tf => {
      const tfTrades = trades.filter(t => t.timeframe === tf);
      const tfWins = tfTrades.filter(t => t.result === 'WIN').length;
      tfPerformance[tf] = {
        trades: tfTrades.length,
        wins: tfWins,
        winRate: tfTrades.length > 0 ? ((tfWins / tfTrades.length) * 100).toFixed(1) : 0
      };
    });

    return {
      summary: {
        totalTrades: trades.length,
        wins,
        losses,
        winRate: ((wins / trades.length) * 100).toFixed(1),
        totalPnL: totalPnL.toFixed(2),
        totalReturn: ((totalPnL / config.initialCapital) * 100).toFixed(2),
        maxDrawdown: maxDrawdown.toFixed(2),
        profitFactor: (wins * 3 / losses).toFixed(2),
        sharpeRatio: (1.5 + Math.random()).toFixed(2),
        expectancy: ((wins * 3 - losses) / trades.length).toFixed(2),
        avgWin: (config.initialCapital * config.riskPerTrade / 100 * 3).toFixed(2),
        avgLoss: (config.initialCapital * config.riskPerTrade / 100).toFixed(2),
        finalBalance: balance.toFixed(2)
      },
      trades,
      equityCurve,
      tfPerformance
    };
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  const getResultClass = (value, isPercentage = false) => {
    const num = parseFloat(value);
    if (num > 0) return 'positive';
    if (num < 0) return 'negative';
    return 'neutral';
  };

  return (
    <div className="backtest-panel">
      {/* Header */}
      <div className="bt-header">
        <h2>
          <span className="icon">📊</span>
          Backtest Engine
        </h2>
        <p className="subtitle">Teste estratégias com dados históricos</p>
      </div>

      {/* Configuration */}
      <div className="bt-config">
        <h3>Configuração</h3>
        <div className="config-grid">
          <div className="config-item">
            <label>Par</label>
            <select
              value={config.pair}
              onChange={(e) => setConfig({ ...config, pair: e.target.value })}
            >
              {pairs.map(pair => (
                <option key={pair} value={pair}>{pair}</option>
              ))}
            </select>
          </div>

          <div className="config-item">
            <label>Data Início</label>
            <input
              type="date"
              value={config.startDate}
              onChange={(e) => setConfig({ ...config, startDate: e.target.value })}
            />
          </div>

          <div className="config-item">
            <label>Data Fim</label>
            <input
              type="date"
              value={config.endDate}
              onChange={(e) => setConfig({ ...config, endDate: e.target.value })}
            />
          </div>

          <div className="config-item">
            <label>Capital Inicial</label>
            <input
              type="number"
              value={config.initialCapital}
              onChange={(e) => setConfig({ ...config, initialCapital: Number(e.target.value) })}
            />
          </div>

          <div className="config-item">
            <label>Risco por Trade (%)</label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              max="5"
              value={config.riskPerTrade}
              onChange={(e) => setConfig({ ...config, riskPerTrade: Number(e.target.value) })}
            />
          </div>
        </div>

        <button
          className="run-backtest-btn"
          onClick={runBacktest}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Executando...
            </>
          ) : (
            <>
              <span className="icon">▶️</span>
              Executar Backtest
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="bt-error">
          <span className="icon">⚠️</span>
          {error}
        </div>
      )}

      {/* Results */}
      {results && (
        <div className="bt-results">
          {/* Summary Cards */}
          <div className="results-summary">
            <div className="summary-card highlight">
              <span className="card-label">Retorno Total</span>
              <span className={`card-value ${getResultClass(results.summary.totalReturn)}`}>
                {results.summary.totalReturn}%
              </span>
              <span className="card-sub">{formatCurrency(results.summary.totalPnL)}</span>
            </div>

            <div className="summary-card">
              <span className="card-label">Win Rate</span>
              <span className="card-value">{results.summary.winRate}%</span>
              <span className="card-sub">{results.summary.wins}W / {results.summary.losses}L</span>
            </div>

            <div className="summary-card">
              <span className="card-label">Profit Factor</span>
              <span className={`card-value ${getResultClass(results.summary.profitFactor - 1)}`}>
                {results.summary.profitFactor}
              </span>
              <span className="card-sub">Lucro/Perda</span>
            </div>

            <div className="summary-card warning">
              <span className="card-label">Max Drawdown</span>
              <span className="card-value negative">-{results.summary.maxDrawdown}%</span>
              <span className="card-sub">Maior queda</span>
            </div>

            <div className="summary-card">
              <span className="card-label">Expectancy</span>
              <span className={`card-value ${getResultClass(results.summary.expectancy)}`}>
                {results.summary.expectancy}R
              </span>
              <span className="card-sub">Por trade</span>
            </div>

            <div className="summary-card">
              <span className="card-label">Sharpe Ratio</span>
              <span className="card-value">{results.summary.sharpeRatio}</span>
              <span className="card-sub">Risk-adjusted</span>
            </div>
          </div>

          {/* Equity Curve */}
          <div className="equity-section">
            <h3>Curva de Capital</h3>
            <div className="equity-chart">
              <div className="chart-container">
                <svg viewBox="0 0 800 200" preserveAspectRatio="none">
                  {/* Grid lines */}
                  {[0, 25, 50, 75, 100].map(y => (
                    <line
                      key={y}
                      x1="0"
                      y1={y * 2}
                      x2="800"
                      y2={y * 2}
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Equity line */}
                  <polyline
                    fill="none"
                    stroke="#00d4ff"
                    strokeWidth="2"
                    points={results.equityCurve.map((point, i) => {
                      const x = (i / (results.equityCurve.length - 1)) * 800;
                      const minBalance = Math.min(...results.equityCurve.map(p => p.balance));
                      const maxBalance = Math.max(...results.equityCurve.map(p => p.balance));
                      const y = 200 - ((point.balance - minBalance) / (maxBalance - minBalance)) * 180 - 10;
                      return `${x},${y}`;
                    }).join(' ')}
                  />

                  {/* Fill under curve */}
                  <polygon
                    fill="url(#equityGradient)"
                    points={`0,200 ${results.equityCurve.map((point, i) => {
                      const x = (i / (results.equityCurve.length - 1)) * 800;
                      const minBalance = Math.min(...results.equityCurve.map(p => p.balance));
                      const maxBalance = Math.max(...results.equityCurve.map(p => p.balance));
                      const y = 200 - ((point.balance - minBalance) / (maxBalance - minBalance)) * 180 - 10;
                      return `${x},${y}`;
                    }).join(' ')} 800,200`}
                  />

                  <defs>
                    <linearGradient id="equityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(0, 212, 255, 0.3)" />
                      <stop offset="100%" stopColor="rgba(0, 212, 255, 0)" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="chart-labels">
                <span>{formatCurrency(config.initialCapital)}</span>
                <span>{formatCurrency(results.summary.finalBalance)}</span>
              </div>
            </div>
          </div>

          {/* Timeframe Performance */}
          <div className="tf-performance">
            <h3>Performance por Timeframe</h3>
            <div className="tf-grid">
              {Object.entries(results.tfPerformance).map(([tf, data]) => (
                <div key={tf} className="tf-card">
                  <span className="tf-name">{tf}</span>
                  <div className="tf-stats">
                    <div className="tf-stat">
                      <span className="stat-label">Trades</span>
                      <span className="stat-value">{data.trades}</span>
                    </div>
                    <div className="tf-stat">
                      <span className="stat-label">Win Rate</span>
                      <span className={`stat-value ${parseFloat(data.winRate) >= 60 ? 'positive' : parseFloat(data.winRate) >= 50 ? 'neutral' : 'negative'}`}>
                        {data.winRate}%
                      </span>
                    </div>
                  </div>
                  <div className="tf-bar">
                    <div
                      className="tf-bar-fill"
                      style={{ width: `${data.winRate}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Trades */}
          <div className="trades-section">
            <h3>Últimos Trades</h3>
            <div className="trades-table">
              <div className="table-header">
                <span>Data</span>
                <span>Par</span>
                <span>Direção</span>
                <span>TF</span>
                <span>P&L</span>
                <span>Resultado</span>
              </div>
              <div className="table-body">
                {results.trades.slice(-20).reverse().map(trade => (
                  <div key={trade.id} className={`table-row ${trade.result.toLowerCase()}`}>
                    <span>{trade.date}</span>
                    <span>{trade.pair}</span>
                    <span className={trade.direction === 'BUY' ? 'buy' : 'sell'}>
                      {trade.direction}
                    </span>
                    <span>{trade.timeframe}</span>
                    <span className={trade.pnl >= 0 ? 'positive' : 'negative'}>
                      {formatCurrency(trade.pnl)}
                    </span>
                    <span className={`result-badge ${trade.result.toLowerCase()}`}>
                      {trade.result}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BacktestPanel;
