import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { D20Icon, XIcon } from "@/components/ui/icons";
import type { FichaState } from "@/types/ficha";
import { useTranslation } from "@/i18n/context";

export function Inventario({
  inventario,
  onChange,
  onAdd,
  onRemove,
}: {
  inventario: FichaState["inventario"];
  onChange: (idx: number, field: "nome" | "peso", v: string) => void;
  onAdd: () => void;
  onRemove: (idx: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader title={t("section.inventory.title")} action={<Button size="sm" variant="ghost" onClick={onAdd}>{t("action.addItem")}</Button>} />
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="grid grid-cols-[1fr_90px_36px] gap-2 px-3 py-2 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800 text-[11px] tracking-widest uppercase text-zinc-500">
          <span>{t("field.name")}</span>
          <span className="text-center">{t("field.weight")}</span>
          <span />
        </div>
        <div className="max-h-[320px] overflow-y-auto">
          {inventario.length === 0 && <div className="py-8 text-center text-sm text-zinc-500">{t("empty.inventory")}</div>}
          {inventario.map((it, idx) => (
            <div key={idx} className="grid grid-cols-[1fr_90px_36px] gap-2 p-2 border-b border-zinc-200 dark:border-zinc-800/50 last:border-0 items-center">
              <Input value={it.nome} onChange={(e) => onChange(idx, "nome", e.target.value)} placeholder={t("field.name")} className="h-8" aria-label={t("field.name")} />
              <Input value={it.peso} onChange={(e) => onChange(idx, "peso", e.target.value)} placeholder="0" className="h-8 text-center" aria-label={t("field.weight")} />
              <Button variant="subtle" size="icon" onClick={() => onRemove(idx)} aria-label={t("common.remove")}>
                <XIcon />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function Combate({
  combate,
  onChange,
  onAdd,
  onRemove,
  onRoll,
}: {
  combate: FichaState["combate"];
  onChange: (idx: number, field: "nome" | "dados" | "range", v: string) => void;
  onAdd: () => void;
  onRemove: (idx: number) => void;
  onRoll: (idx: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader title={t("section.combat.title")} subtitle={t("section.combat.subtitle")} action={<Button size="sm" variant="ghost" onClick={onAdd}>{t("action.addWeapon")}</Button>} />
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="grid grid-cols-[36px_1fr_110px_70px_36px] gap-2 px-3 py-2 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800 text-[11px] tracking-widest uppercase text-zinc-500">
          <span />
          <span>{t("field.name")}</span>
          <span>{t("field.damage")}</span>
          <span>{t("field.range")}</span>
          <span />
        </div>
        <div className="max-h-[320px] overflow-y-auto">
          {combate.length === 0 && <div className="py-8 text-center text-sm text-zinc-500">{t("empty.combat")}</div>}
          {combate.map((c, idx) => (
            <div key={idx} className="grid grid-cols-[36px_1fr_110px_70px_36px] gap-2 p-2 border-b border-zinc-200 dark:border-zinc-800/50 last:border-0 items-center">
              <button onClick={() => onRoll(idx)} className="h-7 w-7 rounded-full bg-amber-500 text-zinc-950 grid place-items-center text-xs hover:bg-amber-400" title={t("action.roll")} aria-label={t("action.roll")}>
                <D20Icon />
              </button>
              <Input value={c.nome} onChange={(e) => onChange(idx, "nome", e.target.value)} placeholder={t("placeholder.weapon")} className="h-8" aria-label={t("field.name")} />
              <Input value={c.dados} onChange={(e) => onChange(idx, "dados", e.target.value)} placeholder="1d8+3" className="h-8 font-mono text-xs" aria-label={t("field.damage")} />
              <Input value={c.range} onChange={(e) => onChange(idx, "range", e.target.value)} placeholder="30m" className="h-8 text-center text-xs" aria-label={t("field.range")} />
              <Button variant="subtle" size="icon" onClick={() => onRemove(idx)} aria-label={t("common.remove")}>
                <XIcon />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function RolagensGenericas({
  rolls,
  onChange,
  onAdd,
  onRemove,
  onRoll,
}: {
  rolls: FichaState["genericRoll"];
  onChange: (idx: number, field: "nome" | "dados", v: string) => void;
  onAdd: () => void;
  onRemove: (idx: number) => void;
  onRoll: (idx: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader title={t("section.generic.title")} subtitle={t("section.generic.subtitle")} action={<Button size="sm" variant="ghost" onClick={onAdd}>{t("action.addRoll")}</Button>} />
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="grid grid-cols-[36px_1fr_110px_36px] gap-2 px-3 py-2 bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800 text-[11px] tracking-widest uppercase text-zinc-500">
          <span />
          <span>{t("field.name")}</span>
          <span>{t("field.dice")}</span>
          <span />
        </div>
        <div className="max-h-[320px] overflow-y-auto">
          {rolls.length === 0 && <div className="py-8 text-center text-sm text-zinc-500">{t("empty.generic")}</div>}
          {rolls.map((r, idx) => (
            <div key={idx} className="grid grid-cols-[36px_1fr_110px_36px] gap-2 p-2 border-b border-zinc-200 dark:border-zinc-800/50 last:border-0 items-center">
              <button onClick={() => onRoll(idx)} className="h-7 w-7 rounded-full bg-zinc-900 dark:bg-zinc-800 border border-zinc-800 dark:border-zinc-700 grid place-items-center text-xs hover:bg-zinc-800 dark:hover:bg-zinc-700 text-white" title={t("action.roll")} aria-label={t("action.roll")}>
                <D20Icon />
              </button>
              <Input value={r.nome} onChange={(e) => onChange(idx, "nome", e.target.value)} placeholder={t("field.name")} className="h-8" aria-label={t("field.name")} />
              <Input value={r.dados} onChange={(e) => onChange(idx, "dados", e.target.value)} placeholder="1d20+2" className="h-8 font-mono text-xs" aria-label={t("field.dice")} />
              <Button variant="subtle" size="icon" onClick={() => onRemove(idx)} aria-label={t("common.remove")}>
                <XIcon />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
