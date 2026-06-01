import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, MessageSquareText } from 'lucide-react';
import { apiService } from '../services/apiService';
import { addToHistory, clearHistory, copyToClipboard, getHistory } from '../utils/helpers';
import { MAX_CHARACTERS, SUPPORTED_LANGUAGES } from '../utils/constants';
import { HistoryItem } from '../types';
import { ActionButtons } from './ActionButtons';
import { HistorySidebar } from './HistorySidebar';
import { LanguageSelector } from './LanguageSelector';
import { ResultCard } from './ResultCard';
import { TranslationPanel } from './TranslationPanel';

const AUTO_HEIGHT_LIMIT = 280;

export const TranslatorCard = () => {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('hi');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copied, setCopied] = useState(false);

  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  useEffect(() => {
    const textarea = textAreaRef.current;
    if (!textarea) {
      return;
    }

    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, AUTO_HEIGHT_LIMIT)}px`;
  }, [sourceText]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const characterCount = sourceText.length;
  const translationCount = history.length;
  const targetLanguageLabel = useMemo(
    () => SUPPORTED_LANGUAGES.find((language) => language.code === targetLang)?.name ?? targetLang,
    [targetLang],
  );

  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim()) {
      setError('Please enter text to translate');
      return;
    }

    if (sourceText.length > MAX_CHARACTERS) {
      setError(`Text exceeds maximum length of ${MAX_CHARACTERS} characters`);
      return;
    }

    setIsLoading(true);
    setError(undefined);
    setCopied(false);

    try {
      const response = await apiService.translate({
        text: sourceText,
        from: sourceLang,
        to: targetLang,
      });

      if (response.success && response.translatedText) {
        setTranslatedText(response.translatedText);
        addToHistory({
          originalText: sourceText,
          translatedText: response.translatedText,
          fromLang: sourceLang,
          toLang: targetLang,
        });
        setHistory(getHistory());
        return;
      }

      setError(response.message || 'Translation failed');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [sourceLang, sourceText, targetLang]);

  const handleSwapLanguages = useCallback(() => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
    setError(undefined);
    setCopied(false);
  }, [sourceLang, sourceText, targetLang, translatedText]);

  const handleClear = useCallback(() => {
    setSourceText('');
    setTranslatedText('');
    setError(undefined);
    setCopied(false);
  }, []);

  const handleCopy = useCallback(async () => {
    if (!translatedText) {
      return;
    }

    const success = await copyToClipboard(translatedText);
    if (!success) {
      return;
    }

    setCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
  }, [translatedText]);

  const handleSelectHistory = useCallback((item: HistoryItem) => {
    setSourceText(item.originalText);
    setTranslatedText(item.translatedText);
    setSourceLang(item.fromLang);
    setTargetLang(item.toLang);
    setError(undefined);
    setCopied(false);
  }, []);

  const handleClearHistory = useCallback(() => {
    clearHistory();
    setHistory([]);
  }, []);

  const sourceLabel = sourceLang === 'auto'
    ? 'Auto detect'
    : SUPPORTED_LANGUAGES.find((language) => language.code === sourceLang)?.name ?? sourceLang;

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(20rem,0.8fr)]">
      <section className="space-y-6">
        <div className="grid gap-4 rounded-2xl border border-slate-800/40 bg-slate-900/40 p-5 shadow-md lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end lg:p-6">
          <LanguageSelector label="From" value={sourceLang} onChange={setSourceLang} includeAuto />

            <div className="hidden lg:flex">
            <button
              type="button"
              onClick={handleSwapLanguages}
              disabled={isLoading}
                className="mt-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-slate-800/40 bg-slate-900/50 text-slate-200 transition duration-250 hover:-translate-y-0.5 hover:border-sky-400/25 hover:bg-sky-400/8 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Swap languages"
            >
              <ArrowLeftRight className="h-4.5 w-4.5" />
            </button>
          </div>

          <LanguageSelector label="To" value={targetLang} onChange={setTargetLang} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <TranslationPanel
            title="Source text"
            eyebrow="Input"
            description="Write or paste text, then translate with a single action."
            footer={
              <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
                <span>{characterCount.toLocaleString()} / {MAX_CHARACTERS.toLocaleString()} characters</span>
                <span className={characterCount > MAX_CHARACTERS * 0.9 ? 'text-amber-300' : ''}>
                  {sourceLabel}
                </span>
              </div>
            }
          >
            <div className="space-y-4">
              <textarea
                ref={textAreaRef}
                value={sourceText}
                onChange={(event) => setSourceText(event.target.value.slice(0, MAX_CHARACTERS))}
                placeholder="Enter text to translate..."
                className="min-h-[15rem] w-full resize-none rounded-xl border border-slate-800/40 bg-slate-900/60 p-4 text-base leading-7 text-white placeholder:text-slate-500 transition duration-250 hover:border-sky-400/20 focus:border-sky-400/40 focus:outline-none"
                disabled={isLoading}
                onKeyDown={(event) => {
                  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
                    event.preventDefault();
                    void handleTranslate();
                  }
                }}
              />

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-slate-950/45 px-4 py-3 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <MessageSquareText className="h-4 w-4 text-sky-300" />
                  <span>Keyboard shortcut</span>
                </div>
                <span className="rounded-full border border-white/8 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  Cmd/Ctrl + Enter
                </span>
              </div>
            </div>
          </TranslationPanel>

          <TranslationPanel
            title="Translated output"
            eyebrow="Result"
            description="Accurate translation rendered in a clean reading surface."
            footer={
              <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
                <span>{targetLanguageLabel}</span>
                <span>{translationCount.toLocaleString()} saved locally</span>
              </div>
            }
          >
            <ResultCard
              text={translatedText}
              isLoading={isLoading}
              error={error}
              copied={copied}
              onCopy={() => void handleCopy()}
            />
          </TranslationPanel>
        </div>

        <ActionButtons
          isLoading={isLoading}
          canTranslate={Boolean(sourceText.trim())}
          onTranslate={() => void handleTranslate()}
          onSwap={handleSwapLanguages}
          onClear={handleClear}
        />

            <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800/40 bg-slate-900/30 p-4 text-sm text-slate-400 shadow-sm">
            <p className="text-xs font-medium tracking-[0.2em] text-sky-300 uppercase">Characters</p>
            <p className="mt-3 text-2xl font-semibold text-white">{characterCount.toLocaleString()}</p>
            <p className="mt-2 leading-6">Live counter keeps the text length in view.</p>
          </div>
          <div className="rounded-lg border border-slate-800/40 bg-slate-900/30 p-4 text-sm text-slate-400 shadow-sm">
            <p className="text-xs font-medium tracking-[0.2em] text-sky-300 uppercase">History</p>
            <p className="mt-3 text-2xl font-semibold text-white">{history.length.toLocaleString()}</p>
            <p className="mt-2 leading-6">Recent translations stored locally on this device.</p>
          </div>
          <div className="rounded-lg border border-slate-800/40 bg-slate-900/30 p-4 text-sm text-slate-400 shadow-sm">
            <p className="text-xs font-medium tracking-[0.2em] text-sky-300 uppercase">Mode</p>
            <p className="mt-3 text-2xl font-semibold text-white">Fast</p>
            <p className="mt-2 leading-6">Press Ctrl or Cmd + Enter to translate instantly.</p>
          </div>
        </div>
      </section>

      <HistorySidebar
        history={history}
        onSelectItem={handleSelectHistory}
        onClearHistory={handleClearHistory}
      />
    </div>
  );
};
