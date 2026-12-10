'use client';

import { useEffect, useRef } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import { profile } from '@/data/portfolio';
import styles from './cv-dropdown.module.css';

const options = [
  { label: 'Full-Stack & AI Software Engineer CV', href: profile.resume },
  { label: 'AI/ML & NLP/LLM Engineer CV', href: '/Faizan_Yousaf_AI_ML_NLP_LLM.pdf' },
  { label: 'Software Quality Assurance (QA) Engineer CV', href: '/Faizan_Yousaf_SQA_Engineer.pdf' },
  { label: 'DevOps Engineer CV', href: '/Faizan_Yousaf_DevOps_Engineer.pdf' },
];

export function CvDropdown({ onDownload }: { onDownload?: () => void }) {
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    function dismiss(event: Event) {
      const menu = details.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);

  return (
    <details ref={details} className={styles.root} onKeyDown={event => {
      if (event.key === 'Escape' && event.currentTarget.open) {
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.open = false;
        trigger.current?.focus();
      }
    }}>
      <summary ref={trigger} className={`button button-outline ${styles.trigger}`}>
        Download CV <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <ul className={styles.panel}>
        {options.map(({ label, href }) => (
          <li key={href}><a href={href} download onClick={() => {
            if (details.current) details.current.open = false;
            trigger.current?.focus();
            onDownload?.();
          }}>{label}<Download size={17} aria-hidden="true" /></a></li>
        ))}
      </ul>
    </details>
  );
}
