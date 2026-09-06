type IconProps = {
  className?: string;
};

function base(className = "", size = 14): { className: string; width: number; height: number } {
  return { className, width: size, height: size };
}

export function D20Icon({ className = "" }: IconProps) {
  const p = base(className);
  return (
    <svg viewBox="0 0 24 24" width={p.width} height={p.height} className={p.className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M12 2.5 20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5Z" />
      <path d="M12 2.5v6.2L3.5 7.5M12 8.7l8.5-1.2M12 8.7V21.5M7.5 12.4l4.5 2.6 4.5-2.6M7.5 12.4 3.9 8.2M16.5 12.4l3.6-4.2" strokeWidth={1.4} />
    </svg>
  );
}

export function MinusIcon({ className = "" }: IconProps) {
  const p = base(className);
  return (
    <svg viewBox="0 0 24 24" width={p.width} height={p.height} className={p.className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  );
}

export function PlusIcon({ className = "" }: IconProps) {
  const p = base(className);
  return (
    <svg viewBox="0 0 24 24" width={p.width} height={p.height} className={p.className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function XIcon({ className = "" }: IconProps) {
  const p = base(className);
  return (
    <svg viewBox="0 0 24 24" width={p.width} height={p.height} className={p.className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function SunIcon({ className = "" }: IconProps) {
  const p = base(className, 15);
  return (
    <svg viewBox="0 0 24 24" width={p.width} height={p.height} className={p.className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </svg>
  );
}

export function MoonIcon({ className = "" }: IconProps) {
  const p = base(className, 15);
  return (
    <svg viewBox="0 0 24 24" width={p.width} height={p.height} className={p.className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13.5A8 8 0 0 1 10.5 4 8 8 0 1 0 20 13.5Z" />
    </svg>
  );
}
