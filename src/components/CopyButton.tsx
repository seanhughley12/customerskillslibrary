import { Check, Link as LinkIcon, Copy } from 'lucide-react';
import { useCopy } from '../hooks/useCopy.ts';

/** Copies a link or a short message. Feedback is shown on the button itself and announced politely. */
export function CopyButton({ text, label, icon = 'link', variant = 'secondary', className = '' }: { text: string; label: string; icon?: 'link' | 'copy'; variant?: 'secondary' | 'quiet'; className?: string }) {
  const { copied, copy } = useCopy();
  const Icon = copied === 'ok' ? Check : icon === 'link' ? LinkIcon : Copy;
  const cls = variant === 'secondary' ? 'btn btn-secondary' : 'btn min-h-11 px-3 text-subtle hover:text-ink';
  return (
    <button type="button" onClick={() => copy(text)} className={`${cls} ${className}`} data-testid="copy-button" data-copy-text={text}>
      <Icon className="size-4" aria-hidden="true" />
      <span>{copied === 'ok' ? 'Copied' : copied === 'error' ? 'Press Ctrl+C to copy' : label}</span>
      <span className="sr-only" aria-live="polite">
        {copied === 'ok' ? 'Copied to clipboard' : ''}
      </span>
    </button>
  );
}
