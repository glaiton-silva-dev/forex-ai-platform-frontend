/**
 * API Service - Comunicação com Backend
 */

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = {
  /**
   * Análise completa de um par
   */
  async analyze(pair) {
    const response = await axios.post(`${API_BASE_URL}/analyze`, { pair });
    return response.data;
  },

  /**
   * Busca estatísticas
   */
  async getStats() {
    const response = await axios.get(`${API_BASE_URL}/stats`);
    return response.data;
  },

  /**
   * Busca pares disponíveis
   */
  async getPairs() {
    const response = await axios.get(`${API_BASE_URL}/pairs`);
    return response.data;
  },

  /**
   * Busca relatório de aprendizado
   */
  async getLearningReport() {
    const response = await axios.get(`${API_BASE_URL}/learning-report`);
    return response.data;
  },

  /**
   * Atualiza resultado de trade
   */
  async updateTrade(tradeId, result, exitPrice, profit) {
    const response = await axios.post(`${API_BASE_URL}/trade/update`, {
      tradeId,
      result,
      exitPrice,
      profit
    });
    return response.data;
  },

  /**
   * Busca recomendações
   */
  async getRecommendations() {
    const response = await axios.get(`${API_BASE_URL}/recommendations`);
    return response.data;
  },

  /**
   * Busca scanner de pares (melhores oportunidades)
   */
  async getScanner() {
    const response = await axios.get(`${API_BASE_URL}/scanner`);
    return response.data;
  },

  /**
   * Busca sinais ao vivo
   */
  async getLiveSignals() {
    const response = await axios.get(`${API_BASE_URL}/live-signals`);
    return response.data;
  },

  /**
   * Busca apenas sinais aprovados ao vivo
   */
  async getLiveSignalsApproved() {
    const response = await axios.get(`${API_BASE_URL}/live-signals/approved`);
    return response.data;
  },

  /**
   * Busca status do serviço ao vivo
   */
  async getLiveStatus() {
    const response = await axios.get(`${API_BASE_URL}/live-status`);
    return response.data;
  },

  /**
   * Executa backtest
   */
  async runBacktest(config) {
    const response = await axios.post(`${API_BASE_URL}/backtest`, config);
    return response.data;
  },

  /**
   * Busca dados Smart Money para um par
   */
  async getSmartMoneyData(pair, timeframe) {
    const response = await axios.get(`${API_BASE_URL}/smart-money/${pair}`, {
      params: { timeframe }
    });
    return response.data;
  },

  /**
   * Busca Kill Zones ativas
   */
  async getKillZones() {
    const response = await axios.get(`${API_BASE_URL}/kill-zones`);
    return response.data;
  },

  /**
   * Busca indicadores para um par
   */
  async getIndicators(pair, timeframe) {
    const response = await axios.get(`${API_BASE_URL}/indicators/${pair}`, {
      params: { timeframe }
    });
    return response.data;
  }
};

export default api;
