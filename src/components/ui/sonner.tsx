import { Toaster as SonnerToaster, type ToasterProps } from 'sonner';
import { useTheme } from '@/contexts/useTheme';

export function Toaster(props: ToasterProps) {
  const { theme } = useTheme();

  return (
    <SonnerToaster
      theme={theme}
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            'rounded-control border border-border bg-surface text-fg shadow-raised font-sans',
          title: 'font-heading text-small font-bold text-fg',
          description: 'text-caption text-fg-muted',
          actionButton: 'rounded-[8px] bg-accent text-white text-caption font-medium px-3 py-1.5',
          cancelButton: 'rounded-[8px] bg-surface-muted text-fg text-caption font-medium px-3 py-1.5',
        },
      }}
      {...props}
    />
  );
}
