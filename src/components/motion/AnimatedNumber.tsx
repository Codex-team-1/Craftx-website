import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

export interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  prefix?: string;
  format?: (val: number) => string;
  duration?: number;
  className?: string;
}

/**
 * Smooth spring/ease-out numeric ticker for studio metrics.
 * Inspired by Magic UI NumberTicker & Motion Primitives AnimatedNumber.
 */
export function AnimatedNumber({
  value,
  suffix = '',
  prefix = '',
  format,
  duration = 0.65,
  className,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion() ?? false;
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);
  const currentRef = useRef(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      currentRef.current = value;
      return;
    }
    if (!inView) {
      return;
    }

    const from = currentRef.current;
    const controls = animate(from, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        const rounded = Math.round(latest);
        currentRef.current = rounded;
        setDisplayValue(rounded);
      },
    });

    return () => {
      controls.stop();
    };
  }, [duration, inView, prefersReduced, value]);

  const formatted = format ? format(displayValue) : String(displayValue);

  return (
    <span ref={ref} dir="ltr" className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
