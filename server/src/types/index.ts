export interface TranslateRequest {
  text: string;
  from: string;
  to: string;
}

export interface TranslateResponse {
  success: boolean;
  translatedText?: string;
  message?: string;
}

export interface AzureTranslatorResponse {
  [0]?: {
    translations: Array<{
      text: string;
      to: string;
    }>;
  };
}

export interface ErrorResponse {
  success: false;
  message: string;
}

export interface SuccessResponse {
  success: true;
  translatedText: string;
}
