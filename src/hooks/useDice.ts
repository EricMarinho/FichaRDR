import { useCallback, useState } from "react";
import type { ModalResult } from "@/types/ficha";
import { rollD20WithModifier, rollFormula } from "@/lib/dice";
import { saveDiceRoll } from "@/firebase/fichaService";
import type { Language } from "@/i18n/dictionary";
import { dictionary } from "@/i18n/dictionary";

export function useDice(userId: string | null, lang: Language = "en") {
  const [modal, setModal] = useState<ModalResult | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback((result: ModalResult) => {
    setModal(result);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const rollD20 = useCallback(
    async (opts: {
      title: string;
      modifierStr: string;
      advantage: "normal" | "vantagem" | "desvantagem";
      profBonusStr: string;
      petName?: string | null;
      petProfBonusStr?: string;
    }) => {
      const modifier = parseInt(opts.modifierStr, 10) || 0;
      const profBonus = parseInt(opts.petName ? opts.petProfBonusStr || "0" : opts.profBonusStr || "0", 10) || 0;
      const r = rollD20WithModifier(modifier, opts.advantage, profBonus);

      const totals = r.totals;
      const rolls = r.rolls;

      let displayTotal: string | number;
      let displayRolls: string;
      if (opts.advantage === "normal") {
        displayTotal = totals[0];
        displayRolls = String(rolls[0]);
      } else {
        displayRolls = rolls.join(" / ");
        displayTotal = opts.advantage === "vantagem" ? r.best : r.worst;
      }

      const t = dictionary[lang];
      const subtitle =
        opts.advantage !== "normal" ? (opts.advantage === "vantagem" ? t["dice.advantage"] : t["dice.disadvantage"]) : undefined;

      const result: ModalResult = {
        title: opts.title + (opts.petName ? ` — ${opts.petName}` : ""),
        subtitle,
        rolls: [
          { label: t["dice.dice"], value: displayRolls, highlight: r.isCrit || r.isFail },
          { label: t["dice.total"], value: displayTotal },
        ],
        total: displayTotal,
        diceType: "d20",
      };
      open(result);

      if (userId) {
        const dadosGirados = rolls.map((v) => ({
          value: v,
          modificador: parseInt(opts.modifierStr, 10) || 0,
        }));
        try {
          await saveDiceRoll(userId, {
            dadosGirados,
            titulo: opts.title,
            diceType: "Generico",
            rollType: opts.advantage,
            petName: opts.petName ?? null,
          });
        } catch {}
      }
      return result;
    },
    [open, userId, lang]
  );

  const rollDamage = useCallback(
    async (opts: { title: string; formula: string; diceType?: string; petName?: string | null }) => {
      const parsed = rollFormula(opts.formula);
      const t = dictionary[lang];
      const result: ModalResult = {
        title: opts.title,
        rolls: [
          { label: t["dice.roll"], value: parsed.display || opts.formula || "0" },
          { label: t["dice.result"], value: parsed.total },
        ],
        total: parsed.total,
        diceType: opts.diceType || "damage",
      };
      open(result);
      if (userId) {
        try {
          await saveDiceRoll(userId, {
            dadosGirados: [{ value: parsed.total }],
            titulo: opts.title,
            diceType: opts.diceType || "damage",
            rollType: null,
            petName: opts.petName ?? null,
          });
        } catch {}
      }
      return result;
    },
    [open, userId, lang]
  );

  return { modal, isOpen, open, close, rollD20, rollDamage };
}
