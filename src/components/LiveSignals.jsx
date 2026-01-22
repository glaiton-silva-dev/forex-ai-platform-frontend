/**
 * ========================================
 * LIVE SIGNALS - Sinais ao Vivo
 * ========================================
 *
 * Mostra sinais de trading em tempo real
 */

import React, { useState, useEffect } from 'react';
import '../styles/LiveSignals.css';
import api from '../services/api';

function LiveSignals({ onPairSelect }) {
  const [liveData, setLiveData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('approved'); // 'all', 'approved', 'rejected' - Começa em aprovados

  useEffect(() => {
    loadLiveSignals();

    // Atualiza a cada 30 segundos
    const interval = setInterval(() => {
      loadLiveSignals();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const loadLiveSignals = async () => {
    try {
      const data = await api.getLiveSignals();
      console.log('📊 Live Signals recebidos:', data);
      console.log('📊 Total de sinais:', data.signals?.length);
      console.log('📊 Primeiro sinal:', data.signals?.[0]);
      setLiveData(data);
      setLoading(false);
    } catch (error) {
      console.error('❌ Erro ao carregar sinais ao vivo:', error);
      setLoading(false);
    }
  };

  const getFilteredSignals = () => {
    if (!liveData || !liveData.signals) {
      console.log('⚠️ Nenhum dado de sinais disponível');
      return [];
    }

    console.log(`🔍 Filtrando sinais - Filter: ${filter}, Total: ${liveData.signals.length}`);

    if (filter === 'approved') {
      const approved = liveData.signals.filter(s => s.approved);
      console.log(`✅ Sinais aprovados: ${approved.length}`);
      return approved;
    } else if (filter === 'rejected') {
      const rejected = liveData.signals.filter(s => !s.approved);
      console.log(`❌ Sinais rejeitados: ${rejected.length}`);
      return rejected;
    }

    console.log(`📋 Todos os sinais: ${liveData.signals.length}`);
    return liveData.signals;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  const getDirectionIcon = (direction) => {
    if (direction === 'BUY') return '🟢';
    if (direction === 'SELL') return '🔴';
    return '⚪';
  };

  const getDirectionColor = (direction) => {
    if (direction === 'BUY') return '#26a69a';
    if (direction === 'SELL') return '#ef5350';
    return '#9e9e9e';
  };

  if (loading) {
    return (
      <div className="live-signals">
        <div className="live-header">
          <h3>🔴 Live Signals</h3>
        </div>
        <div className="live-loading">
          <div className="spinner"></div>
          <p>Carregando sinais ao vivo...</p>
        </div>
      </div>
    );
  }

  if (!liveData) {
    return (
      <div className="live-signals">
        <div className="live-header">
          <h3>🔴 Live Signals</h3>
        </div>
        <div className="live-error">
          <p>Erro ao carregar sinais</p>
          <button onClick={loadLiveSignals}>Tentar novamente</button>
        </div>
      </div>
    );
  }

  const filteredSignals = getFilteredSignals();
  const approvedCount = liveData.signals?.filter(s => s.approved).length || 0;
  const rejectedCount = liveData.signals?.filter(s => !s.approved).length || 0;

  return (
    <div className="live-signals">
      <div className="live-header">
        <div className="live-title">
          <div className="live-indicator"></div>
          <h3>Live Signals</h3>
          <span className="live-status">
            {liveData.isRunning ? 'Rodando' : 'Parado'}
          </span>
        </div>
        <button className="refresh-button" onClick={loadLiveSignals}>
          🔄
        </button>
      </div>

      <div className="live-stats">
        <div className="stat">
          <span className="stat-label">Total</span>
          <span className="stat-value">{liveData.totalPairs}</span>
        </div>
        <div className="stat stat-approved">
          <span className="stat-label">Aprovados</span>
          <span className="stat-value">{approvedCount}</span>
        </div>
        <div className="stat stat-rejected">
          <span className="stat-label">Rejeitados</span>
          <span className="stat-value">{rejectedCount}</span>
        </div>
      </div>

      <div className="live-filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Todos
        </button>
        <button
          className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}
          onClick={() => setFilter('approved')}
        >
          Aprovados
        </button>
        <button
          className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`}
          onClick={() => setFilter('rejected')}
        >
          Rejeitados
        </button>
      </div>

      <div className="signals-list">
        {filteredSignals.length === 0 ? (
          <div className="no-signals">
            <p>Nenhum sinal encontrado</p>
          </div>
        ) : (
          filteredSignals.map(signal => (
            <div
              key={signal.pair}
              className={`signal-card ${signal.approved ? 'approved' : 'rejected'}`}
              onClick={() => onPairSelect && onPairSelect(signal.pair)}
            >
              <div className="signal-header">
                <div className="signal-pair">
                  <span className="pair-name">{signal.pair}</span>
                  {signal.approved && (
                    <span className="approved-badge">✓ Aprovado</span>
                  )}
                </div>
                <div className="signal-time">{formatTime(signal.timestamp)}</div>
              </div>

              {signal.approved && (
                <div className="signal-trade">
                  <div className="trade-direction" style={{ color: getDirectionColor(signal.direction) }}>
                    {getDirectionIcon(signal.direction)} {signal.direction}
                  </div>
                  <div className="trade-details">
                    <div className="trade-item">
                      <span className="label">Entry:</span>
                      <span className="value">{signal.entry ? parseFloat(signal.entry).toFixed(5) : 'N/A'}</span>
                    </div>
                    <div className="trade-item">
                      <span className="label">SL:</span>
                      <span className="value">{signal.stopLoss ? parseFloat(signal.stopLoss).toFixed(5) : 'N/A'}</span>
                    </div>
                    <div className="trade-item">
                      <span className="label">TP:</span>
                      <span className="value">{signal.takeProfit ? parseFloat(signal.takeProfit).toFixed(5) : 'N/A'}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="signal-metrics">
                <div className="metric">
                  <span className="metric-label">Score</span>
                  <span className="metric-value score">{signal.score}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Smart Money</span>
                  <span className="metric-value">{signal.confidence}%</span>
                </div>
                <div className="metric">
                  <span className="metric-label">ML</span>
                  <span className="metric-value">{signal.mlProbability}%</span>
                </div>
              </div>

              {!signal.approved && signal.reasoning && (
                <div className="signal-reason">
                  <small>{signal.reasoning}</small>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="live-footer">
        <small>
          Atualização automática a cada 30s
        </small>
      </div>
    </div>
  );
}

export default LiveSignals;
