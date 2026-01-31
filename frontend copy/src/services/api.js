import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for offline handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!navigator.onLine) {
      // Store request for later sync
      const pendingRequests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
      pendingRequests.push({
        url: error.config.url,
        method: error.config.method,
        data: error.config.data,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('pendingRequests', JSON.stringify(pendingRequests));
    }
    return Promise.reject(error);
  }
);

// API functions
export const syncProgress = async (data) => {
  try {
    const response = await api.post('/sync', data);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Sync failed');
  }
};

export const getBadges = async () => {
  try {
    const response = await api.get('/gamification/badges');
    return response.data;
  } catch (error) {
    // Return mock data for offline
    return {
      success: true,
      badges: [
        { id: 'math-master', name: 'Math Wizard', icon: '⭐', description: 'Master of mathematics' },
        { id: 'quick-learner', name: 'Quick Learner', icon: '⚡', description: 'Fast learner award' },
        { id: 'odia-scholar', name: 'Odia Scholar', icon: '📚', description: 'Odia language expert' }
      ]
    };
  }
};

export const getContent = async (classLevel, subject, language = 'english') => {
  try {
    const response = await api.get(`/content/${classLevel}/${subject}?language=${language}`);
    return response.data;
  } catch (error) {
    // Mock data for offline
    return {
      success: true,
      content: [
        {
          id: 'math-1',
          title: 'Basic Addition',
          description: 'Learn to add numbers',
          difficulty: 'easy',
          points: 100
        }
      ]
    };
  }
};

export const getLeaderboard = async (classLevel) => {
  try {
    const response = await api.get(`/leaderboard/${classLevel}`);
    return response.data;
  } catch (error) {
    return { success: true, leaderboard: [] };
  }
};

export default api;