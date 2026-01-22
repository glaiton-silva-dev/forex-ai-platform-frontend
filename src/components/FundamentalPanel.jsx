/**
 * ========================================
 * FUNDAMENTAL PANEL COMPONENT
 * ========================================
 *
 * Painel com dados fundamentalistas:
 * - Calendario economico
 * - Noticias de impacto
 * - Taxas de juros
 * - Sentimento de mercado
 */

import React, { useState, useEffect } from 'react';
import '../styles/FundamentalPanel.css';

function FundamentalPanel({ pair }) {
  const [activeTab, setActiveTab] = useState('calendar');
  const [events, setEvents] = useState([]);
  const [news, setNews] = useState([]);
  const [rates, setRates] = useState({});

  useEffect(() => {
    loadFundamentalData();
  }, [pair]);

  const loadFundamentalData = () => {
    // Mock data - em producao viria de API
    setEvents(generateMockEvents());
    setNews(generateMockNews());
    setRates(generateMockRates());
  };

  const generateMockEvents = () => {
    const currencies = pair ? [pair.slice(0, 3), pair.slice(3, 6)] : ['USD', 'EUR'];
    const eventTypes = [
      { name: 'NFP (Non-Farm Payrolls)', impact: 'high', currency: 'USD' },
      { name: 'FOMC Interest Rate Decision', impact: 'high', currency: 'USD' },
      { name: 'CPI (Consumer Price Index)', impact: 'high', currency: 'USD' },
      { name: 'ECB Interest Rate Decision', impact: 'high', currency: 'EUR' },
      { name: 'GDP Growth Rate', impact: 'medium', currency: 'USD' },
      { name: 'Unemployment Rate', impact: 'medium', currency: 'EUR' },
      { name: 'Retail Sales', impact: 'medium', currency: 'USD' },
      { name: 'PMI Manufacturing', impact: 'low', currency: 'EUR' },
      { name: 'Trade Balance', impact: 'low', currency: 'USD' },
      { name: 'Consumer Confidence', impact: 'low', currency: 'EUR' }
    ];

    return eventTypes
      .filter(e => currencies.includes(e.currency))
      .slice(0, 6)
      .map((event, i) => ({
        ...event,
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        time: `${8 + Math.floor(Math.random() * 10)}:${Math.random() > 0.5 ? '00' : '30'}`,
        forecast: (Math.random() * 2 + 1).toFixed(1) + '%',
        previous: (Math.random() * 2 + 0.5).toFixed(1) + '%'
      }));
  };

  const generateMockNews = () => {
    const headlines = [
      { title: 'Fed signals potential rate pause amid inflation concerns', impact: 'high', sentiment: 'bearish' },
      { title: 'ECB maintains hawkish stance on monetary policy', impact: 'high', sentiment: 'bullish' },
      { title: 'US jobs data exceeds expectations', impact: 'medium', sentiment: 'bullish' },
      { title: 'European PMI shows manufacturing slowdown', impact: 'medium', sentiment: 'bearish' },
      { title: 'Bank of Japan hints at yield curve control adjustment', impact: 'high', sentiment: 'neutral' },
      { title: 'Oil prices surge on supply concerns', impact: 'low', sentiment: 'neutral' }
    ];

    return headlines.map((news, i) => ({
      ...news,
      time: `${Math.floor(Math.random() * 12) + 1}h ago`,
      source: ['Reuters', 'Bloomberg', 'CNBC', 'FXStreet'][Math.floor(Math.random() * 4)]
    }));
  };

  const generateMockRates = () => {
    return {
      USD: { rate: 5.50, change: 0, nextMeeting: '2024-01-31', outlook: 'hawkish' },
      EUR: { rate: 4.50, change: 0.25, nextMeeting: '2024-02-01', outlook: 'hawkish' },
      GBP: { rate: 5.25, change: 0, nextMeeting: '2024-02-01', outlook: 'neutral' },
      JPY: { rate: -0.10, change: 0, nextMeeting: '2024-01-23', outlook: 'dovish' },
      CHF: { rate: 1.75, change: 0, nextMeeting: '2024-03-21', outlook: 'neutral' },
      AUD: { rate: 4.35, change: 0.25, nextMeeting: '2024-02-06', outlook: 'hawkish' },
      CAD: { rate: 5.00, change: 0, nextMeeting: '2024-01-24', outlook: 'neutral' },
      NZD: { rate: 5.50, change: 0, nextMeeting: '2024-02-28', outlook: 'hawkish' }
    };
  };

  const getImpactClass = (impact) => {
    if (impact === 'high') return 'impact-high';
    if (impact === 'medium') return 'impact-medium';
    return 'impact-low';
  };

  const getSentimentClass = (sentiment) => {
    if (sentiment === 'bullish') return 'sentiment-bullish';
    if (sentiment === 'bearish') return 'sentiment-bearish';
    return 'sentiment-neutral';
  };

  const getOutlookClass = (outlook) => {
    if (outlook === 'hawkish') return 'outlook-hawkish';
    if (outlook === 'dovish') return 'outlook-dovish';
    return 'outlook-neutral';
  };

  const currencies = pair ? [pair.slice(0, 3), pair.slice(3, 6)] : ['USD', 'EUR'];

  return (
    <div className="fundamental-panel">
      {/* Header */}
      <div className="fp-header">
        <h3>
          <span className="icon">📰</span>
          Fundamental Analysis
        </h3>
        <span className="pair-tag">{pair || 'EURUSD'}</span>
      </div>

      {/* Tabs */}
      <div className="fp-tabs">
        <button
          className={activeTab === 'calendar' ? 'active' : ''}
          onClick={() => setActiveTab('calendar')}
        >
          📅 Calendario
        </button>
        <button
          className={activeTab === 'news' ? 'active' : ''}
          onClick={() => setActiveTab('news')}
        >
          📰 Noticias
        </button>
        <button
          className={activeTab === 'rates' ? 'active' : ''}
          onClick={() => setActiveTab('rates')}
        >
          💹 Taxas
        </button>
      </div>

      {/* Calendar Tab */}
      {activeTab === 'calendar' && (
        <div className="calendar-section">
          <div className="events-list">
            {events.map((event, i) => (
              <div key={i} className="event-item">
                <div className="event-time">
                  <span className="date">{event.date}</span>
                  <span className="time">{event.time}</span>
                </div>
                <div className="event-info">
                  <div className="event-header">
                    <span className={`impact-badge ${getImpactClass(event.impact)}`}>
                      {event.impact.toUpperCase()}
                    </span>
                    <span className="currency-badge">{event.currency}</span>
                  </div>
                  <span className="event-name">{event.name}</span>
                  <div className="event-forecast">
                    <span className="forecast">
                      Forecast: <strong>{event.forecast}</strong>
                    </span>
                    <span className="previous">
                      Previous: <strong>{event.previous}</strong>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="calendar-legend">
            <div className="legend-item">
              <span className="impact-dot high"></span>
              <span>Alto Impacto</span>
            </div>
            <div className="legend-item">
              <span className="impact-dot medium"></span>
              <span>Medio Impacto</span>
            </div>
            <div className="legend-item">
              <span className="impact-dot low"></span>
              <span>Baixo Impacto</span>
            </div>
          </div>
        </div>
      )}

      {/* News Tab */}
      {activeTab === 'news' && (
        <div className="news-section">
          <div className="news-list">
            {news.map((item, i) => (
              <div key={i} className="news-item">
                <div className="news-header">
                  <span className={`sentiment-badge ${getSentimentClass(item.sentiment)}`}>
                    {item.sentiment === 'bullish' ? '🟢' : item.sentiment === 'bearish' ? '🔴' : '🟡'}
                    {item.sentiment.toUpperCase()}
                  </span>
                  <span className={`impact-badge ${getImpactClass(item.impact)}`}>
                    {item.impact.toUpperCase()}
                  </span>
                </div>
                <p className="news-title">{item.title}</p>
                <div className="news-meta">
                  <span className="source">{item.source}</span>
                  <span className="time">{item.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="sentiment-summary">
            <h4>Sentimento Geral</h4>
            <div className="sentiment-bars">
              <div className="sentiment-bar">
                <span className="label">Bullish</span>
                <div className="bar-container">
                  <div className="bar bullish" style={{ width: '45%' }}></div>
                </div>
                <span className="value">45%</span>
              </div>
              <div className="sentiment-bar">
                <span className="label">Bearish</span>
                <div className="bar-container">
                  <div className="bar bearish" style={{ width: '35%' }}></div>
                </div>
                <span className="value">35%</span>
              </div>
              <div className="sentiment-bar">
                <span className="label">Neutral</span>
                <div className="bar-container">
                  <div className="bar neutral" style={{ width: '20%' }}></div>
                </div>
                <span className="value">20%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rates Tab */}
      {activeTab === 'rates' && (
        <div className="rates-section">
          <div className="rates-comparison">
            {currencies.map(currency => (
              <div key={currency} className="rate-card">
                <div className="rate-header">
                  <span className="currency-name">{currency}</span>
                  <span className={`outlook-badge ${getOutlookClass(rates[currency]?.outlook)}`}>
                    {rates[currency]?.outlook?.toUpperCase() || 'N/A'}
                  </span>
                </div>
                <div className="rate-value">
                  {rates[currency]?.rate?.toFixed(2) || 'N/A'}%
                </div>
                <div className="rate-change">
                  {rates[currency]?.change > 0 && (
                    <span className="change positive">+{rates[currency].change}%</span>
                  )}
                  {rates[currency]?.change < 0 && (
                    <span className="change negative">{rates[currency].change}%</span>
                  )}
                  {rates[currency]?.change === 0 && (
                    <span className="change neutral">Unchanged</span>
                  )}
                </div>
                <div className="next-meeting">
                  Next: {rates[currency]?.nextMeeting || 'N/A'}
                </div>
              </div>
            ))}
          </div>

          <div className="rate-differential">
            <h4>Rate Differential</h4>
            <div className="differential-value">
              {currencies.length === 2 && rates[currencies[0]] && rates[currencies[1]]
                ? (rates[currencies[0]].rate - rates[currencies[1]].rate).toFixed(2)
                : 'N/A'
              }%
            </div>
            <p className="differential-note">
              {currencies.length === 2 && rates[currencies[0]] && rates[currencies[1]] &&
                rates[currencies[0]].rate > rates[currencies[1]].rate
                ? `${currencies[0]} tem taxa mais alta - favorece ${currencies[0]}`
                : `${currencies[1]} tem taxa mais alta - favorece ${currencies[1]}`
              }
            </p>
          </div>

          <div className="all-rates">
            <h4>Todas as Taxas</h4>
            <div className="rates-grid">
              {Object.entries(rates).map(([currency, data]) => (
                <div key={currency} className="mini-rate">
                  <span className="mini-currency">{currency}</span>
                  <span className="mini-value">{data.rate.toFixed(2)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FundamentalPanel;
