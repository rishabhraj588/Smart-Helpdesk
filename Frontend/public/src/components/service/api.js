import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const chatService = {
  async sendMessage(message) {
    const response = await api.post('/api/chat', { message });
    return response.data;
  },
  
  async getChatHistory() {
    const response = await api.get('/api/chat/history');
    return response.data;
  },
  
  async rateConversation(conversationId, rating) {
    const response = await api.post(`/api/chat/${conversationId}/rate`, { rating });
    return response.data;
  }
};

export const diagnosticsService = {
  async runDiagnostics() {
    const response = await api.post('/api/diagnostics/run');
    return response.data;
  },
  
  async getSystemHealth() {
    const response = await api.get('/api/diagnostics/health');
    return response.data;
  }
};

export const knowledgeService = {
  async searchArticles(query) {
    const response = await api.get('/api/knowledge/search', { params: { q: query } });
    return response.data;
  },
  
  async getArticle(articleId) {
    const response = await api.get(`/api/knowledge/articles/${articleId}`);
    return response.data;
  },
  
  async getPopularArticles() {
    const response = await api.get('/api/knowledge/popular');
    return response.data;
  }
};

export default api;