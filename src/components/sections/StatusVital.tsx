import { Card, CardHeader } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import type { FichaState } from "@/types/ficha";
import { useState, useEffect } from "react";
import { useTranslation } from "@/i18n/context";

export function StatusVital({
  ficha,
  onUpdate,
}: {
  ficha: FichaState;
  onUpdate: (updater: (prev: FichaState) => FichaState) => void;
}) {
  const { t } = useTranslation();
  const vidaText = `${ficha.vida.min || ""}/${ficha.vida.max || ""}`;
  const [vidaInput, setVidaInput] = useState(vidaText);

  useEffect(() => {
    setVidaInput(`${ficha.vida.min || ""}/${ficha.vida.max || ""}`);
  }, [ficha.vida.min, ficha.vida.max]);

  const commitVida = () => {
    const [min = "", max = ""] = vidaInput.split("/");
    onUpdate((prev) => ({ ...prev, vida: { ...prev.vida, min: min.trim(), max: max.trim() } }));
  };

  const condicoes: Array<{ id: FichaState["condicao"]; labelKey: string; tone: string }> = [
    { id: "normal", labelKey: "field.conditionNormal", tone: "bg-emerald-500" },
    { id: "ferido", labelKey: "field.conditionWounded", tone: "bg-amber-500" },
    { id: "morrendo", labelKey: "field.conditionDying", tone: "bg-red-500" },
    { id: "morto", labelKey: "field.conditionDead", tone: "bg-zinc-600" },
  ];

  const stats = [
    { key: "armorClass", labelKey: "field.armorClass", value: ficha.armorClass },
    { key: "movimento", labelKey: "field.movement", value: ficha.movimento },
    { key: "spellsSlots", labelKey: "field.passivePerception", value: ficha.spellsSlots },
    { key: "profBonus", labelKey: "field.profBonus", value: ficha.profBonus },
  ] as const;

  const hitDice = [
    { key: "hitDiceValue", labelKey: "field.hitDice", value: ficha.hitDiceValue },
    { key: "hitDiceQuantity", labelKey: "field.hitDiceQty", value: ficha.hitDiceQuantity },
  ] as const;

  return (
    <Card>
      <CardHeader title={t("section.status.title")} subtitle={t("section.status.subtitle")} icon={<span className="text-amber-500">◆</span>} />
      <div className="space-y-5">
        <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] tracking-widest uppercase text-zinc-500">{t("field.life")}</span>
            <span className="text-[11px] text-zinc-500">{t("field.lifeHint")}</span>
          </div>
          <input
            value={vidaInput}
            onChange={(e) => setVidaInput(e.target.value)}
            onBlur={commitVida}
            onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
            placeholder="0 / 0"
            className="w-full text-center text-xl font-bold tracking-tight bg-transparent border-none focus:outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-700"
          />
          <div className="mt-3">
            <div className="h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-red-500 transition-all"
                style={{
                  width: (() => {
                    const min = parseFloat(ficha.vida.min) || 0;
                    const max = parseFloat(ficha.vida.max) || 1;
                    const pct = Math.max(0, Math.min(100, (min / max) * 100));
                    return `${pct}%`;
                  })(),
                }}
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {condicoes.map((c) => (
              <button
                key={c.id}
                onClick={() => onUpdate((prev) => ({ ...prev, condicao: c.id }))}
                className={`rounded-lg border px-2 py-2 text-xs font-medium transition flex flex-col items-center gap-1.5 ${
                  ficha.condicao === c.id ? "bg-zinc-900 dark:bg-zinc-800 border-zinc-900 dark:border-zinc-700 text-white dark:text-zinc-100" : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${c.tone}`} />
                {t(c.labelKey as never)}
              </button>
            ))}
          </div>

          {ficha.condicao === "morrendo" && (
            <div className="mt-4 rounded-lg border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 p-3 grid grid-cols-2 gap-3">
              <div>
                <div className="text-[11px] tracking-widest uppercase text-red-700 dark:text-red-300/80 mb-1">{t("field.deathSaveSuccess")}</div>
                <div className="flex gap-1.5">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-2.5 flex-1 rounded-full bg-red-200 dark:bg-red-900/50 border border-red-300 dark:border-red-800/50" />
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[11px] tracking-widest uppercase text-red-700 dark:text-red-300/80 mb-1">{t("field.deathSaveFailure")}</div>
                <div className="flex gap-1.5">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-2.5 flex-1 rounded-full bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700" />
                  ))}
                </div>
              </div>
              <p className="col-span-2 text-[11px] text-zinc-500">{t("field.deathSaveHint")}</p>
            </div>
          )}
        </div>

        <div>
          <label className="text-[11px] tracking-widest uppercase text-zinc-500 flex items-center justify-between">
            {t("field.tempLife")}
            <span className="text-[10px] normal-case tracking-normal text-zinc-500">{t("field.tempLifeHint")}</span>
          </label>
          <Input
            value={ficha.vida.temporaria}
            onChange={(e) => onUpdate((prev) => ({ ...prev, vida: { ...prev.vida, temporaria: e.target.value } }))}
            placeholder="0"
            className="mt-1.5 text-center"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map((s) => (
            <label key={s.key} className="flex flex-col gap-1.5">
              <span className="text-[11px] tracking-widest uppercase text-zinc-500 text-center leading-tight">{t(s.labelKey as never)}</span>
              <input
                value={s.value}
                onChange={(e) => onUpdate((prev) => ({ ...prev, [s.key]: e.target.value }))}
                className="rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-2 py-2 text-center text-sm font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-[260px]">
          {hitDice.map((s) => (
            <label key={s.key} className="flex flex-col gap-1.5">
              <span className="text-[11px] tracking-widest uppercase text-zinc-500 text-center">{t(s.labelKey as never)}</span>
              <input
                value={s.value}
                onChange={(e) => onUpdate((prev) => ({ ...prev, [s.key]: e.target.value }))}
                className="rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-2 py-2 text-center text-sm font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
            </label>
          ))}
        </div>
      </div>
    </Card>
  );
}
