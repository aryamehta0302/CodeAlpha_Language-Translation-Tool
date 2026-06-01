import { HistoryItem } from '../types';
import { SUPPORTED_LANGUAGES } from '../utils/constants';
import { Clock3, History, Trash2 } from 'lucide-react';

interface HistorySidebarProps {
  history: HistoryItem[];
  onSelectItem: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

const languageLabel = (code: string) => {
  const match = SUPPORTED_LANGUAGES.find((language) => language.code === code);
  return code === 'auto' ? 'Auto detect' : match?.name ?? code.toUpperCase();
};

const formatTime = (timestamp: number) => {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (minutes < 1) {
    return 'Just now';
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  if (hours < 24) {
    return `${hours}h ago`;
  }

  return new Date(timestamp).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
};

export const HistorySidebar = ({ history, onSelectItem, onClearHistory }: HistorySidebarProps) => {
  return (
    <aside className="h-full rounded-[1.75rem] border border-white/8 bg-white/[0.04] p-5 shadow-[0_16px_70px_rgba(2,6,23,0.34)] backdrop-blur-2xl">
      <div className="flex items-center justify-between gap-4 border-b border-white/8 pb-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-sky-300 uppercase">History</p>
          <h2 className="mt-2 flex items-center gap-2 text-lg font-semibold tracking-[-0.03em] text-white">
            <History className="h-4.5 w-4.5 text-sky-300" />
            Recent translations
          </h2>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          disabled={history.length === 0}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition duration-300 hover:border-rose-400/30 hover:bg-rose-400/10 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear all
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {history.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-500">
            Your latest translations will appear here and remain stored locally.
          </div>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              className="group w-full rounded-2xl border border-white/8 bg-slate-950/55 p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-sky-400/25 hover:bg-slate-900/80"
            >
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                <span>{languageLabel(item.fromLang)} → {languageLabel(item.toLang)}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock3 className="h-3 w-3" />
                  {formatTime(item.timestamp)}
                </span>
              </div>
              <p className="mt-3 max-h-12 overflow-hidden text-sm leading-6 text-slate-200">
                {item.originalText}
              </p>
              <div className="mt-3 border-t border-white/8 pt-3 text-sm leading-6 text-slate-400">
                {item.translatedText}
              </div>
            </button>
          ))
        )}
      </div>
    </aside>
  );
};