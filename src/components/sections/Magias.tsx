import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MinusIcon, PlusIcon, XIcon } from "@/components/ui/icons";
import type { FichaState } from "@/types/ficha";
import { useTranslation } from "@/i18n/context";

export function Magias({
  spells,
  onUpdate,
}: {
  spells: FichaState["spellsSlotsArray"];
  onUpdate: (next: FichaState["spellsSlotsArray"]) => void;
}) {
  const { t, td } = useTranslation();
  const [openLevels, setOpenLevels] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    spells.forEach((s) => (init[s.nivel] = true));
    return init;
  });

  const toggle = (nivel: string) => setOpenLevels((prev) => ({ ...prev, [nivel]: !prev[nivel] }));

  const updateQuantidade = (idx: number, v: string) => {
    const next = spells.map((s, i) => (i === idx ? { ...s, quantidade: v } : s));
    onUpdate(next);
  };

  const addMagia = (idx: number) => {
    const next = spells.map((s, i) => (i === idx ? { ...s, magias: [...s.magias, { nome: "", range: "", nivel: "", castingTime: "", duracao: "" }] } : s));
    onUpdate(next);
  };

  const updateMagia = (lvlIdx: number, magiaIdx: number, field: string, v: string) => {
    const next = spells.map((lvl, i) =>
      i !== lvlIdx
        ? lvl
        : {
            ...lvl,
            magias: lvl.magias.map((m, j) => (j === magiaIdx ? { ...m, [field]: v } : m)),
          }
    );
    onUpdate(next);
  };

  const removeMagia = (lvlIdx: number, magiaIdx: number) => {
    const next = spells.map((lvl, i) => (i === lvlIdx ? { ...lvl, magias: lvl.magias.filter((_, j) => j !== magiaIdx) } : lvl));
    onUpdate(next);
  };

  return (
    <Card>
      <CardHeader title={t("section.spells.title")} subtitle={t("section.spells.subtitle")} />
      <div className="space-y-3">
        {spells.map((lvl, lvlIdx) => {
          const isCantrip = lvl.nivel === "Cantrip";
          return (
          <div key={lvl.nivel} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
            <div className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
              <button
                type="button"
                onClick={() => toggle(lvl.nivel)}
                aria-expanded={!!openLevels[lvl.nivel]}
                className="flex items-center gap-3 text-left flex-1 min-w-0"
              >
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{td(lvl.nivel)}</span>
                <span className="text-xs text-zinc-500">{lvl.magias.length} {t("field.spellsCount")}</span>
                <span className="text-zinc-400 dark:text-zinc-600 ml-1 sm:hidden grid place-items-center">{openLevels[lvl.nivel] ? <MinusIcon /> : <PlusIcon />}</span>
              </button>
              <div className="flex items-center gap-2 shrink-0">
                {!isCantrip && (
                  <>
                    <span className="text-[11px] tracking-widest uppercase text-zinc-500 hidden sm:inline">{t("field.slots")}</span>
                    <Input value={lvl.quantidade} onChange={(e) => updateQuantidade(lvlIdx, e.target.value)} placeholder="0" className="h-7 w-16 text-center" aria-label={t("field.slots")} />
                  </>
                )}
                <Button size="sm" variant="ghost" onClick={() => addMagia(lvlIdx)} aria-label={t("common.add")}>
                  <PlusIcon />
                </Button>
                <button
                  type="button"
                  onClick={() => toggle(lvl.nivel)}
                  aria-label={openLevels[lvl.nivel] ? "collapse" : "expand"}
                  aria-expanded={!!openLevels[lvl.nivel]}
                  className="hidden sm:grid place-items-center h-7 w-7 rounded-md text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300"
                >
                  {openLevels[lvl.nivel] ? <MinusIcon /> : <PlusIcon />}
                </button>
              </div>
            </div>

            {openLevels[lvl.nivel] && (
              <div className="border-t border-zinc-200 dark:border-zinc-800">
                <div className="hidden sm:grid grid-cols-[1.4fr_0.7fr_0.5fr_0.8fr_0.8fr_36px] gap-2 px-3 py-2 bg-zinc-50 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-800 text-[11px] tracking-widest uppercase text-zinc-500">
                  <span>{t("field.name")}</span>
                  <span>{t("field.range")}</span>
                  <span>{t("field.level")}</span>
                  <span>{t("field.casting")}</span>
                  <span>{t("field.duration")}</span>
                  <span />
                </div>
                {lvl.magias.length === 0 && <div className="py-6 text-center text-sm text-zinc-500">{t("empty.spells")}</div>}
                {lvl.magias.map((m, magiaIdx) => (
                  <div key={magiaIdx} className="grid grid-cols-1 sm:grid-cols-[1.4fr_0.7fr_0.5fr_0.8fr_0.8fr_36px] gap-2 p-2 border-b border-zinc-200 dark:border-zinc-800/40 last:border-0 items-center">
                    <Input value={m.nome} onChange={(e) => updateMagia(lvlIdx, magiaIdx, "nome", e.target.value)} placeholder={t("field.name")} className="h-8" aria-label={t("field.name")} />
                    <Input value={m.range} onChange={(e) => updateMagia(lvlIdx, magiaIdx, "range", e.target.value)} placeholder={t("field.range")} className="h-8 text-center" aria-label={t("field.range")} />
                    <Input value={m.nivel} onChange={(e) => updateMagia(lvlIdx, magiaIdx, "nivel", e.target.value)} placeholder={t("field.level")} className="h-8 text-center" aria-label={t("field.level")} />
                    <Input value={m.castingTime} onChange={(e) => updateMagia(lvlIdx, magiaIdx, "castingTime", e.target.value)} placeholder={t("field.casting")} className="h-8 text-center" aria-label={t("field.casting")} />
                    <Input value={m.duracao} onChange={(e) => updateMagia(lvlIdx, magiaIdx, "duracao", e.target.value)} placeholder={t("field.duration")} className="h-8 text-center" aria-label={t("field.duration")} />
                    <Button variant="subtle" size="icon" onClick={() => removeMagia(lvlIdx, magiaIdx)} aria-label={t("common.remove")}>
                      <XIcon />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
          );
        })}
      </div>
    </Card>
  );
}
