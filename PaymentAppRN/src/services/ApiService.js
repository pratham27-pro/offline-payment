import axios from 'axios';

/**
 * API Service for backend communication
 * Configure the base URL according to your backend server
 */
class ApiService {
  constructor() {
    // Update this URL to match your backend server
    this.baseURL = 'http://localhost:3000/api';

    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        console.log('API Request:', config.method.toUpperCase(), config.url);
        return config;
      },
      (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        console.log('API Response:', response.status, response.config.url);
        return response;
      },
      (error) => {
        console.error('Response error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Process payment
   * @param {string} ussdCode - The USSD code used
   * @param {string} phoneNumber - Phone number (if applicable)
   * @returns {Promise}
   */
  async processPayment(ussdCode, phoneNumber = '') {
    try {
      const response = await this.client.post('/payments/process', {
        ussdCode,
        phoneNumber,
        timestamp: new Date().toISOString(),
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get payment history
   * @returns {Promise}
   */
  async getPaymentHistory() {
    try {
      const response = await this.client.get('/payments/history');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get payment status
   * @param {string} paymentId - Payment ID
   * @returns {Promise}
   */
  async getPaymentStatus(paymentId) {
    try {
      const response = await this.client.get(`/payments/status/${paymentId}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Handle API errors
   * @param {Error} error
   * @returns {Error}
   */
  handleError(error) {
    if (error.response) {
      // Server responded with error
      return new Error(error.response.data.message || 'Server error');
    } else if (error.request) {
      // Request made but no response
      return new Error('No response from server. Please check your connection.');
    } else {
      // Something else happened
      return new Error(error.message || 'An unexpected error occurred');
    }
  }

  /**
   * Update base URL
   * @param {string} url - New base URL
   */
  setBaseURL(url) {
    this.baseURL = url;
    this.client.defaults.baseURL = url;
  }
}

export default new ApiService();
