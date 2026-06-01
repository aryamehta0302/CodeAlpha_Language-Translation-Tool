import { Language } from '../types/index.js';

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'gu', name: 'Gujarati' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh-Hans', name: 'Chinese (Simplified)' },
];

export const API_BASE_URL = (import.meta.env.VITE_API_URL as string) || 'http://localhost:5000';
export const MAX_CHARACTERS = 5000;
export const DEBOUNCE_DELAY = 500;
