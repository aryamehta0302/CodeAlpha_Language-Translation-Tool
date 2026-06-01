import axios from 'axios';
import { TranslateRequest, AzureTranslatorResponse } from '../types/index';
import { ApiError } from '../middleware/errorHandler';

export class TranslatorService {
  private endpoint: string;
  private subscriptionKey: string;
  private region: string;

  constructor() {
    this.endpoint = process.env.TRANSLATOR_ENDPOINT || 'https://api.cognitive.microsofttranslator.com';
    this.subscriptionKey = process.env.TRANSLATOR_KEY || '';
    this.region = process.env.TRANSLATOR_REGION || 'global';

    if (!this.subscriptionKey) {
      throw new Error('TRANSLATOR_KEY environment variable is not set');
    }
  }

  async translate(request: TranslateRequest): Promise<string> {
    try {
      const { text, from, to } = request;

      // Validate inputs
      if (!text || !text.trim()) {
        throw new ApiError(400, 'Text cannot be empty');
      }

      if (!to) {
        throw new ApiError(400, 'Target language is required');
      }

      // Build the URL with query parameters
      const params = new URLSearchParams();
      params.append('api-version', '3.0');
      params.append('to', to);
      if (from && from !== 'auto') {
        params.append('from', from);
      }

      const url = `${this.endpoint}/translate?${params.toString()}`;

      // Make request to Azure Translator API
      const response = await axios.post(
        url,
        [{ Text: text }],
        {
          headers: {
            'Ocp-Apim-Subscription-Key': this.subscriptionKey,
            'Ocp-Apim-Subscription-Region': this.region,
            'Content-Type': 'application/json',
          },
        }
      );

      const data: AzureTranslatorResponse = response.data;

      // Extract translated text from response
      if (data[0]?.translations && data[0].translations.length > 0) {
        return data[0].translations[0].text;
      }

      throw new ApiError(500, 'Failed to extract translation from API response');
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      if (axios.isAxiosError(error)) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.error?.message || 'Translation service error';
        throw new ApiError(status, `Translation failed: ${message}`);
      }

      throw new ApiError(500, `Translation error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export const translatorService = new TranslatorService();
