import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, type AppLanguage } from '@/i18n';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const LANGUAGE_LABELS: Record<AppLanguage, { short: string; nativeName: string }> = {
  ar: { short: 'AR', nativeName: 'العربية' },
  fr: { short: 'FR', nativeName: 'Français' },
  en: { short: 'EN', nativeName: 'English' },
};

export interface LanguageSwitcherProps {
  className?: string;
}

/**
 * Pill language switcher matching CraftX Design System page 3 navbar.
 * Persists choice to localStorage via i18next languageChanged listener.
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const activeLang = (i18n.resolvedLanguage ?? 'en') as AppLanguage;

  const handleSelect = (lang: AppLanguage) => {
    if (lang === activeLang) {
      return;
    }
    void i18n.changeLanguage(lang);
    trackEvent('language_change', { from: activeLang, to: lang });
  };

  return (
    <div
      role="group"
      aria-label={t('common.languageLabel')}
      dir="ltr"
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-surface p-1',
        className,
      )}
    >
      {SUPPORTED_LANGUAGES.map((lang) => {
        const isActive = activeLang === lang;
        const meta = LANGUAGE_LABELS[lang];
        return (
          <button
            key={lang}
            type="button"
            onClick={() => {
              handleSelect(lang);
            }}
            aria-pressed={isActive}
            aria-label={meta.nativeName}
            className={cn(
              'inline-flex h-7 min-w-[2.25rem] items-center justify-center rounded-full px-2.5 text-caption font-semibold',
              'transition-colors duration-fast ease-craft',
              'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40',
              isActive
                ? 'bg-ink-950 text-white dark:bg-ink-50 dark:text-ink-950'
                : 'text-fg-muted hover:text-fg',
            )}
          >
            {meta.short}
          </button>
        );
      })}
    </div>
  );
}
