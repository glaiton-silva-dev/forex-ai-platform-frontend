/**
 * ========================================
 * TRADE PANEL - Painel Lateral de Trade
 * ========================================
 *
 * Exibe detalhes da análise e setup de trade
 */

import React from 'react';
import '../styles/TradePanel.css';

function TradePanel({ analysis }) {
  if (!analysis || !analysis.decision) {
    return null;
  }

  const { decision, pair } = analysis;
  const approved = decision.approved || decision.signal === 'TRADE_APPROVED';

  return (
    <div className="trade-panel">
      {/* Status */}
      <div className={`trade-status ${approved ? 'approved' : 'rejected'}`}>
        <div className="status-icon">
          {approved ? '✅' : '❌'}
        </div>
        <div className="status-text">
          <h2>{approved ? 'TRADE APROVADO' : 'NÃO OPERAR'}</h2>
          <p className="pair-name">{pair}</p>
        </div>
      </div>

      {/* Trade Setup (se aprovado) */}
      {approved && decision.setup && (
        <div className="trade-setup">
          <h3>Setup de Trade</h3>

          <div className="setup-item">
            <span className="label">Direção</span>
            <span className={`value direction ${decision.direction.toLowerCase()}`}>
              {decision.direction === 'BUY' ? '🟢 BUY' : '🔴 SELL'}
            </span>
          </div>

          <div className="setup-item">
            <span className="label">Tipo de Ordem</span>
            <span className="value">{decision.setup.orderType}</span>
          </div>

          <div className="setup-item">
            <span className="label">Entrada</span>
            <span className="value price">{decision.setup.entry}</span>
          </div>

          <div className="setup-item">
            <span className="label">Stop Loss</span>
            <span className="value price">{decision.setup.stopLoss}</span>
          </div>

          <div className="setup-item">
            <span className="label">Take Profit</span>
            <span className="value price">{decision.setup.takeProfit}</span>
          </div>

          <div className="setup-item highlighted">
            <span className="label">Risk/Reward</span>
            <span className="value rr">{decision.setup.riskReward}:1</span>
          </div>

          <div className="setup-item">
            <span className="label">Stop Loss %</span>
            <span className="value">{decision.setup.stopLossPercent}%</span>
          </div>
        </div>
      )}

      {/* Probabilidade */}
      {approved && decision.probability && (
        <div className="probability-section">
          <h3>Probabilidade</h3>

          <div className="prob-item">
            <span className="label">Geral</span>
            <div className="prob-bar-container">
              <div
                className="prob-bar"
                style={{ width: `${decision.probability.overall}%` }}
              ></div>
              <span className="prob-value">{decision.probability.overall}%</span>
            </div>
          </div>

          <div className="prob-item">
            <span className="label">Técnica (ML)</span>
            <div className="prob-bar-container">
              <div
                className="prob-bar technical"
                style={{ width: `${decision.probability.technical}%` }}
              ></div>
              <span className="prob-value">{decision.probability.technical}%</span>
            </div>
          </div>

          <div className="prob-item">
            <span className="label">Smart Money</span>
            <div className="prob-bar-container">
              <div
                className="prob-bar smartmoney"
                style={{ width: `${decision.probability.smartMoney}%` }}
              ></div>
              <span className="prob-value">{decision.probability.smartMoney}%</span>
            </div>
          </div>

          <div className="prob-item">
            <span className="label">Fundamental</span>
            <div className="prob-bar-container">
              <div
                className="prob-bar fundamental"
                style={{ width: `${decision.probability.fundamental}%` }}
              ></div>
              <span className="prob-value">{decision.probability.fundamental}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Justificativa */}
      {approved && decision.justification && (
        <div className="justification-section">
          <h3>Justificativa</h3>
          <pre className="justification-text">{decision.justification}</pre>
        </div>
      )}

      {/* Avisos */}
      {approved && decision.warnings && decision.warnings.length > 0 && (
        <div className="warnings-section">
          <h3>⚠️ Avisos</h3>
          {decision.warnings.map((warning, idx) => (
            <div key={idx} className="warning-item">
              <span className="warning-type">[{warning.type}]</span>
              <span className="warning-message">{warning.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Motivo da Rejeição */}
      {!approved && decision.reason && (
        <div className="rejection-section">
          <h3>Motivo</h3>
          <p className="rejection-reason">{decision.reason}</p>

          {decision.failedCriteria && decision.failedCriteria.length > 0 && (
            <div className="failed-criteria">
              <h4>Critérios Não Atendidos:</h4>
              <ul>
                {decision.failedCriteria.map((criterion, idx) => (
                  <li key={idx}>{formatCriterion(criterion)}</li>
                ))}
              </ul>
            </div>
          )}

          {decision.recommendations && decision.recommendations.length > 0 && (
            <div className="recommendations">
              <h4>Recomendações:</h4>
              <ul>
                {decision.recommendations.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Critérios (expandido) */}
      {decision.criteria && (
        <details className="criteria-details">
          <summary>Ver Critérios Detalhados</summary>
          <div className="criteria-grid">
            {Object.entries(decision.criteria).map(([key, value]) => (
              <div key={key} className="criterion-item">
                <span className={`criterion-icon ${value ? 'passed' : 'failed'}`}>
                  {value ? '✓' : '✗'}
                </span>
                <span className="criterion-name">{formatCriterion(key)}</span>
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

// Helper para formatar nomes de critérios
function formatCriterion(criterion) {
  const map = {
    'tf4H_1H_aligned': 'Alinhamento 4H e 1H',
    'tf15M_confirmation': 'Confirmação 15M',
    'tf5M_entry': 'Entrada 5M válida',
    'smartMoneyConfirms': 'Smart Money confirma',
    'mlProbabilityOk': 'Probabilidade ML adequada',
    'fundamentalNotAgainst': 'Fundamental não contra',
    'correlationAligned': 'Correlação alinhada',
    'stopLossValid': 'Stop Loss válido',
    'riskRewardOk': 'Risk/Reward 3:1+'
  };

  return map[criterion] || criterion;
}

export default TradePanel;
