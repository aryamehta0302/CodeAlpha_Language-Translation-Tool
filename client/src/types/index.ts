export interface Language {
  code: string;
  name: string;
}

export interface TranslationRequest {
  text: string;
  from: string;
  to: string;
}

export interface TranslationResponse {
  success: boolean;
  translatedText?: string;
  message?: string;
}

export interface HistoryItem {
  id: string;
  originalText: string;
  translatedText: string;
  fromLang: string;
  toLang: string;
  timestamp: number;
}
