import { useEffect } from "react";
import type { ModalResult } from "@/types/ficha";
import { useTranslation } from "@/i18n/context";
import { XIcon } from "@/components/ui/icons";

export function DiceModal({ isOpen, onClose, result }: { isOpen: boolean; onClose: () => void; result: ModalResult | null }) {
  const { t } = useTranslation();
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !result) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button aria-label={t("common.close")} onClick={onClose} className="absolute inset-0 bg-black/60 dark:bg-black/70 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dice-modal-title"
        className="relative w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden"
      >
        <div className="px-6 pt-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="dice-modal-title" className="font-display text-sm font-semibold tracking-widest uppercase text-zinc-900 dark:text-zinc-100">{result.title}</h2>
              {result.subtitle && <p className="text-xs text-amber-600 dark:text-amber-400 mt-1 font-medium">{result.subtitle}</p>}
              <p className="text-[11px] text-zinc-500 mt-1">{result.diceType}</p>
            </div>
            <button
              onClick={onClose}
              aria-label={t("common.close")}
              className="h-8 w-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 grid place-items-center text-sm border border-zinc-200 dark:border-zinc-700"
            >
              <XIcon />
            </button>
          </div>
        </div>

        <div className="px-6 py-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {result.rolls.map((r, i) => (
              <div key={i} className={`rounded-xl border p-4 text-center ${r.highlight ? "border-amber-500/40 bg-amber-500/10" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950"}`}>
                <div className="text-[11px] tracking-widest uppercase text-zinc-500">{r.label}</div>
                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1 tracking-tight">{r.value}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-4 flex items-center justify-between">
            <span className="text-xs tracking-widest uppercase text-zinc-500">{t("dice.total")}</span>
            <span className="text-3xl font-black tracking-tight text-amber-600 dark:text-amber-400">{result.total}</span>
          </div>
        </div>

        <div className="px-6 pb-6 flex justify-end">
          <button onClick={onClose} className="rounded-lg bg-zinc-900 dark:bg-zinc-800 hover:bg-zinc-800 dark:hover:bg-zinc-700 text-white dark:text-zinc-100 px-4 py-2 text-sm font-medium border border-zinc-200 dark:border-zinc-700">
            {t("dice.close")}
          </button>
        </div>
      </div>
    </div>
  );
}
