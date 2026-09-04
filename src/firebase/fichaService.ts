import { db, ensureAuth } from "./config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import type { FichaState } from "@/types/ficha";
import { ATRIBUTOS, NIVEIS, PROFICIENCIAS, SAVING_THROW, createDefaultHabilidade } from "@/lib/constants";

export function createDefaultFicha(): FichaState {
  return {
    dados: {
      nomeJogador: "",
      nomePersonagem: "",
      idade: "",
      profissao: "",
      genero: "",
      origem: "",
    },
    vida: { min: "", max: "", temporaria: "" },
    condicao: "",
    armorClass: "0",
    movimento: "0",
    spellsSlots: "0",
    profBonus: "0",
    hitDiceValue: "0",
    hitDiceQuantity: "0",
    atributos: ATRIBUTOS.map((n) => ({ nome: n, valor: "0" })),
    combate: [],
    genericRoll: [],
    habilidades: {
      savingThrow: SAVING_THROW.map((n) => createDefaultHabilidade(n)),
      proficiencias: PROFICIENCIAS.map((n) => createDefaultHabilidade(n)),
      ataque: [{ nome: "", modificador: "", alocado: "", valor: "" }],
    },
    pets: [],
    inventario: [],
    spellsSlotsArray: NIVEIS.map((nivel) => ({ nivel, quantidade: "0", magias: [] })),
    notas: "",
    petSelecionado: null,
  };
}

const LOCAL_KEY = (id: string) => `ficha_v2_${id}`;

function normalizeFicha(state: FichaState): FichaState {
  // Ensure Cantrip (and any empty slot) never stays empty — backend expects "0"
  const normalized = {
    ...state,
    spellsSlotsArray: state.spellsSlotsArray.map((s) => {
      if (s.nivel === "Cantrip") {
        const q = s.quantidade?.trim() ? s.quantidade.trim() : "0";
        return { ...s, quantidade: q };
      }
      // also normalize other levels: if empty, default to "0" to avoid Firestore storing empty strings inconsistently
      if (!s.quantidade?.trim()) return { ...s, quantidade: "0" };
      return s;
    }),
  };
  return normalized;
}

function saveLocal(id: string, state: FichaState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_KEY(id), JSON.stringify(normalizeFicha(state)));
  } catch {}
}

function loadLocal(id: string): FichaState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_KEY(id));
    if (!raw) return null;
    return JSON.parse(raw) as FichaState;
  } catch {
    return null;
  }
}

// LEGACY: migrate localStorage keys like `${id}_dados` etc.
export function tryMigrateLocalStorage(id: string, current: FichaState): { migrated: boolean; state: FichaState } {
  if (!id || typeof window === "undefined") return { migrated: false, state: current };
  const keys = [
    "dados", "vida", "normal", "ferido", "morrendo", "morto", "condicao",
    "armorClass", "movimento", "spellsSlots", "profBonus", "hitDiceValue",
    "hitDiceQuantity", "atributos", "combate", "spellsSlotsArray",
    "genericRoll", "habilidades", "pets", "inventario", "notas", "petSelecionado",
  ];
  const hasLegacy = keys.some((k) => localStorage.getItem(`${id}_${k}`) !== null);
  if (!hasLegacy) return { migrated: false, state: current };

  const read = <T,>(key: string, fallback: T): T => {
    const raw = localStorage.getItem(`${id}_${key}`);
    if (raw === null) return fallback;
    try { return JSON.parse(raw) as T; } catch { return fallback; }
  };

  const next: FichaState = { ...current };
  next.dados = read("dados", next.dados);
  next.vida = read("vida", next.vida);
  const normal = read("normal", false);
  const ferido = read("ferido", false);
  const morrendo = read("morrendo", false);
  const morto = read("morto", false);
  if (morrendo) next.condicao = "morrendo";
  else if (morto) next.condicao = "morto";
  else if (ferido) next.condicao = "ferido";
  else if (normal) next.condicao = "normal";
  else next.condicao = read("condicao", next.condicao) as FichaState["condicao"];

  next.armorClass = read("armorClass", next.armorClass);
  next.movimento = read("movimento", next.movimento);
  next.spellsSlots = read("spellsSlots", next.spellsSlots);
  next.profBonus = read("profBonus", next.profBonus);
  next.hitDiceValue = read("hitDiceValue", next.hitDiceValue);
  next.hitDiceQuantity = read("hitDiceQuantity", next.hitDiceQuantity);
  next.atributos = read("atributos", next.atributos);
  next.combate = read("combate", next.combate);
  next.spellsSlotsArray = read("spellsSlotsArray", next.spellsSlotsArray);
  next.genericRoll = read("genericRoll", next.genericRoll);
  next.habilidades = read("habilidades", next.habilidades);
  next.pets = read("pets", next.pets);
  next.inventario = read("inventario", next.inventario);
  next.notas = read("notas", next.notas);
  next.petSelecionado = read("petSelecionado", next.petSelecionado);
  if (next.pets.length && !next.petSelecionado) next.petSelecionado = next.pets[0].nome;

  if (typeof next.vida.min === "number") next.vida.min = String(next.vida.min);
  if (typeof next.vida.max === "number") next.vida.max = String(next.vida.max);
  if (typeof next.vida.temporaria === "number") next.vida.temporaria = String(next.vida.temporaria);

  return { migrated: true, state: next };
}

