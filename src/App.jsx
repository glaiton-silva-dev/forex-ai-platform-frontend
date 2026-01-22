/**
 * ========================================
 * FOREX AI PLATFORM - FRONTEND APP
 * ========================================
 *
 * Aplicação React principal
 */

import React, { useState, useEffect } from 'react';
import './styles/App.css';
import Chart from './components/Chart';
import TradePanel from './components/TradePanel';
import StatsPanel from './components/StatsPanel';
import Scanner from './components/Scanner';
import LiveSignals from './components/LiveSignals';
import SmartMoneyLayers from './components/SmartMoneyLayers';
import BacktestPanel from './components/BacktestPanel';
import LearningReport from './components/LearningReport';
import HeatmapLiquidity from './components/HeatmapLiquidity';
import FundamentalPanel from './components/FundamentalPanel';
import CorrelationPanel from './components/CorrelationPanel';
import ProbabilityScore from './components/ProbabilityScore';
import api from './services/api';

function App() {
  const [selectedPair, setSelectedPair] = useState('EURUSD');
  const [selectedTimeframe, setSelectedTimeframe] = useState('15M');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);
  const [pairs, setPairs] = useState([]);
  const [activeView, setActiveView] = useState('live'); // 'analysis', 'scanner', 'live', 'backtest', 'learning', 'heatmap', 'fundamental', 'correlation'
  const [rightPanelTab, setRightPanelTab] = useState('trade'); // 'trade', 'probability'
  const [smartMoneyData, setSmartMoneyData] = useState(null);
  const [currentPrice, setCurrentPrice] = useState(null);

  // Carrega pares disponíveis
  useEffect(() => {
    loadPairs();
    loadStats();
  }, []);

  const loadPairs = async () => {
    try {
      const data = await api.getPairs();
      setPairs(data.pairs || []);
    } catch (error) {
      console.error('Erro ao carregar pares:', error);
      // Fallback para pares padrão se API falhar
      setPairs(['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD']);
    }
  };

  const loadStats = async () => {
    try {
      const data = await api.getStats();
      setStats(data);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const result = await api.analyze(selectedPair);
      // Backend retorna { success: true, signal: {...} }
      // Passamos o signal para os componentes
      setAnalysis(result.signal || result);
    } catch (error) {
      console.error('Erro na análise:', error);
      alert('Erro ao analisar: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePairSelectFromScanner = (pair) => {
    setSelectedPair(pair);
    setActiveView('analysis');
    // Automatically trigger analysis for the selected pair
    setTimeout(() => {
      handleAnalyze();
    }, 300);
  };

  const loadSmartMoneyData = async (pair, timeframe) => {
    try {
      const data = await api.getSmartMoneyData(pair, timeframe);
      setSmartMoneyData(data);
      // Extrai preço atual dos dados se disponível
      if (data.structure?.rangeHigh && data.structure?.rangeLow) {
        setCurrentPrice((data.structure.rangeHigh + data.structure.rangeLow) / 2);
      }
    } catch (error) {
      console.error('Erro ao carregar dados Smart Money:', error);
    }
  };

  // Carrega dados Smart Money quando par ou timeframe muda
  useEffect(() => {
    if (activeView === 'analysis') {
      loadSmartMoneyData(selectedPair, selectedTimeframe);
    }
  }, [selectedPair, selectedTimeframe, activeView]);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>
            <span className="icon">📊</span>
            FOREX AI PLATFORM
          </h1>
          <p className="subtitle">Smart Money · Institutional Trading · Machine Learning</p>
        </div>
        <div className="view-toggle">
          <button
            className={`view-button ${activeView === 'live' ? 'active' : ''}`}
            onClick={() => setActiveView('live')}
          >
            🔴 Live
          </button>
          <button
            className={`view-button ${activeView === 'scanner' ? 'active' : ''}`}
            onClick={() => setActiveView('scanner')}
          >
            🔍 Scanner
          </button>
          <button
            className={`view-button ${activeView === 'analysis' ? 'active' : ''}`}
            onClick={() => setActiveView('analysis')}
          >
            📈 Analysis
          </button>
          <button
            className={`view-button ${activeView === 'heatmap' ? 'active' : ''}`}
            onClick={() => setActiveView('heatmap')}
          >
            🌡️ Liquidity
          </button>
          <button
            className={`view-button ${activeView === 'fundamental' ? 'active' : ''}`}
            onClick={() => setActiveView('fundamental')}
          >
            📰 Fundamental
          </button>
          <button
            className={`view-button ${activeView === 'correlation' ? 'active' : ''}`}
            onClick={() => setActiveView('correlation')}
          >
            🔗 Correlation
          </button>
          <button
            className={`view-button ${activeView === 'backtest' ? 'active' : ''}`}
            onClick={() => setActiveView('backtest')}
          >
            🔬 Backtest
          </button>
          <button
            className={`view-button ${activeView === 'learning' ? 'active' : ''}`}
            onClick={() => setActiveView('learning')}
          >
            🧠 AI Learning
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="main-content">
        {activeView === 'live' ? (
          /* Live Signals View */
          <div className="scanner-view">
            <LiveSignals onPairSelect={handlePairSelectFromScanner} />
          </div>
        ) : activeView === 'scanner' ? (
          /* Scanner View */
          <div className="scanner-view">
            <Scanner onPairSelect={handlePairSelectFromScanner} />
          </div>
        ) : activeView === 'heatmap' ? (
          /* Heatmap Liquidity View */
          <div className="scanner-view">
            <HeatmapLiquidity pair={selectedPair} timeframe={selectedTimeframe} />
          </div>
        ) : activeView === 'fundamental' ? (
          /* Fundamental Panel View */
          <div className="scanner-view">
            <FundamentalPanel pair={selectedPair} />
          </div>
        ) : activeView === 'correlation' ? (
          /* Correlation Panel View */
          <div className="scanner-view">
            <CorrelationPanel currentPair={selectedPair} />
          </div>
        ) : activeView === 'backtest' ? (
          /* Backtest View */
          <div className="scanner-view">
            <BacktestPanel />
          </div>
        ) : activeView === 'learning' ? (
          /* Learning Report View */
          <div className="scanner-view">
            <LearningReport />
          </div>
        ) : (
          /* Analysis View */
          <>
            {/* Left Panel - Controls */}
            <div className="left-panel">
              <div className="control-section">
                <h3>Configuracao</h3>

                {/* Seleção de Par */}
                <div className="control-group">
                  <label>Par de Moedas</label>
                  <select
                    value={selectedPair}
                    onChange={(e) => setSelectedPair(e.target.value)}
                    className="control-select"
                  >
                    {pairs.length === 0 ? (
                      <option>Carregando...</option>
                    ) : (
                      pairs.map(pair => (
                        <option key={pair} value={pair}>{pair}</option>
                      ))
                    )}
                  </select>
                </div>

                {/* Seleção de Timeframe */}
                <div className="control-group">
                  <label>Timeframe</label>
                  <div className="timeframe-buttons">
                    {['5M', '15M', '1H', '4H'].map(tf => (
                      <button
                        key={tf}
                        className={`tf-button ${selectedTimeframe === tf ? 'active' : ''}`}
                        onClick={() => setSelectedTimeframe(tf)}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Botão de Análise */}
                <button
                  className="analyze-button"
                  onClick={handleAnalyze}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Analisando...
                    </>
                  ) : (
                    <>
                      <span className="icon">🔍</span>
                      Analisar
                    </>
                  )}
                </button>
              </div>

              {/* Smart Money Layers */}
              <SmartMoneyLayers
                smartMoneyData={smartMoneyData}
                currentPrice={currentPrice}
                timeframe={selectedTimeframe}
              />
            </div>

            {/* Center - Chart */}
            <div className="center-panel">
              <Chart
                pair={selectedPair}
                timeframe={selectedTimeframe}
                analysis={analysis}
              />
            </div>

            {/* Right Panel - Trade Info */}
            <div className="right-panel">
              {/* Tab Toggle for Right Panel */}
              <div className="right-panel-tabs">
                <button
                  className={`rp-tab ${rightPanelTab === 'trade' ? 'active' : ''}`}
                  onClick={() => setRightPanelTab('trade')}
                >
                  📊 Trade
                </button>
                <button
                  className={`rp-tab ${rightPanelTab === 'probability' ? 'active' : ''}`}
                  onClick={() => setRightPanelTab('probability')}
                >
                  🎯 Probability
                </button>
              </div>

              {rightPanelTab === 'trade' ? (
                <>
                  {analysis ? (
                    <TradePanel analysis={analysis} />
                  ) : (
                    <div className="no-analysis">
                      <div className="icon-large">📈</div>
                      <h3>Nenhuma Análise</h3>
                      <p>Selecione um par e clique em "Analisar" para gerar um sinal institucional</p>
                    </div>
                  )}
                </>
              ) : (
                <ProbabilityScore
                  analysis={analysis}
                  pair={selectedPair}
                  timeframe={selectedTimeframe}
                />
              )}

              {/* Stats Panel */}
              {stats && <StatsPanel stats={stats} onRefresh={loadStats} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
