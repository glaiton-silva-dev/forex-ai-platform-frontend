/**
 * ========================================
 * HEATMAP LIQUIDITY COMPONENT
 * ========================================
 *
 * Visualizacao de mapa de calor de liquidez:
 * - Zonas de alta liquidez
 * - Buy/Sell pressure
 * - Stop loss clusters
 * - Order flow visualization
 */

import React, { useState, useEffect } from 'react';
import '../styles/HeatmapLiquidity.css';

function HeatmapLiquidity({ pair, currentPrice, liquidityData }) {
  const [viewMode, setViewMode] = useState('heatmap'); // 'heatmap', 'levels', 'flow'
  const [priceRange, setPriceRange] = useState({ high: 0, low: 0 });

  useEffect(() => {
    if (currentPrice) {
      const range = currentPrice * 0.02; // 2% range
      setPriceRange({
        high: currentPrice + range,
        low: currentPrice - range
      });
    }
  }, [currentPrice]);

  // Generate mock liquidity data if not provided
  const generateLiquidityLevels = () => {
    if (liquidityData?.levels) return liquidityData.levels;

    const levels = [];
    const basePrice = currentPrice || 1.0850;

    for (let i = 0; i < 20; i++) {
      const offset = (i - 10) * (basePrice * 0.002);
      const price = basePrice + offset;
      const buyLiquidity = Math.random() * 100;
      const sellLiquidity = Math.random() * 100;

      levels.push({
        price,
        buyLiquidity,
        sellLiquidity,
        totalLiquidity: buyLiquidity + sellLiquidity,
        type: buyLiquidity > sellLiquidity ? 'buy_zone' : 'sell_zone'
      });
    }

    return levels.sort((a, b) => b.price - a.price);
  };

  const levels = generateLiquidityLevels();

  const formatPrice = (price) => {
    if (!price) return 'N/A';
    return parseFloat(price).toFixed(5);
  };

  const getHeatColor = (intensity, type) => {
    const alpha = Math.min(intensity / 100, 1);
    if (type === 'buy') {
      return `rgba(38, 166, 154, ${alpha})`;
    }
    return `rgba(239, 83, 80, ${alpha})`;
  };

  const getBarWidth = (value) => {
    const maxValue = Math.max(...levels.map(l => l.totalLiquidity));
    return `${(value / maxValue) * 100}%`;
  };

  return (
    <div className="heatmap-liquidity">
      {/* Header */}
      <div className="hl-header">
        <h3>
          <span className="icon">🔥</span>
          Liquidity Heatmap
        </h3>
        <div className="view-modes">
          <button
            className={viewMode === 'heatmap' ? 'active' : ''}
            onClick={() => setViewMode('heatmap')}
          >
            Heatmap
          </button>
          <button
            className={viewMode === 'levels' ? 'active' : ''}
            onClick={() => setViewMode('levels')}
          >
            Levels
          </button>
          <button
            className={viewMode === 'flow' ? 'active' : ''}
            onClick={() => setViewMode('flow')}
          >
            Flow
          </button>
        </div>
      </div>

      {/* Current Price Indicator */}
      <div className="current-price-section">
        <span className="label">Preco Atual</span>
        <span className="price">{formatPrice(currentPrice)}</span>
        <span className="pair">{pair}</span>
      </div>

      {/* Heatmap View */}
      {viewMode === 'heatmap' && (
        <div className="heatmap-container">
          <div className="heatmap-grid">
            {levels.map((level, i) => {
              const isCurrentPrice = currentPrice &&
                Math.abs(level.price - currentPrice) < (currentPrice * 0.0005);

              return (
                <div
                  key={i}
                  className={`heatmap-row ${isCurrentPrice ? 'current' : ''}`}
                >
                  <div className="price-label">{formatPrice(level.price)}</div>
                  <div className="heatmap-bars">
                    <div
                      className="buy-bar"
                      style={{
                        width: getBarWidth(level.buyLiquidity),
                        background: getHeatColor(level.buyLiquidity, 'buy')
                      }}
                    >
                      <span className="bar-value">{level.buyLiquidity.toFixed(0)}</span>
                    </div>
                    <div
                      className="sell-bar"
                      style={{
                        width: getBarWidth(level.sellLiquidity),
                        background: getHeatColor(level.sellLiquidity, 'sell')
                      }}
                    >
                      <span className="bar-value">{level.sellLiquidity.toFixed(0)}</span>
                    </div>
                  </div>
                  <div className={`zone-indicator ${level.type}`}>
                    {level.type === 'buy_zone' ? '▲' : '▼'}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="heatmap-legend">
            <div className="legend-item">
              <span className="legend-color buy"></span>
              <span>Buy Liquidity</span>
            </div>
            <div className="legend-item">
              <span className="legend-color sell"></span>
              <span>Sell Liquidity</span>
            </div>
          </div>
        </div>
      )}

      {/* Levels View */}
      {viewMode === 'levels' && (
        <div className="levels-container">
          <div className="levels-section">
            <h4>
              <span className="icon">🟢</span>
              Support Zones (Buy Liquidity)
            </h4>
            <div className="levels-list">
              {levels
                .filter(l => l.type === 'buy_zone')
                .slice(0, 5)
                .map((level, i) => (
                  <div key={i} className="level-item support">
                    <div className="level-price">{formatPrice(level.price)}</div>
                    <div className="level-strength">
                      <div
                        className="strength-bar"
                        style={{ width: `${level.buyLiquidity}%` }}
                      ></div>
                    </div>
                    <div className="level-value">{level.buyLiquidity.toFixed(0)}%</div>
                  </div>
                ))}
            </div>
          </div>

          <div className="levels-section">
            <h4>
              <span className="icon">🔴</span>
              Resistance Zones (Sell Liquidity)
            </h4>
            <div className="levels-list">
              {levels
                .filter(l => l.type === 'sell_zone')
                .slice(0, 5)
                .map((level, i) => (
                  <div key={i} className="level-item resistance">
                    <div className="level-price">{formatPrice(level.price)}</div>
                    <div className="level-strength">
                      <div
                        className="strength-bar"
                        style={{ width: `${level.sellLiquidity}%` }}
                      ></div>
                    </div>
                    <div className="level-value">{level.sellLiquidity.toFixed(0)}%</div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Order Flow View */}
      {viewMode === 'flow' && (
        <div className="flow-container">
          <div className="flow-summary">
            <div className="flow-metric buy">
              <span className="metric-label">Buy Pressure</span>
              <span className="metric-value">
                {(levels.reduce((sum, l) => sum + l.buyLiquidity, 0) / levels.length).toFixed(1)}%
              </span>
              <div className="metric-bar">
                <div
                  className="bar-fill"
                  style={{
                    width: `${levels.reduce((sum, l) => sum + l.buyLiquidity, 0) / levels.length}%`
                  }}
                ></div>
              </div>
            </div>

            <div className="flow-metric sell">
              <span className="metric-label">Sell Pressure</span>
              <span className="metric-value">
                {(levels.reduce((sum, l) => sum + l.sellLiquidity, 0) / levels.length).toFixed(1)}%
              </span>
              <div className="metric-bar">
                <div
                  className="bar-fill"
                  style={{
                    width: `${levels.reduce((sum, l) => sum + l.sellLiquidity, 0) / levels.length}%`
                  }}
                ></div>
              </div>
            </div>
          </div>

          <div className="flow-delta">
            <span className="delta-label">Delta (Buy - Sell)</span>
            <span className={`delta-value ${
              levels.reduce((sum, l) => sum + l.buyLiquidity - l.sellLiquidity, 0) > 0
                ? 'positive' : 'negative'
            }`}>
              {levels.reduce((sum, l) => sum + l.buyLiquidity - l.sellLiquidity, 0).toFixed(1)}
            </span>
          </div>

          <div className="flow-bias">
            <span className="bias-label">Order Flow Bias</span>
            <span className={`bias-tag ${
              levels.reduce((sum, l) => sum + l.buyLiquidity - l.sellLiquidity, 0) > 0
                ? 'bullish' : 'bearish'
            }`}>
              {levels.reduce((sum, l) => sum + l.buyLiquidity - l.sellLiquidity, 0) > 0
                ? 'BULLISH' : 'BEARISH'}
            </span>
          </div>

          <div className="absorption-zones">
            <h4>Zonas de Absorcao</h4>
            <div className="absorption-list">
              {levels
                .filter(l => l.totalLiquidity > 120)
                .slice(0, 3)
                .map((level, i) => (
                  <div key={i} className="absorption-item">
                    <span className="absorption-price">{formatPrice(level.price)}</span>
                    <span className="absorption-type">
                      {level.type === 'buy_zone' ? 'Buy Absorption' : 'Sell Absorption'}
                    </span>
                    <span className="absorption-strength">
                      {level.totalLiquidity.toFixed(0)}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Stop Clusters */}
      <div className="stop-clusters">
        <h4>
          <span className="icon">🎯</span>
          Stop Loss Clusters
        </h4>
        <div className="clusters-grid">
          <div className="cluster above">
            <span className="cluster-label">Stops Acima</span>
            <span className="cluster-price">
              {formatPrice(currentPrice ? currentPrice * 1.005 : 0)}
            </span>
            <span className="cluster-strength">High</span>
          </div>
          <div className="cluster below">
            <span className="cluster-label">Stops Abaixo</span>
            <span className="cluster-price">
              {formatPrice(currentPrice ? currentPrice * 0.995 : 0)}
            </span>
            <span className="cluster-strength">Medium</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeatmapLiquidity;
