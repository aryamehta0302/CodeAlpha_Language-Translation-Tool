import { ReactNode } from 'react';
import { Languages, Sparkles, ShieldCheck, WandSparkles } from 'lucide-react';

interface TranslatorLayoutProps {
  children: ReactNode;
  isServerOnline: boolean;
  isCheckingServer: boolean;
}

export const TranslatorLayout = ({
  children,
  isServerOnline,
  isCheckingServer,
}: TranslatorLayoutProps) => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
      <section className="overflow-hidden rounded-2xl border border-slate-800/40 bg-slate-900/40 p-6 shadow-md backdrop-blur-sm sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/12 bg-sky-400/6 px-4 py-2 text-xs font-medium tracking-[0.12em] text-sky-200 uppercase">
              <WandSparkles className="h-3.5 w-3.5" />
              Premium translation workspace
            </div>
            <div className="space-y-3">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
                Translate with the feel of a modern product, not a demo.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
                A refined, responsive translator with polished motion, local history,
                and a focused workflow for fast language conversion.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:w-[28rem]">
            <div className="rounded-2xl border border-white/8 bg-slate-950/60 p-4 shadow-[0_12px_40px_rgba(2,6,23,0.28)]">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Sparkles className="h-4 w-4 text-sky-300" />
                Workflow
              </div>
              <p className="mt-3 text-2xl font-semibold text-white">Fast</p>
              <p className="mt-1 text-sm text-slate-500">Keyboard-first, minimal friction</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-slate-950/60 p-4 shadow-[0_12px_40px_rgba(2,6,23,0.28)]">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Languages className="h-4 w-4 text-sky-300" />
                Languages
              </div>
              <p className="mt-3 text-2xl font-semibold text-white">9+</p>
              <p className="mt-1 text-sm text-slate-500">Supported by Azure Translator</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-slate-950/60 p-4 shadow-[0_12px_40px_rgba(2,6,23,0.28)]">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <ShieldCheck className="h-4 w-4 text-emerald-300" />
                Backend
              </div>
              <p className="mt-3 text-2xl font-semibold text-white">
                {isCheckingServer ? '...' : isServerOnline ? 'Ready' : 'Offline'}
              </p>
              <p className="mt-1 text-sm text-slate-500">Live health check enabled</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)]">{children}</div>
    </div>
  );
};