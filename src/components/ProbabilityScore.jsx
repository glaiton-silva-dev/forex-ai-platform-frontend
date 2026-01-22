/**
 * ========================================
 * PROBABILITY SCORE COMPONENT
 * ========================================
 *
 * Análise probabilística avançada:
 * - Score geral do trade
 * - Breakdown por categoria
 * - Fatores positivos/negativos
 * - Recomendação final
 */

import React, { useState, useEffect } from 'react';
import '../styles/ProbabilityScore.css';

function ProbabilityScore({ analysis, pair, timeframe }) {
  const [scoreData, setScoreData] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    if (analysis) {
      calculateScore(analysis);
    } else {
      // Mock data for demonstration
      setScoreData(generateMockScore());
    }
  }, [analysis, pair, timeframe]);

  useEffect(() => {
    if (scoreData) {
      // Animate score from 0 to final value
      const target = scoreData.totalScore;
      const duration = 1500;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // Ease out cubic
        setAnimatedScore(Math.round(target * eased));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      animate();
    }
  }, [scoreData]);

  const calculateScore = (data) => {
    // Calculate scores from real analysis data
    const smartMoneyScore = calculateSmartMoneyScore(data.smartMoney);
    const technicalScore = calculateTechnicalScore(data.technical);
    const fundamentalScore = calculateFundamentalScore(data.fundamental);
    const correlationScore = calculateCorrelationScore(data.correlation);

    const weights = {
      smartMoney: 0.35,
      technical: 0.25,
      fundamental: 0.20,
      correlation: 0.20
    };

    const totalScore = Math.round(
      smartMoneyScore * weights.smartMoney +
      technicalScore * weights.technical +
      fundamentalScore * weights.fundamental +
      correlationScore * weights.correlation
    );

    setScoreData({
      totalScore,
      breakdown: {
        smartMoney: { score: smartMoneyScore, weight: weights.smartMoney },
        technical: { score: technicalScore, weight: weights.technical },
        fundamental: { score: fundamentalScore, weight: weights.fundamental },
        correlation: { score: correlationScore, weight: weights.correlation }
      },
      factors: extractFactors(data),
      recommendation: getRecommendation(totalScore),
      confidence: calculateConfidence(data)
    });
  };

  const calculateSmartMoneyScore = (data) => {
    if (!data) return 50;
    let score = 50;
    if (data.orderBlocks?.length > 0) score += 15;
    if (data.fvg?.length > 0) score += 10;
    if (data.liquidity?.length > 0) score += 10;
    if (data.bos) score += 10;
    if (data.choch) score += 5;
    return Math.min(score, 100);
  };

  const calculateTechnicalScore = (data) => {
    if (!data) return 50;
    let score = 50;
    if (data.rsi > 30 && data.rsi < 70) score += 10;
    if (data.macd?.signal === 'bullish' || data.macd?.signal === 'bearish') score += 15;
    if (data.trend) score += 10;
    return Math.min(score, 100);
  };

  const calculateFundamentalScore = (data) => {
    if (!data) return 50;
    return data.score || 50;
  };

  const calculateCorrelationScore = (data) => {
    if (!data) return 50;
    return data.score || 50;
  };

  const extractFactors = (data) => {
    const positive = [];
    const negative = [];
    const neutral = [];

    // Smart Money factors
    if (data?.smartMoney?.orderBlocks?.length > 0) {
      positive.push({ text: 'Order Block identificado', category: 'smartMoney', impact: 'high' });
    }
    if (data?.smartMoney?.fvg?.length > 0) {
      positive.push({ text: 'Fair Value Gap presente', category: 'smartMoney', impact: 'medium' });
    }

    // Technical factors
    if (data?.technical?.rsi < 30) {
      positive.push({ text: 'RSI em sobrevenda', category: 'technical', impact: 'medium' });
    } else if (data?.technical?.rsi > 70) {
      negative.push({ text: 'RSI em sobrecompra', category: 'technical', impact: 'medium' });
    }

    return { positive, negative, neutral };
  };

  const getRecommendation = (score) => {
    if (score >= 80) return { action: 'FORTE', type: 'strong', description: 'Alta probabilidade - Considere posição maior' };
    if (score >= 65) return { action: 'MODERADO', type: 'moderate', description: 'Boa probabilidade - Entrada padrão' };
    if (score >= 50) return { action: 'NEUTRO', type: 'neutral', description: 'Probabilidade média - Aguarde confirmação' };
    if (score >= 35) return { action: 'FRACO', type: 'weak', description: 'Baixa probabilidade - Evite ou reduza posição' };
    return { action: 'EVITAR', type: 'avoid', description: 'Probabilidade muito baixa - Não recomendado' };
  };

  const calculateConfidence = (data) => {
    // Calculate confidence based on data completeness and signal alignment
    let confidence = 50;
    if (data?.smartMoney) confidence += 15;
    if (data?.technical) confidence += 15;
    if (data?.fundamental) confidence += 10;
    if (data?.correlation) confidence += 10;
    return Math.min(confidence, 100);
  };

  const generateMockScore = () => {
    const smartMoneyScore = 75 + Math.floor(Math.random() * 15);
    const technicalScore = 65 + Math.floor(Math.random() * 20);
    const fundamentalScore = 60 + Math.floor(Math.random() * 20);
    const correlationScore = 55 + Math.floor(Math.random() * 25);

    const weights = { smartMoney: 0.35, technical: 0.25, fundamental: 0.20, correlation: 0.20 };

    const totalScore = Math.round(
      smartMoneyScore * weights.smartMoney +
      technicalScore * weights.technical +
      fundamentalScore * weights.fundamental +
      correlationScore * weights.correlation
    );

    return {
      totalScore,
      breakdown: {
        smartMoney: { score: smartMoneyScore, weight: weights.smartMoney, factors: ['Order Block bullish', 'FVG não mitigado', 'Liquidez varrida'] },
        technical: { score: technicalScore, weight: weights.technical, factors: ['MACD crossover bullish', 'RSI em 45', 'EMA alinhadas'] },
        fundamental: { score: fundamentalScore, weight: weights.fundamental, factors: ['USD fraco', 'Taxa de juros favorável'] },
        correlation: { score: correlationScore, weight: weights.correlation, factors: ['DXY em queda', 'Correlação positiva com ouro'] }
      },
      factors: {
        positive: [
          { text: 'Order Block bullish em zona de demanda', category: 'smartMoney', impact: 'high' },
          { text: 'FVG não mitigado acima do preço', category: 'smartMoney', impact: 'high' },
          { text: 'Liquidez de sell-side varrida', category: 'smartMoney', impact: 'medium' },
          { text: 'MACD crossover bullish', category: 'technical', impact: 'medium' },
          { text: 'Preço acima da EMA 200', category: 'technical', impact: 'medium' },
          { text: 'London session active', category: 'timing', impact: 'low' }
        ],
        negative: [
          { text: 'RSI próximo de sobrecompra', category: 'technical', impact: 'low' },
          { text: 'Resistência forte em 1.0950', category: 'technical', impact: 'medium' }
        ],
        neutral: [
          { text: 'Sem eventos de alto impacto hoje', category: 'fundamental', impact: 'low' },
          { text: 'Volume médio', category: 'volume', impact: 'low' }
        ]
      },
      recommendation: getRecommendation(totalScore),
      confidence: 78,
      riskReward: 2.8,
      winProbability: totalScore,
      optimalEntry: {
        type: 'limit',
        price: 1.0875,
        reason: 'Reteste do Order Block'
      },
      targets: [
        { price: 1.0920, probability: 85, rr: 1.5 },
        { price: 1.0950, probability: 65, rr: 2.5 },
        { price: 1.0985, probability: 45, rr: 3.5 }
      ],
      stopLoss: {
        price: 1.0845,
        reason: 'Abaixo do Order Block',
        riskPips: 30
      }
    };
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#26a69a';
    if (score >= 65) return '#66bb6a';
    if (score >= 50) return '#ffa726';
    if (score >= 35) return '#ef5350';
    return '#d32f2f';
  };

  const getScoreGradient = (score) => {
    if (score >= 80) return 'linear-gradient(135deg, #26a69a, #00897b)';
    if (score >= 65) return 'linear-gradient(135deg, #66bb6a, #43a047)';
    if (score >= 50) return 'linear-gradient(135deg, #ffa726, #f57c00)';
    if (score >= 35) return 'linear-gradient(135deg, #ef5350, #e53935)';
    return 'linear-gradient(135deg, #d32f2f, #c62828)';
  };

  if (!scoreData) {
    return (
      <div className="probability-score loading">
        <div className="loading-spinner"></div>
        <p>Calculando probabilidade...</p>
      </div>
    );
  }

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="probability-score">
      {/* Main Score Display */}
      <div className="ps-main">
        <div className="score-circle-container">
          <svg className="score-circle" viewBox="0 0 120 120">
            {/* Background circle */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={getScoreColor(scoreData.totalScore)}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
            />
            {/* Inner glow */}
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="rgba(0,0,0,0.3)"
            />
          </svg>
          <div className="score-value">
            <span className="score-number">{animatedScore}</span>
            <span className="score-label">Score</span>
          </div>
        </div>

        <div className="score-info">
          <div
            className={`recommendation-badge ${scoreData.recommendation.type}`}
            style={{ background: getScoreGradient(scoreData.totalScore) }}
          >
            {scoreData.recommendation.action}
          </div>
          <p className="recommendation-text">{scoreData.recommendation.description}</p>
          <div className="confidence-meter">
            <span className="label">Confiança:</span>
            <div className="meter-bar">
              <div
                className="meter-fill"
                style={{ width: `${scoreData.confidence}%` }}
              ></div>
            </div>
            <span className="value">{scoreData.confidence}%</span>
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="ps-breakdown">
        <h4>Breakdown do Score</h4>
        <div className="breakdown-items">
          {Object.entries(scoreData.breakdown).map(([key, data]) => (
            <div key={key} className="breakdown-item">
              <div className="item-header">
                <span className="item-icon">
                  {key === 'smartMoney' && '🎯'}
                  {key === 'technical' && '📊'}
                  {key === 'fundamental' && '📰'}
                  {key === 'correlation' && '🔗'}
                </span>
                <span className="item-name">
                  {key === 'smartMoney' && 'Smart Money'}
                  {key === 'technical' && 'Técnico'}
                  {key === 'fundamental' && 'Fundamental'}
                  {key === 'correlation' && 'Correlação'}
                </span>
                <span className="item-weight">({(data.weight * 100).toFixed(0)}%)</span>
              </div>
              <div className="item-bar">
                <div
                  className="bar-fill"
                  style={{
                    width: `${data.score}%`,
                    background: getScoreColor(data.score)
                  }}
                ></div>
              </div>
              <span className="item-score">{data.score}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Factors */}
      <div className="ps-factors">
        <div className="factors-header" onClick={() => setShowDetails(!showDetails)}>
          <h4>Fatores de Análise</h4>
          <span className={`toggle-icon ${showDetails ? 'open' : ''}`}>▼</span>
        </div>

        {showDetails && (
          <div className="factors-content">
            {/* Positive Factors */}
            <div className="factor-group positive">
              <h5>
                <span className="icon">✅</span>
                Fatores Positivos ({scoreData.factors.positive.length})
              </h5>
              <ul>
                {scoreData.factors.positive.map((factor, i) => (
                  <li key={i} className={`impact-${factor.impact}`}>
                    <span className="factor-text">{factor.text}</span>
                    <span className={`impact-badge ${factor.impact}`}>{factor.impact}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Negative Factors */}
            <div className="factor-group negative">
              <h5>
                <span className="icon">⚠️</span>
                Fatores de Risco ({scoreData.factors.negative.length})
              </h5>
              <ul>
                {scoreData.factors.negative.map((factor, i) => (
                  <li key={i} className={`impact-${factor.impact}`}>
                    <span className="factor-text">{factor.text}</span>
                    <span className={`impact-badge ${factor.impact}`}>{factor.impact}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Neutral Factors */}
            {scoreData.factors.neutral.length > 0 && (
              <div className="factor-group neutral">
                <h5>
                  <span className="icon">ℹ️</span>
                  Fatores Neutros ({scoreData.factors.neutral.length})
                </h5>
                <ul>
                  {scoreData.factors.neutral.map((factor, i) => (
                    <li key={i}>
                      <span className="factor-text">{factor.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Trade Setup */}
      {scoreData.optimalEntry && (
        <div className="ps-setup">
          <h4>Setup Recomendado</h4>

          <div className="setup-grid">
            <div className="setup-item entry">
              <span className="setup-label">Entrada</span>
              <span className="setup-value">{scoreData.optimalEntry.price}</span>
              <span className="setup-note">{scoreData.optimalEntry.reason}</span>
            </div>

            <div className="setup-item stop">
              <span className="setup-label">Stop Loss</span>
              <span className="setup-value">{scoreData.stopLoss.price}</span>
              <span className="setup-note">{scoreData.stopLoss.riskPips} pips</span>
            </div>
          </div>

          <div className="targets-section">
            <h5>Alvos por Probabilidade</h5>
            <div className="targets-list">
              {scoreData.targets.map((target, i) => (
                <div key={i} className="target-item">
                  <div className="target-info">
                    <span className="target-label">TP{i + 1}</span>
                    <span className="target-price">{target.price}</span>
                  </div>
                  <div className="target-stats">
                    <span className="target-prob">{target.probability}%</span>
                    <span className="target-rr">{target.rr}:1</span>
                  </div>
                  <div className="target-bar">
                    <div
                      className="bar-fill"
                      style={{ width: `${target.probability}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="risk-reward-summary">
            <div className="rr-item">
              <span className="rr-label">Risk/Reward</span>
              <span className="rr-value">{scoreData.riskReward}:1</span>
            </div>
            <div className="rr-item">
              <span className="rr-label">Win Probability</span>
              <span className="rr-value">{scoreData.winProbability}%</span>
            </div>
            <div className="rr-item">
              <span className="rr-label">Expected Value</span>
              <span className="rr-value positive">
                +{((scoreData.winProbability / 100 * scoreData.riskReward) - ((100 - scoreData.winProbability) / 100)).toFixed(2)}R
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProbabilityScore;
