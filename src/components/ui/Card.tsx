import type { ReactNode } from "react";

export function Card({ children, className = "", padding = true }: { children: ReactNode; className?: string; padding?: boolean }) {
  return (
    <div
      className={`rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 backdrop-blur-sm shadow-sm ${padding ? "p-5" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, icon }: { title: string; subtitle?: string; action?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-4">
      <div className="flex gap-3">
        {icon && <div className="mt-0.5 text-zinc-400 dark:text-zinc-500">{icon}</div>}
        <div>
          <h3 className="font-display text-sm font-semibold tracking-widest uppercase text-zinc-900 dark:text-zinc-100">{title}</h3>
          {subtitle && <p className="text-xs text-zinc-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardDivider() {
  return <div className="h-px bg-zinc-200 dark:bg-zinc-800 -mx-5 mb-4" />;
}