export async function loadFicha(id: string): Promise<FichaState> {
  const fallback = createDefaultFicha();
  if (!id) return fallback;

  // try local cache first for faster offline load (will be overwritten if remote succeeds)
  const localCached = loadLocal(id);

  try {
    await ensureAuth();
    const ref = doc(db, "Jogadores", id);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      const { migrated, state } = tryMigrateLocalStorage(id, fallback);
      if (migrated) {
        try {
          await saveFicha(id, state);
        } catch {
          saveLocal(id, state);
        }
        return state;
      }
      if (localCached) return localCached;
      try {
        await saveFicha(id, fallback);
      } catch {
        saveLocal(id, fallback);
      }
      return fallback;
    }

    const data = snap.data() as Partial<FichaState> & Record<string, unknown>;
    let condicao: FichaState["condicao"] = (data.condicao as FichaState["condicao"]) || "";
    if (!condicao) {
      if ((data as unknown as { morrendo?: boolean }).morrendo) condicao = "morrendo";
      else if ((data as unknown as { morto?: boolean }).morto) condicao = "morto";
      else if ((data as unknown as { ferido?: boolean }).ferido) condicao = "ferido";
      else if ((data as unknown as { normal?: boolean }).normal) condicao = "normal";
    }

    const merged: FichaState = {
      ...fallback,
      ...data,
      condicao,
      dados: (data.dados as FichaState["dados"]) || fallback.dados,
      vida: (data.vida as FichaState["vida"]) || fallback.vida,
      atributos: (data.atributos as FichaState["atributos"]) || fallback.atributos,
      combate: (data.combate as FichaState["combate"]) || fallback.combate,
      genericRoll: (data.genericRoll as FichaState["genericRoll"]) || fallback.genericRoll,
      habilidades: (data.habilidades as FichaState["habilidades"]) || fallback.habilidades,
      pets: (data.pets as FichaState["pets"]) || fallback.pets,
      inventario: (data.inventario as FichaState["inventario"]) || fallback.inventario,
      spellsSlotsArray: (data.spellsSlotsArray as FichaState["spellsSlotsArray"]) || fallback.spellsSlotsArray,
      notas: (data.notas as string) ?? fallback.notas,
      petSelecionado: (data.petSelecionado as string | null) ?? (fallback.pets[0]?.nome || null) ?? null,
    };

    if (merged.pets.length && !merged.petSelecionado) merged.petSelecionado = merged.pets[0].nome;

    if (typeof merged.vida.min === "number") merged.vida.min = String(merged.vida.min);
    if (typeof merged.vida.max === "number") merged.vida.max = String(merged.vida.max);
    if (typeof merged.vida.temporaria === "number") merged.vida.temporaria = String(merged.vida.temporaria);

    const normalizedMerged = normalizeFicha(merged);
    saveLocal(id, normalizedMerged);
    return normalizedMerged;
  } catch (error) {
    // fallback to local on any error (permission, network, etc.)
    const local = loadLocal(id);
    if (local) return local;
    const { migrated, state } = tryMigrateLocalStorage(id, fallback);
    if (migrated) {
      saveLocal(id, state);
      return state;
    }
    // if we had localCached before, return it; otherwise rethrow to let UI show friendly error but still have fallback default
    if (localCached) return localCached;
    throw error;
  }
}

export async function saveFicha(id: string, state: FichaState) {
  if (!id) return;
  const normalized = normalizeFicha(state);
  saveLocal(id, normalized);
  try {
    await ensureAuth();
    const ref = doc(db, "Jogadores", id);
    await setDoc(ref, normalized as unknown as Record<string, unknown>, { merge: true });
  } catch (error) {
    // already saved locally, rethrow for UI to show banner
    throw error;
  }
}

export async function savePartialFicha(id: string, partial: Partial<FichaState>) {
  if (!id) return;
  // normalize partial if it contains spellsSlotsArray
  let normalizedPartial: Partial<FichaState> = partial;
  if (partial.spellsSlotsArray) {
    const arr = (partial.spellsSlotsArray as FichaState["spellsSlotsArray"]).map((s) =>
      s.nivel === "Cantrip" && !s.quantidade?.trim() ? { ...s, quantidade: "0" } : s
    );
    normalizedPartial = { ...partial, spellsSlotsArray: arr } as Partial<FichaState>;
  }
  // update local cache partially
  const local = loadLocal(id);
  if (local) {
    const merged = { ...local, ...normalizedPartial } as FichaState;
    saveLocal(id, normalizeFicha(merged));
  } else if (normalizedPartial.spellsSlotsArray) {
    // if no local, still ensure we save the normalized partial shape for next load
    saveLocal(id, normalizeFicha({ ...createDefaultFicha(), ...normalizedPartial } as FichaState));
  }
  try {
    await ensureAuth();
    const ref = doc(db, "Jogadores", id);
    await setDoc(ref, normalizedPartial as unknown as Record<string, unknown>, { merge: true });
  } catch (error) {
    throw error;
  }
}

export async function saveDiceRoll(
  id: string,
  payload: {
    dadosGirados: Array<{ value: number; modificador?: number }>;
    titulo: string;
    diceType: string;
    rollType: string | null;
    petName: string | null;
  }
) {
  try {
    await ensureAuth();
    const ref = doc(db, "Jogadores", "Dado");
    await setDoc(
      ref,
      {
        idDocumento: id,
        ...payload,
        id: Date.now(),
      },
      { merge: true }
    );
  } catch {
    // dice roll is not critical; silently ignore to not break UX
  }
}
