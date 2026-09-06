import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { D20Icon, MinusIcon, PlusIcon, XIcon } from "@/components/ui/icons";
import type { FichaState } from "@/types/ficha";
import { useTranslation } from "@/i18n/context";

type Tab = "saving" | "proficiencias" | "ataque";

function Row({
  nome,
  modificador,
  alocado,
  valor,
  nomeEditable,
  onChange,
  onRemove,
  onRoll,
  showDice = true,
}: {
  nome: string;
  modificador: string;
  alocado: string;
  valor: string;
  nomeEditable?: boolean;
  onChange: (field: "nome" | "modificador" | "alocado" | "valor", v: string) => void;
  onRemove?: () => void;
  onRoll: (adv: "normal" | "vantagem" | "desvantagem") => void;
  showDice?: boolean;
}) {
  const { t, td } = useTranslation();
  return (
    <div className="grid grid-cols-[auto_1fr_72px_72px_72px_auto] sm:grid-cols-[auto_1fr_64px_64px_64px_auto] items-center gap-2 py-2 border-b border-zinc-200 dark:border-zinc-800/60 last:border-0">
      {showDice ? (
        <div className="flex items-center gap-1">
          <button onClick={() => onRoll("desvantagem")} className="h-6 w-6 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-[10px] grid place-items-center" title={t("action.disadvantage")} aria-label={t("action.disadvantage")}>
            <MinusIcon />
          </button>
          <button onClick={() => onRoll("normal")} className="h-7 w-7 rounded-full bg-zinc-900 dark:bg-zinc-800 border border-zinc-800 dark:border-zinc-700 hover:bg-zinc-800 dark:hover:bg-zinc-700 grid place-items-center text-xs text-white" title={t("action.normal")} aria-label={t("action.normal")}>
            <D20Icon />
          </button>
          <button onClick={() => onRoll("vantagem")} className="h-6 w-6 rounded-full bg-amber-500/15 border border-amber-500/20 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 text-[10px] grid place-items-center" title={t("action.advantage")} aria-label={t("action.advantage")}>
            <PlusIcon />
          </button>
        </div>
      ) : (
        <div className="w-[88px]" />
      )}
      {nomeEditable ? (
        <Input value={nome} onChange={(e) => onChange("nome", e.target.value)} placeholder={t("placeholder.attackName")} className="h-8 text-xs" aria-label={t("field.name")} />
      ) : (
        <span className="text-sm text-zinc-900 dark:text-zinc-200 truncate pr-2">{td(nome)}</span>
      )}
      <Input value={modificador} onChange={(e) => onChange("modificador", e.target.value)} placeholder={t("field.mod")} className="h-8 text-center text-xs" aria-label={t("field.mod")} />
      <Input value={alocado} onChange={(e) => onChange("alocado", e.target.value)} placeholder={t("field.prof")} className="h-8 text-center text-xs" aria-label={t("field.prof")} />
      <Input value={valor} onChange={(e) => onChange("valor", e.target.value)} placeholder={t("field.total")} className="h-8 text-center text-xs font-semibold" aria-label={t("field.total")} />
      {onRemove ? (
        <Button variant="subtle" size="icon" onClick={onRemove} title={t("common.remove")} aria-label={t("common.remove")}>
          <XIcon />
        </Button>
      ) : (
        <div className="w-7" />
      )}
    </div>
  );
}

export function Habilidades({
  habilidades,
  onUpdateHabilidades,
  onRoll,
}: {
  habilidades: FichaState["habilidades"];
  onUpdateHabilidades: (next: FichaState["habilidades"]) => void;
  onRoll: (item: { nome: string; valor: string }, adv: "normal" | "vantagem" | "desvantagem", title: string) => void;
}) {
  const { t, td } = useTranslation();
  const [tab, setTab] = useState<Tab>("proficiencias");

  const update = (group: keyof FichaState["habilidades"], index: number, field: string, value: string) => {
    const next = { ...habilidades, [group]: habilidades[group].map((h, i) => (i === index ? { ...h, [field]: value } : h)) } as FichaState["habilidades"];
    onUpdateHabilidades(next);
  };

  const addAtaque = () => {
    onUpdateHabilidades({ ...habilidades, ataque: [...habilidades.ataque, { nome: "", modificador: "", alocado: "", valor: "" }] });
  };
  const removeAtaque = (idx: number) => {
    onUpdateHabilidades({ ...habilidades, ataque: habilidades.ataque.filter((_, i) => i !== idx) });
  };

  return (
    <Card>
      <CardHeader
        title={t("section.abilities.title")}
        subtitle={t("section.abilities.subtitle")}
        action={
          tab === "ataque" ? (
            <Button size="sm" variant="ghost" onClick={addAtaque}>
              {t("action.addAttack")}
            </Button>
          ) : undefined
        }
      />
      <div className="flex gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 w-fit">
        {[
          { id: "saving", label: t("tab.saving") },
          { id: "proficiencias", label: t("tab.skills") },
          { id: "ataque", label: t("tab.attacks") },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id as Tab)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${tab === item.id ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 shadow-sm" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
        <div className="hidden sm:grid grid-cols-[88px_1fr_72px_72px_72px_28px] gap-2 px-3 py-2 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800 text-[11px] tracking-widest uppercase text-zinc-500">
          <span />
          <span>{t("field.name")}</span>
          <span className="text-center">{t("field.mod")}</span>
          <span className="text-center">{t("field.prof")}</span>
          <span className="text-center">{t("field.total")}</span>
          <span />
        </div>
        <div className="px-2 max-h-[420px] overflow-y-auto">
          {tab === "saving" &&
            habilidades.savingThrow.map((h, i) => (
              <Row
                key={`${h.nome}-${i}`}
                nome={h.nome}
                modificador={h.modificador}
                alocado={h.alocado}
                valor={h.valor}
                onChange={(f, v) => update("savingThrow", i, f, v)}
                onRoll={(adv) => onRoll(h, adv, td(h.nome))}
              />
            ))}
          {tab === "proficiencias" &&
            habilidades.proficiencias.map((h, i) => (
              <Row
                key={`${h.nome}-${i}`}
                nome={h.nome}
                modificador={h.modificador}
                alocado={h.alocado}
                valor={h.valor}
                onChange={(f, v) => update("proficiencias", i, f, v)}
                onRoll={(adv) => onRoll(h, adv, td(h.nome))}
              />
            ))}
          {tab === "ataque" &&
            habilidades.ataque.map((h, i) => (
              <Row
                key={i}
                nome={h.nome}
                modificador={h.modificador}
                alocado={h.alocado}
                valor={h.valor}
                nomeEditable
                onChange={(f, v) => update("ataque", i, f, v)}
                onRemove={() => removeAtaque(i)}
                onRoll={(adv) => onRoll(h, adv, h.nome || `${t("field.name")} ${i + 1}`)}
              />
            ))}
          {tab === "ataque" && habilidades.ataque.length === 0 && (
            <div className="py-8 text-center text-sm text-zinc-500">{t("empty.attacks")}</div>
          )}
        </div>
      </div>
    </Card>
  );
}
