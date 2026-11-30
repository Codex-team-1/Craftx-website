import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatedLanguagesIcon } from '@/components/icons/AnimatedIcons';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
 * Compact modern icon button language switcher opening a dropdown list of available languages.
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const activeLang = (i18n.resolvedLanguage ?? 'en') as AppLanguage;

  const handleSelect = (nextValue: string) => {
    const lang = nextValue as AppLanguage;
    if (lang === activeLang || !SUPPORTED_LANGUAGES.includes(lang)) {
      return;
    }
    void i18n.changeLanguage(lang);
    trackEvent('language_change', { from: activeLang, to: lang });
  };

  const activeMeta = LANGUAGE_LABELS[activeLang];

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`${t('common.languageLabel')}: ${activeMeta.nativeName}`}
          title={`${t('common.languageLabel')} (${activeMeta.short})`}
          onMouseEnter={() => {
            setHovered(true);
          }}
          onMouseLeave={() => {
            setHovered(false);
          }}
          className={cn(
            'hover:border-brand-xblue/50 hover:text-accent-text',
            open && 'border-brand-xblue/60 bg-accent-soft text-accent-text',
            className,
          )}
        >
          <AnimatedLanguagesIcon size={19} hovered={hovered || open} />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-[11.5rem]">
        <DropdownMenuLabel>{t('common.languageLabel')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={activeLang} onValueChange={handleSelect}>
          {SUPPORTED_LANGUAGES.map((lang) => {
            const meta = LANGUAGE_LABELS[lang];
            const isSelected = lang === activeLang;
            return (
              <DropdownMenuRadioItem
                key={lang}
                value={lang}
                className="flex items-center justify-between gap-3"
              >
                <span className={cn('font-medium', isSelected && 'font-semibold text-accent-text')}>
                  {meta.nativeName}
                </span>
                <span
                  dir="ltr"
                  className={cn(
                    'ms-auto rounded bg-bg-subtle px-1.5 py-0.5 font-mono text-[10px] font-semibold',
                    isSelected ? 'bg-accent-soft text-accent-text' : 'text-fg-muted',
                  )}
                >
                  {meta.short}
                </span>
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
