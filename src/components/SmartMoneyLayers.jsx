/**
 * ========================================
 * SMART MONEY LAYERS COMPONENT
 * ========================================
 *
 * Visualização de conceitos Smart Money:
 * - Order Blocks (Bullish/Bearish)
 * - Fair Value Gaps (FVG)
 * - Liquidity Zones
 * - Break of Structure (BOS)
 * - Change of Character (CHoCH)
 * - Premium/Discount Zones
 */

import React, { useState, useEffect } from 'react';
import '../styles/SmartMoneyLayers.css';

function SmartMoneyLayers({ smartMoneyData, currentPrice, timeframe }) {
  const [activeLayer, setActiveLayer] = useState('all');
  const [expandedSection, setExpandedSection] = useState(null);

  if (!smartMoneyData) {
    return (
      <div className="smart-money-layers loading">
        <div className="loading-spinner"></div>
        <p>Carregando dados Smart Money...</p>
      </div>
    );
  }

  const { orderBlocks, fvg, liquidity, structure, alignment } = smartMoneyData;

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const formatPrice = (price) => {
    if (!price) return 'N/A';
    return parseFloat(price).toFixed(5);
  };

  const getStrengthClass = (strength) => {
    if (strength >= 80) return 'strength-high';
    if (strength >= 50) return 'strength-medium';
    return 'strength-low';
  };

  const getBiasClass = (bias) => {
    if (bias === 'BULLISH') return 'bullish';
    if (bias === 'BEARISH') return 'bearish';
    return 'neutral';
  };

  return (
    <div className="smart-money-layers">
      {/* Header */}
      <div className="sml-header">
        <h3>
          <span className="icon">🎯</span>
          Smart Money Analysis
        </h3>
        <span className="timeframe-tag">{timeframe}</span>
      </div>

      {/* Alignment Score */}
      <div className="alignment-section">
        <div className="alignment-score">
          <div className="score-circle">
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path
                className="circle-bg"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={`circle ${getBiasClass(alignment?.bias)}`}
                strokeDasharray={`${alignment?.confidence || 0}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">
                {alignment?.confidence || 0}%
              </text>
            </svg>
          </div>
          <div className="alignment-info">
            <span className={`bias-tag ${getBiasClass(alignment?.bias)}`}>
              {alignment?.bias || 'NEUTRAL'}
            </span>
            <span className="alignment-label">Multi-TF Alignment</span>
          </div>
        </div>
      </div>

      {/* Layer Filters */}
      <div className="layer-filters">
        <button
          className={`filter-btn ${activeLayer === 'all' ? 'active' : ''}`}
          onClick={() => setActiveLayer('all')}
        >
          Todos
        </button>
        <button
          className={`filter-btn ${activeLayer === 'ob' ? 'active' : ''}`}
          onClick={() => setActiveLayer('ob')}
        >
          Order Blocks
        </button>
        <button
          className={`filter-btn ${activeLayer === 'fvg' ? 'active' : ''}`}
          onClick={() => setActiveLayer('fvg')}
        >
          FVG
        </button>
        <button
          className={`filter-btn ${activeLayer === 'liq' ? 'active' : ''}`}
          onClick={() => setActiveLayer('liq')}
        >
          Liquidez
        </button>
      </div>

      {/* Order Blocks Section */}
      {(activeLayer === 'all' || activeLayer === 'ob') && (
        <div className="sml-section">
          <div
            className="section-header"
            onClick={() => toggleSection('orderBlocks')}
          >
            <h4>
              <span className="icon">📦</span>
              Order Blocks
            </h4>
            <span className="toggle-icon">
              {expandedSection === 'orderBlocks' ? '−' : '+'}
            </span>
          </div>

          <div className={`section-content ${expandedSection === 'orderBlocks' ? 'expanded' : ''}`}>
            {/* Bullish OBs */}
            <div className="ob-group bullish">
              <h5>🟢 Bullish Order Blocks</h5>
              {orderBlocks?.bullish?.length > 0 ? (
                <div className="ob-list">
                  {orderBlocks.bullish.slice(0, 5).map((ob, i) => (
                    <div key={i} className="ob-item bullish">
                      <div className="ob-price-range">
                        <span className="price-high">{formatPrice(ob.high)}</span>
                        <span className="price-low">{formatPrice(ob.low)}</span>
                      </div>
                      <div className="ob-info">
                        <span className={`strength ${getStrengthClass(ob.strength)}`}>
                          {ob.strength || 0}%
                        </span>
                        <span className="status">
                          {ob.mitigated ? '✓ Mitigado' : '⏳ Ativo'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">Nenhum OB bullish detectado</p>
              )}
            </div>

            {/* Bearish OBs */}
            <div className="ob-group bearish">
              <h5>🔴 Bearish Order Blocks</h5>
              {orderBlocks?.bearish?.length > 0 ? (
                <div className="ob-list">
                  {orderBlocks.bearish.slice(0, 5).map((ob, i) => (
                    <div key={i} className="ob-item bearish">
                      <div className="ob-price-range">
                        <span className="price-high">{formatPrice(ob.high)}</span>
                        <span className="price-low">{formatPrice(ob.low)}</span>
                      </div>
                      <div className="ob-info">
                        <span className={`strength ${getStrengthClass(ob.strength)}`}>
                          {ob.strength || 0}%
                        </span>
                        <span className="status">
                          {ob.mitigated ? '✓ Mitigado' : '⏳ Ativo'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">Nenhum OB bearish detectado</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fair Value Gaps Section */}
      {(activeLayer === 'all' || activeLayer === 'fvg') && (
        <div className="sml-section">
          <div
            className="section-header"
            onClick={() => toggleSection('fvg')}
          >
            <h4>
              <span className="icon">📊</span>
              Fair Value Gaps
            </h4>
            <span className="toggle-icon">
              {expandedSection === 'fvg' ? '−' : '+'}
            </span>
          </div>

          <div className={`section-content ${expandedSection === 'fvg' ? 'expanded' : ''}`}>
            {/* Bullish FVGs */}
            <div className="fvg-group bullish">
              <h5>🟢 Bullish FVG (Imbalance)</h5>
              {fvg?.bullish?.length > 0 ? (
                <div className="fvg-list">
                  {fvg.bullish.slice(0, 5).map((gap, i) => (
                    <div key={i} className="fvg-item bullish">
                      <div className="fvg-visual">
                        <div className="gap-bar"></div>
                      </div>
                      <div className="fvg-details">
                        <span className="gap-range">
                          {formatPrice(gap.low)} - {formatPrice(gap.high)}
                        </span>
                        <span className="gap-size">
                          Gap: {((gap.high - gap.low) / gap.low * 100).toFixed(3)}%
                        </span>
                      </div>
                      <span className={`fill-status ${gap.filled ? 'filled' : 'unfilled'}`}>
                        {gap.filled ? '✓ Preenchido' : '◯ Aberto'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">Nenhum FVG bullish detectado</p>
              )}
            </div>

            {/* Bearish FVGs */}
            <div className="fvg-group bearish">
              <h5>🔴 Bearish FVG (Imbalance)</h5>
              {fvg?.bearish?.length > 0 ? (
                <div className="fvg-list">
                  {fvg.bearish.slice(0, 5).map((gap, i) => (
                    <div key={i} className="fvg-item bearish">
                      <div className="fvg-visual">
                        <div className="gap-bar"></div>
                      </div>
                      <div className="fvg-details">
                        <span className="gap-range">
                          {formatPrice(gap.low)} - {formatPrice(gap.high)}
                        </span>
                        <span className="gap-size">
                          Gap: {((gap.high - gap.low) / gap.low * 100).toFixed(3)}%
                        </span>
                      </div>
                      <span className={`fill-status ${gap.filled ? 'filled' : 'unfilled'}`}>
                        {gap.filled ? '✓ Preenchido' : '◯ Aberto'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">Nenhum FVG bearish detectado</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Liquidity Section */}
      {(activeLayer === 'all' || activeLayer === 'liq') && (
        <div className="sml-section">
          <div
            className="section-header"
            onClick={() => toggleSection('liquidity')}
          >
            <h4>
              <span className="icon">💧</span>
              Liquidity Zones
            </h4>
            <span className="toggle-icon">
              {expandedSection === 'liquidity' ? '−' : '+'}
            </span>
          </div>

          <div className={`section-content ${expandedSection === 'liquidity' ? 'expanded' : ''}`}>
            {/* Liquidity Above */}
            <div className="liquidity-group above">
              <h5>⬆️ Liquidez Acima (Stops de Sells)</h5>
              {liquidity?.above?.length > 0 ? (
                <div className="liquidity-list">
                  {liquidity.above.slice(0, 5).map((liq, i) => (
                    <div key={i} className="liquidity-item">
                      <div className="liq-price">
                        {formatPrice(liq.price)}
                      </div>
                      <div className="liq-bar-container">
                        <div
                          className="liq-bar above"
                          style={{ width: `${Math.min(liq.strength || 50, 100)}%` }}
                        ></div>
                      </div>
                      <span className="liq-type">{liq.type || 'swing_high'}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">Nenhuma liquidez detectada acima</p>
              )}
            </div>

            {/* Liquidity Below */}
            <div className="liquidity-group below">
              <h5>⬇️ Liquidez Abaixo (Stops de Buys)</h5>
              {liquidity?.below?.length > 0 ? (
                <div className="liquidity-list">
                  {liquidity.below.slice(0, 5).map((liq, i) => (
                    <div key={i} className="liquidity-item">
                      <div className="liq-price">
                        {formatPrice(liq.price)}
                      </div>
                      <div className="liq-bar-container">
                        <div
                          className="liq-bar below"
                          style={{ width: `${Math.min(liq.strength || 50, 100)}%` }}
                        ></div>
                      </div>
                      <span className="liq-type">{liq.type || 'swing_low'}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">Nenhuma liquidez detectada abaixo</p>
              )}
            </div>

            {/* Sweep Detection */}
            {liquidity?.sweeps?.length > 0 && (
              <div className="sweeps-section">
                <h5>🎯 Sweeps Detectados</h5>
                <div className="sweeps-list">
                  {liquidity.sweeps.map((sweep, i) => (
                    <div key={i} className={`sweep-item ${sweep.type}`}>
                      <span className="sweep-icon">
                        {sweep.type === 'bullish_sweep' ? '🟢' : '🔴'}
                      </span>
                      <span className="sweep-price">{formatPrice(sweep.price)}</span>
                      <span className="sweep-type">
                        {sweep.type === 'bullish_sweep' ? 'Bullish Sweep' : 'Bearish Sweep'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Market Structure */}
      <div className="sml-section structure-section">
        <div className="section-header">
          <h4>
            <span className="icon">📈</span>
            Market Structure
          </h4>
        </div>

        <div className="structure-grid">
          <div className="structure-item">
            <span className="structure-label">Tendência</span>
            <span className={`structure-value ${getBiasClass(structure?.trend)}`}>
              {structure?.trend || 'N/A'}
            </span>
          </div>
          <div className="structure-item">
            <span className="structure-label">Fase</span>
            <span className="structure-value">
              {structure?.phase || 'N/A'}
            </span>
          </div>
          <div className="structure-item">
            <span className="structure-label">Último BOS</span>
            <span className={`structure-value ${structure?.lastBOS?.type === 'bullish' ? 'bullish' : 'bearish'}`}>
              {structure?.lastBOS ? formatPrice(structure.lastBOS.price) : 'N/A'}
            </span>
          </div>
          <div className="structure-item">
            <span className="structure-label">Último CHoCH</span>
            <span className={`structure-value ${structure?.lastCHoCH?.type === 'bullish' ? 'bullish' : 'bearish'}`}>
              {structure?.lastCHoCH ? formatPrice(structure.lastCHoCH.price) : 'N/A'}
            </span>
          </div>
        </div>
      </div>

      {/* Premium/Discount Zone */}
      <div className="premium-discount">
        <div className="pd-label">Zona Atual</div>
        <div className="pd-bar">
          <div className="pd-premium">PREMIUM</div>
          <div
            className="pd-indicator"
            style={{
              left: `${Math.min(Math.max(((currentPrice - (structure?.rangeLow || currentPrice * 0.99)) / ((structure?.rangeHigh || currentPrice * 1.01) - (structure?.rangeLow || currentPrice * 0.99))) * 100, 0), 100)}%`
            }}
          >
            <span className="pd-price">{formatPrice(currentPrice)}</span>
          </div>
          <div className="pd-discount">DISCOUNT</div>
        </div>
        <div className="pd-range">
          <span>{formatPrice(structure?.rangeLow || currentPrice * 0.99)}</span>
          <span>Equilibrium</span>
          <span>{formatPrice(structure?.rangeHigh || currentPrice * 1.01)}</span>
        </div>
      </div>
    </div>
  );
}

export default SmartMoneyLayers;
