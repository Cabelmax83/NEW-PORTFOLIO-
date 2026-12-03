import React from 'react';
import { ArrowUp, Globe, Lock } from 'lucide-react';
import {
  SUPPORTED_LANGUAGES,
  UI_STRINGS,
  type SupportedLanguage,
  type UiStrings,
} from '../data/translations';
import type { SiteContent } from '../types/portfolio';

interface FooterProps {
  site: SiteContent['site'];
  isAdmin: boolean;
  language: SupportedLanguage;
  languageLabel?: string;
  ui?: UiStrings['footer'];
  onChangeLanguage: (lang: SupportedLanguage) => void;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  site,
  isAdmin,
  language,
  languageLabel = UI_STRINGS.en.languageLabel,
  ui = UI_STRINGS.en.footer,
  onChangeLanguage,
  onNavigate,
  onOpenAdmin,
}) => {
  return (
    <footer className="border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pb-20 md:pb-8 pt-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
        <div>
          <p className="font-medium text-slate-900 dark:text-zinc-100">
            {site.brandName} · {new Date().getFullYear()}
          </p>
          <p className="mt-0.5 text-xs">{site.footerBio}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => onNavigate('apropos')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            {site.footerLinks.aproposLabel}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            {site.footerLinks.servicesLabel}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projets')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            {site.footerLinks.projetsLabel}
          </button>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <Lock className="w-3 h-3" aria-hidden="true" />
            <span>{isAdmin ? ui.adminStudio : ui.admin}</span>
          </button>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-200 bg-white dark:bg-zinc-950">
            <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
            <select
              aria-label={languageLabel}
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
              className="bg-transparent text-xs font-medium text-slate-700 dark:text-zinc-200 focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option
                  key={lang.code}
                  value={lang.code}
                  className="bg-white dark:bg-zinc-900 text-slate-900 dark:text-zinc-100"
                >
                  {lang.shortLabel}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('accueil')}
            aria-label={ui.backToTopAria}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{site.footerLinks.topLabel}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
