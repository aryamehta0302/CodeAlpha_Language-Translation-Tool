import { ArrowLeftRight, Loader2, Sparkles, Trash2 } from 'lucide-react';

interface ActionButtonsProps {
  isLoading: boolean;
  canTranslate: boolean;
  onTranslate: () => void;
  onSwap: () => void;
  onClear: () => void;
}

export const ActionButtons = ({
  isLoading,
  canTranslate,
  onTranslate,
  onSwap,
  onClear,
}: ActionButtonsProps) => {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-800/40 bg-slate-900/40 p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onTranslate}
          disabled={isLoading || !canTranslate}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-900 shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {isLoading ? 'Translating' : 'Translate'}
        </button>

        <button
          type="button"
          onClick={onSwap}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-800/40 bg-slate-900/50 px-5 py-3 text-sm font-medium text-slate-200 transition duration-200 hover:border-sky-400/30 hover:bg-sky-400/8 hover:text-white disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
        >
          <ArrowLeftRight className="h-4 w-4" />
          Swap languages
        </button>
      </div>

      <button
        type="button"
        onClick={onClear}
        disabled={isLoading}
        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-800/40 bg-slate-900/50 px-5 py-3 text-sm font-medium text-slate-300 transition duration-200 hover:border-rose-400/30 hover:bg-rose-400/8 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
      >
        <Trash2 className="h-4 w-4" />
        Clear canvas
      </button>
    </div>
  );
};