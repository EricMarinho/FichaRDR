// Pure dice utilities - testable, no side effects

export function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

export function rollD20(): number {
  return rollDie(20);
}

export interface ParsedRoll {
  rolls: number[];
  flat: number;
  display: string;
  total: number;
}

// Supports formulas like "2d6+3", "1d8", "d20+5", "3d10 + 2d6 + 4", "5"
export function rollFormula(formula: string): ParsedRoll {
  if (!formula || !formula.trim()) {
    return { rolls: [], flat: 0, display: "0", total: 0 };
  }
  const parts = formula.split("+").map((s) => s.trim()).filter(Boolean);
  let total = 0;
  const displayParts: string[] = [];
  const allRolls: number[] = [];

  for (const part of parts) {
    if (part.includes("d") || part.includes("D")) {
      const [countStr, sidesStr] = part.toLowerCase().split("d");
      const count = countStr === "" ? 1 : parseInt(countStr, 10);
      const sides = parseInt(sidesStr, 10);
      if (isNaN(count) || isNaN(sides) || sides <= 0 || count <= 0) {
        const flat = parseInt(part, 10);
        if (!isNaN(flat)) {
          total += flat;
          displayParts.push(String(flat));
        }
        continue;
      }
      const rolls: number[] = [];
      for (let i = 0; i < count; i++) {
        const r = rollDie(sides);
        rolls.push(r);
        allRolls.push(r);
        total += r;
      }
      displayParts.push(rolls.join(" + "));
    } else {
      const flat = parseInt(part, 10);
      if (!isNaN(flat)) {
        total += flat;
        displayParts.push(String(flat));
      }
    }
  }

  return {
    rolls: allRolls,
    flat: total - allRolls.reduce((a, b) => a + b, 0),
    display: displayParts.join(" + ") || "0",
    total,
  };
}

export interface D20Result {
  rolls: number[];
  modifier: number;
  totals: number[];
  best: number;
  worst: number;
  isCrit: boolean;
  isFail: boolean;
}

export function rollD20WithModifier(
  modifier: number,
  advantage: "normal" | "vantagem" | "desvantagem" = "normal",
  profBonus: number = 0
): D20Result {
  const times = advantage === "normal" ? 1 : 2;
  const rolls: number[] = [];
  const totals: number[] = [];
  let isCrit = false;
  let isFail = false;

  for (let i = 0; i < times; i++) {
    const r = rollD20();
    let mod = isNaN(modifier) ? 0 : modifier;
    // legacy: on 20 add profBonus, on 1 subtract profBonus
    if (r === 20) {
      mod += isNaN(profBonus) ? 0 : profBonus;
      isCrit = true;
    } else if (r === 1) {
      mod -= isNaN(profBonus) ? 0 : profBonus;
      isFail = true;
    }
    rolls.push(r);
    totals.push(r + mod);
  }

  return {
    rolls,
    modifier,
    totals,
    best: Math.max(...totals),
    worst: Math.min(...totals),
    isCrit,
    isFail,
  };
}
