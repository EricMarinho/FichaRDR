import { Card, CardHeader } from "@/components/ui/Card";
import { D20Icon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import type { FichaState } from "@/types/ficha";
import { useTranslation } from "@/i18n/context";

export function Atributos({
  atributos,
  profBonus,
  onChangeValor,
  onRoll,
}: {
  atributos: FichaState["atributos"];
  profBonus: string;
  onChangeValor: (index: number, valor: string) => void;
  onRoll: (index: number, advantage: "normal" | "vantagem" | "desvantagem", title: string) => void;
}) {
  const { t, td } = useTranslation();
  return (
    <Card>
      <CardHeader title={t("section.attributes.title")} subtitle={t("section.attributes.subtitle")} />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {atributos.map((attr, idx) => (
          <div
            key={attr.nome}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3 flex flex-col items-center gap-2 hover:border-zinc-300 dark:hover:border-zinc-700 transition"
          >
            <div className="flex items-center gap-1">
              <button
                onClick={() => onRoll(idx, "desvantagem", td(attr.nome))}
                className="h-7 w-7 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-[11px] grid place-items-center"
                title={t("action.disadvantage")}
                aria-label={t("action.disadvantage")}
              >
                <MinusIcon />
              </button>
              <button
                onClick={() => onRoll(idx, "normal", td(attr.nome))}
                className="h-9 w-9 rounded-full bg-zinc-900 dark:bg-zinc-800 border border-zinc-800 dark:border-zinc-700 hover:bg-zinc-800 dark:hover:bg-zinc-700 grid place-items-center text-sm text-white"
                title={t("action.roll")}
                aria-label={t("action.roll")}
              >
                <D20Icon />
              </button>
              <button
                onClick={() => onRoll(idx, "vantagem", td(attr.nome))}
                className="h-7 w-7 rounded-full bg-amber-500/15 border border-amber-500/20 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 grid place-items-center text-[11px]"
                title={t("action.advantage")}
                aria-label={t("action.advantage")}
              >
                <PlusIcon />
              </button>
            </div>
            <span className="text-[11px] tracking-widest uppercase text-zinc-500 text-center leading-tight">{td(attr.nome)}</span>
            <input
              value={attr.valor}
              onChange={(e) => onChangeValor(idx, e.target.value)}
              className="w-full rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2 py-1.5 text-center text-sm font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              placeholder="0"
              aria-label={td(attr.nome)}
            />
            <span className="text-[11px] text-zinc-500 dark:text-zinc-600">mod {(() => {
              const v = parseInt(attr.valor) || 0;
              return v >= 0 ? `+${v}` : `${v}`;
            })()}</span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-zinc-500 dark:text-zinc-600 mt-3">
        {t("field.profBonusHint")}: <span className="text-zinc-700 dark:text-zinc-300 font-medium">{profBonus || "0"}</span>
      </p>
    </Card>
  );
}
