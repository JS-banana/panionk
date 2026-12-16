'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export function Reveal({ children, id, className }: { children: ReactNode; id?: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const belowFold = node.getBoundingClientRect().top > window.innerHeight * 0.96;
    if (reduced || !belowFold || !('IntersectionObserver' in window)) {
      return;
    }

    setShown(false);

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const classes = ['reveal', shown ? 'in' : '', className ?? ''].filter(Boolean).join(' ');

  return (
    <section id={id} ref={ref} className={classes}>
      {children}
    </section>
  );
}
