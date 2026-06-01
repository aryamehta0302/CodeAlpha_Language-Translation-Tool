import { copyToClipboard } from '../utils/helpers.js';
import { useState } from 'react';

interface TranslationResultProps {
  text: string;
  isLoading: boolean;
  error?: string;
}

export const TranslationResult = ({ text, isLoading, error }: TranslationResultProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (text) {
      const success = await copyToClipboard(text);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  if (error) {
    return (
      <div className="p-4 bg-red-900 bg-opacity-20 border border-red-700 rounded-lg">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-4 min-h-[120px] hover:border-primary-500 transition-colors duration-250">
        <div className="flex items-start justify-between gap-4">
          <p className="text-white text-lg flex-1 break-words">
            {text || (isLoading ? 'Translating...' : 'Translation will appear here')}
          </p>
          {text && !isLoading && (
            <button
              onClick={handleCopy}
              className="flex-shrink-0 px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-md transition-colors duration-250 flex items-center gap-2 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <span>✓</span>
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <span>📋</span>
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
