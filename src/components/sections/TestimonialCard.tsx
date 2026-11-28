import { Quote } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  className?: string;
}

export function TestimonialCard({ quote, author, role, className }: TestimonialCardProps) {
  return (
    <Card
      cutCorner
      className={cn('flex h-full flex-col justify-between p-6', className)}
    >
      <CardContent className="p-0 flex flex-col gap-4">
        <Quote className="h-6 w-6 text-xblue/70" strokeWidth={1.75} aria-hidden="true" />
        <blockquote className="text-body text-fg leading-relaxed">“{quote}”</blockquote>
      </CardContent>

      <CardFooter className="p-0 pt-6 mt-6 border-t border-border flex flex-col items-start gap-0.5">
        <p className="font-heading text-small font-bold text-fg">{author}</p>
        <p className="text-caption text-fg-muted">{role}</p>
      </CardFooter>
    </Card>
  );
}
