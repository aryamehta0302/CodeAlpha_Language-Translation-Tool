import { Copy, CopyCheck, Loader2, Sparkles } from 'lucide-react';

interface ResultCardProps {
  text: string;
  isLoading: boolean;
  error?: string;
  copied: boolean;
  onCopy: () => void;
}

export const ResultCard = ({ text, isLoading, error, copied, onCopy }: ResultCardProps) => {
  if (error) {
    return (
      <div className="flex h-full min-h-[18rem] flex-col justify-center rounded-lg border border-rose-400/18 bg-rose-400/8 p-5">
        <p className="text-sm font-medium text-rose-200">Translation error</p>
        <p className="mt-2 text-sm leading-6 text-rose-100/90">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[18rem] flex-col justify-between rounded-[1.35rem] border border-white/8 bg-slate-950/60 p-5">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin text-sky-300" />
          Generating translation
        </div>
        <div className="mt-8 space-y-3">
          <div className="h-4 w-5/6 animate-pulse rounded-full bg-white/8" />
          <div className="h-4 w-4/6 animate-pulse rounded-full bg-white/8" />
          <div className="h-4 w-3/5 animate-pulse rounded-full bg-white/8" />
        </div>
        <div className="mt-8 flex items-center gap-2 text-xs text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-sky-300" />
          Waiting for Azure Translator response
        </div>
      </div>
    );
  }

    return (
    <div className="relative flex min-h-[18rem] flex-col rounded-lg border border-slate-800/40 bg-slate-900/55 p-5">
      <div className="flex items-center justify-between gap-4 border-b border-slate-800/36 pb-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-sky-300 uppercase">Output</p>
          <p className="mt-1 text-sm text-slate-400">Accurate translation result</p>
        </div>

        <button
          type="button"
          onClick={onCopy}
          disabled={!text}
          className="inline-flex items-center gap-2 rounded-full border border-slate-800/40 bg-slate-900/50 px-4 py-2 text-sm font-medium text-slate-200 transition duration-200 hover:border-sky-400/30 hover:bg-sky-400/8 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copied ? <CopyCheck className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 pt-5">
        <div aria-live="polite" role="region" className="min-h-[8rem] whitespace-pre-wrap text-[1.05rem] leading-8 tracking-[-0.01em] text-white/95 animate-fade-in">
          {text || <span className="text-slate-500">Translation will appear here.</span>}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/8 pt-4 text-xs text-slate-500">
          <span>Optimized for clear, natural output</span>
          {copied ? <span className="text-emerald-300">Copied to clipboard</span> : null}
        </div>
      </div>
    </div>
  );
};