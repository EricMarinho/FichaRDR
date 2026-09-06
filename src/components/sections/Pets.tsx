import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { D20Icon, MinusIcon, PlusIcon, XIcon } from "@/components/ui/icons";
import type { FichaState, IPet } from "@/types/ficha";
import { createDefaultPet } from "@/lib/constants";
import { useTranslation } from "@/i18n/context";

export function Pets({
  pets,
  petSelecionado,
  onUpdatePets,
  onSelectPet,
  onRollHabilidade,
  onRollCombate,
}: {
  pets: IPet[];
  petSelecionado: string | null;
  onUpdatePets: (next: IPet[]) => void;
  onSelectPet: (nome: string | null) => void;
  onRollHabilidade: (petNome: string, habilidade: { nome: string; valor: string }, adv: "normal" | "vantagem" | "desvantagem") => void;
  onRollCombate: (petNome: string, idx: number) => void;
}) {
  const { t, td } = useTranslation();
  const selected = pets.find((p) => p.nome === petSelecionado) || null;
  const [tab, setTab] = useState<"saving" | "pericias" | "ataque" | "combate">("pericias");

  const addPet = () => {
    const nome = window.prompt(t("prompt.petName"));
    if (!nome || !nome.trim()) return;
    const trimmed = nome.trim();
    if (pets.some((p) => p.nome === trimmed)) {
      alert(t("error.petExists"));
      return;
    }
    const next = [...pets, createDefaultPet(trimmed)];
    onUpdatePets(next);
    onSelectPet(trimmed);
  };

  const removePet = () => {
    if (!selected) return;
    const next = pets.filter((p) => p.nome !== selected.nome);
    onUpdatePets(next);
    onSelectPet(next[0]?.nome || null);
  };

  const updateSelected = (updater: (p: IPet) => IPet) => {
    if (!selected) return;
    const next = pets.map((p) => (p.nome === selected.nome ? updater(p) : p));
    onUpdatePets(next);
  };

  return (
    <Card>
      <CardHeader
        title={t("section.pets.title")}
        subtitle={selected ? selected.nome : t("section.pets.noSelection")}
        action={
          <div className="flex gap-1.5">
            <Button size="sm" variant="ghost" onClick={addPet}>
              {t("action.addPet")}
            </Button>
            {selected && (
              <Button size="sm" variant="subtle" onClick={removePet}>
                {t("action.removePet")}
              </Button>
            )}
          </div>
        }
      />

      <div className="flex flex-wrap gap-2 mb-4">
        <select
          value={petSelecionado ?? ""}
          onChange={(e) => onSelectPet(e.target.value || null)}
          className="h-9 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 text-sm text-zinc-900 dark:text-zinc-100 min-w-[180px]"
        >
          <option value="">{t("section.pets.select")}</option>
          {pets.map((p) => (
            <option key={p.nome} value={p.nome}>
              {p.nome}
            </option>
          ))}
        </select>
        {selected && (
          <div className="flex gap-2 flex-wrap">
            <label className="flex items-center gap-2 text-xs text-zinc-500">
              {t("field.lifeShort")}
              <Input value={selected.vida} onChange={(e) => updateSelected((p) => ({ ...p, vida: e.target.value }))} placeholder="0" className="h-8 w-20 text-center" aria-label={t("field.lifeShort")} />
            </label>
            <label className="flex items-center gap-2 text-xs text-zinc-500">
              {t("field.ac")}
              <Input value={selected.ac} onChange={(e) => updateSelected((p) => ({ ...p, ac: e.target.value }))} placeholder="0" className="h-8 w-16 text-center" aria-label={t("field.ac")} />
            </label>
            <label className="flex items-center gap-2 text-xs text-zinc-500">
              {t("field.profBonusShort")}
              <Input value={selected.proficienciaBonus} onChange={(e) => updateSelected((p) => ({ ...p, proficienciaBonus: e.target.value }))} placeholder="0" className="h-8 w-16 text-center" aria-label={t("field.profBonusShort")} />
            </label>
          </div>
        )}
      </div>

      {!selected ? (
        <div className="rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 p-8 text-center">
          <p className="text-sm text-zinc-600 dark:text-zinc-500">{t("empty.pets")}</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-600 mt-1">{t("empty.petsHint")}</p>
        </div>
      ) : (
        <>
          <div className="flex gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 w-fit mb-4">
            {[
              { id: "saving", label: `${t("tab.saving")} (${selected.savingThrow.length})` },
              { id: "pericias", label: `${t("tab.skills")} (${selected.proficiencias.length})` },
              { id: "ataque", label: `${t("tab.attacks")} (${selected.ataque.length})` },
              { id: "combate", label: `${t("tab.combat")} (${selected.combate.length})` },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id as typeof tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${tab === item.id ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 shadow-sm" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
            {tab !== "combate" ? (
              <>
                <div className="hidden sm:grid grid-cols-[88px_1fr_64px_64px_64px_28px] gap-2 px-3 py-2 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800 text-[11px] tracking-widest uppercase text-zinc-500">
                  <span />
                  <span>{t("field.name")}</span>
                  <span className="text-center">{t("field.mod")}</span>
                  <span className="text-center">{t("field.prof")}</span>
                  <span className="text-center">{t("field.total")}</span>
                  <span />
                </div>
                <div className="px-2 max-h-[340px] overflow-y-auto">
                  {(tab === "saving" ? selected.savingThrow : tab === "pericias" ? selected.proficiencias : selected.ataque).map((h, i) => {
                    const group = tab === "saving" ? "savingThrow" : tab === "pericias" ? "proficiencias" : "ataque";
                    return (
                      <div key={`${h.nome}-${i}`} className="grid grid-cols-[auto_1fr_64px_64px_64px_auto] items-center gap-2 py-2 border-b border-zinc-200 dark:border-zinc-800/50 last:border-0">
                        <div className="flex gap-1">
                          <button onClick={() => onRollHabilidade(selected.nome, h, "desvantagem")} className="h-6 w-6 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 grid place-items-center text-[10px]" aria-label={t("action.disadvantage")} title={t("action.disadvantage")}><MinusIcon /></button>
                          <button onClick={() => onRollHabilidade(selected.nome, h, "normal")} className="h-7 w-7 rounded-full bg-zinc-900 dark:bg-zinc-800 border border-zinc-800 dark:border-zinc-700 grid place-items-center text-xs text-white" aria-label={t("action.normal")} title={t("action.normal")}><D20Icon /></button>
                          <button onClick={() => onRollHabilidade(selected.nome, h, "vantagem")} className="h-6 w-6 rounded-full bg-amber-500/15 border border-amber-500/20 text-amber-700 dark:text-amber-300 grid place-items-center text-[10px]" aria-label={t("action.advantage")} title={t("action.advantage")}><PlusIcon /></button>
                        </div>
                        {group === "ataque" ? (
                          <Input
                            value={h.nome}
                            onChange={(e) => updateSelected((p) => ({ ...p, [group]: p[group].map((x, idx) => (idx === i ? { ...x, nome: e.target.value } : x)) }))}
                            placeholder={t("placeholder.petAttack")}
                            className="h-8 text-xs"
                            aria-label={t("field.name")}
                          />
                        ) : (
                          <span className="text-sm text-zinc-900 dark:text-zinc-200 truncate">{td(h.nome)}</span>
                        )}
                        <Input value={h.modificador} onChange={(e) => updateSelected((p) => ({ ...p, [group]: (p as unknown as Record<string, typeof h[]>) [group].map((x: typeof h, idx: number) => (idx===i?{...x, modificador:e.target.value}:x)) } as IPet))} placeholder={t("field.mod")} className="h-8 text-center text-xs" aria-label={t("field.mod")} />
                        <Input value={h.alocado} onChange={(e) => updateSelected((p) => ({ ...p, [group]: (p as unknown as Record<string, typeof h[]>) [group].map((x: typeof h, idx: number) => (idx===i?{...x, alocado:e.target.value}:x)) } as IPet))} placeholder={t("field.prof")} className="h-8 text-center text-xs" aria-label={t("field.prof")} />
                        <Input value={h.valor} onChange={(e) => updateSelected((p) => ({ ...p, [group]: (p as unknown as Record<string, typeof h[]>) [group].map((x: typeof h, idx: number) => (idx===i?{...x, valor:e.target.value}:x)) } as IPet))} placeholder={t("field.total")} className="h-8 text-center text-xs font-semibold" aria-label={t("field.total")} />
                        {group === "ataque" ? (
                          <Button variant="subtle" size="icon" onClick={() => updateSelected((p) => ({ ...p, ataque: p.ataque.filter((_, idx) => idx !== i) }))} aria-label={t("common.remove")}><XIcon /></Button>
                        ) : (
                          <div className="w-7" />
                        )}
                      </div>
                    );
                  })}
                </div>
                {tab === "ataque" && (
                  <div className="p-2 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
                    <Button size="sm" variant="ghost" onClick={() => updateSelected((p) => ({ ...p, ataque: [...p.ataque, { nome: "", modificador: "", alocado: "", valor: "" }] }))}>
                      {t("action.addAttack")}
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="grid grid-cols-[36px_1fr_110px_70px_36px] gap-2 px-3 py-2 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800 text-[11px] tracking-widest uppercase text-zinc-500">
                  <span />
                  <span>{t("field.name")}</span>
                  <span>{t("field.damage")}</span>
                  <span>{t("field.range")}</span>
                  <span />
                </div>
                <div className="max-h-[340px] overflow-y-auto">
                  {selected.combate.length === 0 && <div className="py-8 text-center text-sm text-zinc-500">{t("empty.combat")}</div>}
                  {selected.combate.map((c, idx) => (
                    <div key={idx} className="grid grid-cols-[36px_1fr_110px_70px_36px] gap-2 p-2 border-b border-zinc-200 dark:border-zinc-800/50 last:border-0 items-center">
                      <button onClick={() => onRollCombate(selected.nome, idx)} className="h-7 w-7 rounded-full bg-amber-500 text-zinc-950 grid place-items-center text-xs" aria-label={t("action.roll")} title={t("action.roll")}><D20Icon /></button>
                      <Input value={c.nome} onChange={(e) => updateSelected((p) => ({ ...p, combate: p.combate.map((x, i) => (i === idx ? { ...x, nome: e.target.value } : x)) }))} placeholder={t("field.name")} className="h-8" aria-label={t("field.name")} />
                      <Input value={c.dados} onChange={(e) => updateSelected((p) => ({ ...p, combate: p.combate.map((x, i) => (i === idx ? { ...x, dados: e.target.value } : x)) }))} placeholder="1d6+2" className="h-8 font-mono text-xs" aria-label={t("field.damage")} />
                      <Input value={c.range} onChange={(e) => updateSelected((p) => ({ ...p, combate: p.combate.map((x, i) => (i === idx ? { ...x, range: e.target.value } : x)) }))} placeholder={t("field.range")} className="h-8 text-center text-xs" aria-label={t("field.range")} />
                      <Button variant="subtle" size="icon" onClick={() => updateSelected((p) => ({ ...p, combate: p.combate.filter((_, i) => i !== idx) }))} aria-label={t("common.remove")}><XIcon /></Button>
                    </div>
                  ))}
                </div>
                <div className="p-2 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
                  <Button size="sm" variant="ghost" onClick={() => updateSelected((p) => ({ ...p, combate: [...p.combate, { nome: "", dados: "", range: "" }] }))}>
                    {t("tab.combat")}
                  </Button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </Card>
  );
}
