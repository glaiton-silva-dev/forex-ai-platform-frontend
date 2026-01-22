/**
 * ========================================
 * TRADINGVIEW CHART COMPONENT
 * ========================================
 *
 * Gráfico profissional usando TradingView Charting Library
 * Mostra dados reais de mercado com todos os recursos do TradingView
 */

import { useEffect, useState } from 'react';
import { AdvancedRealTimeChart } from 'react-ts-tradingview-widgets';
import '../styles/ChartTV.css';

function Chart({ pair, timeframe, analysis }) {
  const [key, setKey] = useState(0);

  // Força re-render do widget quando o par muda
  useEffect(() => {
    console.log('📊 Chart atualizado - Par:', pair, 'Timeframe:', timeframe);
    setKey(prev => prev + 1);
  }, [pair, timeframe]);

  // Mapeia pares para símbolos TradingView
  const mapPairToTradingView = (pair) => {
    const mapping = {
      // Forex
      'EURUSD': 'FX:EURUSD',
      'GBPUSD': 'FX:GBPUSD',
      'USDJPY': 'FX:USDJPY',
      'AUDUSD': 'FX:AUDUSD',
      'USDCAD': 'FX:USDCAD',
      'EURGBP': 'FX:EURGBP',
      'EURJPY': 'FX:EURJPY',
      'GBPJPY': 'FX:GBPJPY',
      'AUDJPY': 'FX:AUDJPY',
      'NZDUSD': 'FX:NZDUSD',

      // Crypto
      'BTCUSD': 'BINANCE:BTCUSDT',
      'ETHUSD': 'BINANCE:ETHUSDT',

      // Commodities
      'XAUUSD': 'OANDA:XAUUSD', // Gold
      'XAGUSD': 'OANDA:XAGUSD', // Silver

      // Indices
      'US30': 'TVC:DJI',   // Dow Jones
      'SPX': 'TVC:SPX',    // S&P 500
      'NAS100': 'TVC:NDX'  // NASDAQ
    };

    return mapping[pair] || 'FX:EURUSD';
  };

  // Mapeia timeframes para formato TradingView
  const mapTimeframe = (timeframe) => {
    const mapping = {
      '1M': '1',
      '5M': '5',
      '15M': '15',
      '30M': '30',
      '1H': '60',
      '4H': '240',
      '1D': 'D',
      '1W': 'W'
    };

    return mapping[timeframe] || '15';
  };

  const tvSymbol = mapPairToTradingView(pair);
  const tvInterval = mapTimeframe(timeframe);

  return (
    <div className="tv-chart">
      <div className="tv-chart-header">
        <div className="tv-chart-info">
          <h3>{pair}</h3>
          <span className="timeframe-badge">{timeframe}</span>
          {analysis && analysis.decision && analysis.decision.signal === 'TRADE_APPROVED' && (
            <div className="trade-levels-info">
              <span className="level-badge entry">Entry: {analysis.entry_price}</span>
              <span className="level-badge sl">SL: {analysis.stop_loss}</span>
              <span className="level-badge tp">TP: {analysis.take_profit}</span>
              <span className="level-badge rr">R:R {analysis.risk_reward}:1</span>
            </div>
          )}
        </div>
      </div>

      <div className="tv-chart-container">
        <AdvancedRealTimeChart
          key={key}
          symbol={tvSymbol}
          interval={tvInterval}
          theme="dark"
          autosize
          hide_side_toolbar={false}
          hide_top_toolbar={false}
          toolbar_bg="#131722"
          enable_publishing={false}
          save_image={false}
          container_id="tradingview_chart"
          locale="pt_BR"
          allow_symbol_change={false}
          studies={[
            "MASimple@tv-basicstudies",
            "Volume@tv-basicstudies"
          ]}
        />
      </div>

      <div className="tv-chart-footer">
        <div className="tv-powered">
          Powered by <strong>TradingView</strong>
        </div>
        {analysis && (
          <div className="tv-analysis-summary">
            <span>Score: {analysis.score || 'N/A'}</span>
            <span>ML: {analysis.mlProbability || 0}%</span>
            <span>Smart Money: {analysis.confidence || 0}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Chart;
