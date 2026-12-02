import { cn } from '@project/components/lib/utils';

export const LOGO_URL = '/logo.webp';

/** The animated Luna bloom. The gif has a black backdrop and padding, so it is cropped to the flower and blended onto the page. */
export function Logo({ className }: { className?: string; working?: boolean }) {
  return (
    <span className={cn('relative inline-block h-7 w-7 shrink-0', className)} aria-hidden>
      <img
        src={LOGO_URL}
        alt=""
        draggable={false}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[112%] w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
      />
    </span>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('logo-hover inline-flex items-center gap-2 text-[17px] font-semibold leading-none tracking-tight', className)}>
      <Logo className="h-[1.5em] w-[1.5em]" />
      <span className="translate-y-[0.5px]">
        Plex
        <span className="text-[hsl(221_83%_53%)]">One</span>
      </span>
    </span>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('animate-twinkle text-white', className)} aria-hidden>
      <path fill="currentColor" d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z" />
    </svg>
  );
}

export function Moon({ className }: { className?: string }) {
  return (
    <div className={cn('pointer-events-none relative', className)} aria-hidden>
      <div className="absolute inset-0 rounded-full shadow-[-14px_0_40px_-6px_hsl(var(--glow)/0.6)]" />
      <div className="absolute inset-0 rounded-full shadow-[inset_10px_0_0_0_hsl(213_100%_75%)]" />
    </div>
  );
}
