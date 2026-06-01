import { ReactNode } from 'react';

interface TranslationPanelProps {
  title: string;
  eyebrow: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export const TranslationPanel = ({
  title,
  eyebrow,
  description,
  children,
  footer,
  className = '',
}: TranslationPanelProps) => {
  return (
    <section
      className={`flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/8 bg-white/[0.04] shadow-[0_16px_70px_rgba(2,6,23,0.34)] backdrop-blur-2xl ${className}`}
    >
      <div className="border-b border-white/8 px-5 py-4 sm:px-6">
        <p className="text-xs font-medium tracking-[0.22em] text-sky-300 uppercase">{eyebrow}</p>
        <div className="mt-2 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-[-0.03em] text-white sm:text-xl">
              {title}
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 py-5 sm:px-6">{children}</div>

      {footer ? <div className="border-t border-white/8 px-5 py-4 sm:px-6">{footer}</div> : null}
    </section>
  );
};