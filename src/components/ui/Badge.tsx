export function Badge({ children, tone = "zinc" }: { children: React.ReactNode; tone?: "zinc" | "amber" | "red" | "emerald" | "sky" }) {
  const tones: Record<string, string> = {
    zinc: "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700",
    amber: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/20",
    red: "bg-red-500/10 dark:bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/20",
    emerald: "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
    sky: "bg-sky-500/10 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/20",
  };
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${tones[tone]}`}>{children}</span>;
}
