import { BadgeCheck, Star } from 'lucide-react';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { CardContent, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  className?: string;
}

export function TestimonialCard({ quote, author, role, className }: TestimonialCardProps) {
  return (
    <SpotlightCard
      cutCorner
      className={cn('h-full p-6 hover:-translate-y-0.5 hover:shadow-raised', className)}
    >
      <div className="flex h-full flex-col justify-between">
        <CardContent className="flex flex-col gap-4 p-0">
          <div className="flex items-center justify-between">
            {/* Entypo-inspired crisp geometric Quote mark */}
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-accent-soft-border bg-accent-soft text-accent-text">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.57-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>
            </span>

            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={String(idx)} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <BadgeCheck className="h-4 w-4 text-brand-xblue" aria-hidden="true" />
            </div>
          </div>
          <blockquote className="text-body text-fg leading-relaxed">“{quote}”</blockquote>
        </CardContent>

        <CardFooter className="mt-6 flex flex-col items-start gap-0.5 border-t border-border/80 p-0 pt-5">
          <p className="font-heading text-small font-bold text-fg">{author}</p>
          <p className="text-caption text-fg-muted">{role}</p>
        </CardFooter>
      </div>
    </SpotlightCard>
  );
}
