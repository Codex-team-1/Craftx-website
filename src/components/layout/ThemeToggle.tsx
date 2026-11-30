import { useTranslation } from 'react-i18next';
import { AnimatedSunMoonIcon } from '@/components/icons/AnimatedIcons';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/useTheme';

export interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  const isDark = theme === 'dark';
  const label = isDark ? t('common.themeToggleLight') : t('common.themeToggleDark');

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={className}
    >
      <AnimatedSunMoonIcon isDark={isDark} />
    </Button>
  );
}
