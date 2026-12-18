import { Search, X } from 'lucide-react';
import { useId } from 'react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  label?: string;
  size?: 'lg' | 'md';
  tone?: 'light' | 'onDark';
  autoFocus?: boolean;
}

export function SearchBox({ value, onChange, onSubmit, placeholder = 'What would you like to accomplish?', label = 'Search skills', size = 'lg', tone = 'light', autoFocus }: Props) {
  const id = useId();
  const h = size === 'lg' ? 'h-14 text-base sm:h-[60px] sm:text-[17px]' : 'h-12 text-[15px]';
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="relative w-full"
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" strokeWidth={1.75} aria-hidden="true" />
      <input
        id={id}
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
        className={`w-full rounded-xl bg-white pl-12 pr-12 text-ink placeholder:text-muted outline-none transition-shadow duration-200 [&::-webkit-search-cancel-button]:hidden ${h} ${
          tone === 'onDark'
            ? 'shadow-[0_1px_0_rgba(255,255,255,0.1),0_12px_32px_-12px_rgba(0,0,0,0.5)] focus:shadow-[0_0_0_3px_rgba(165,180,252,0.6)]'
            : 'shadow-[inset_0_0_0_1px_var(--color-line-strong)] focus:shadow-[inset_0_0_0_1px_var(--color-accent),0_0_0_3px_#e0e7ff]'
        }`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-muted hover:text-ink"
          aria-label="Clear search"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
