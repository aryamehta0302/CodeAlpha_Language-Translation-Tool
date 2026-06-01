export const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-slate-800/40 bg-slate-900/40 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-400 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <p>AI Language Translator © 2026</p>
        <div className="flex items-center gap-4">
          <p className="text-slate-500">Built for polished, accurate translation workflows</p>
          <p className="text-slate-400">Completed by Arya Mehta</p>
        </div>
      </div>
    </footer>
  );
};