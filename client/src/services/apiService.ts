import axios, { AxiosInstance } from 'axios';
import { TranslationRequest, TranslationResponse } from '../types/index.js';
import { API_BASE_URL } from '../utils/constants.js';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async translate(request: TranslationRequest): Promise<TranslationResponse> {
    try {
      const response = await this.client.post<TranslationResponse>('/api/translate', request);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message || 'Translation failed';
        throw new Error(message);
      }
      throw new Error('An unexpected error occurred');
    }
  }

  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/api/health');
      return response.status === 200;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

export const apiService = new ApiService();
