import { ArrowRightLeft, Languages, Sparkles } from 'lucide-react';

interface HeaderProps {
  isOnline: boolean;
  isChecking: boolean;
}

export const Header = ({ isOnline, isChecking }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800/40 bg-slate-900/60 shadow-sm">
            <Languages className="h-5 w-5 text-sky-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold tracking-[0.2em] text-slate-300 uppercase">
              <span>CodeAlpha</span>
              <span className="text-slate-600">/</span>
              <span>Translator</span>
            </div>
            <p className="text-sm text-slate-400">
              Premium translation workspace powered by Azure
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-slate-800/40 bg-slate-900/50 px-4 py-2 text-sm text-slate-300 shadow-sm">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isChecking
                ? 'animate-pulse bg-slate-500'
                : isOnline
                  ? 'bg-emerald-400 ring-2 ring-emerald-400/25'
                  : 'bg-amber-400 ring-2 ring-amber-400/25'
            }`}
          />
          <span className="hidden sm:inline">
            {isChecking ? 'Checking backend' : isOnline ? 'Backend online' : 'Backend offline'}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-800/36 bg-slate-900/60 px-3 py-1 text-xs text-slate-400">
            <Sparkles className="h-3.5 w-3.5" />
            Cmd/Ctrl + Enter
          </span>
          <span className="hidden md:inline-flex items-center gap-1 rounded-full border border-slate-800/36 bg-slate-900/60 px-3 py-1 text-xs text-slate-400">
            <ArrowRightLeft className="h-3.5 w-3.5" />
            Swap instantly
          </span>
        </div>
      </div>
    </header>
  );
};
