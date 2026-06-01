import { Languages, ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { SUPPORTED_LANGUAGES } from '../utils/constants';

interface LanguageSelectorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  includeAuto?: boolean;
}

export const LanguageSelector = ({ 
  label, 
  value, 
  onChange, 
  includeAuto = false 
}: LanguageSelectorProps) => {
  const languages = includeAuto 
    ? [{ code: 'auto', name: 'Auto Detect' }, ...SUPPORTED_LANGUAGES]
    : SUPPORTED_LANGUAGES;

  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-slate-400 uppercase">
        <Languages className="h-3.5 w-3.5 text-sky-400" />
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-lg border border-slate-800/40 bg-slate-900/55 px-4 pr-11 text-sm text-white shadow-sm transition duration-200 hover:border-sky-400/25 focus:border-sky-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
      >
        {languages.map((lang: Language) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
      <div className="pointer-events-none relative -mt-10 flex justify-end pr-4 text-slate-400">
        <ChevronDown className="h-4 w-4" />
      </div>
    </div>
  );
};
