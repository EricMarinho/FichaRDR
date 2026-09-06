import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { DadosPessoais } from "@/components/sections/DadosPessoais";
import { StatusVital } from "@/components/sections/StatusVital";
import { Atributos } from "@/components/sections/Atributos";
import { Habilidades } from "@/components/sections/Habilidades";
import { Inventario, Combate, RolagensGenericas } from "@/components/sections/Listas";
import { Pets } from "@/components/sections/Pets";
import { Magias } from "@/components/sections/Magias";
import { Notas } from "@/components/sections/Notas";
import { DiceModal } from "@/components/ui/Modal";
import { Card } from "@/components/ui/Card";
import { useFicha } from "@/hooks/useFicha";
import { useDice } from "@/hooks/useDice";
import { useTranslation, errorPrefix } from "@/i18n/context";
import { useTheme } from "@/theme/useTheme";

function getInitialUserId(): string | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  return params.get("usuario") || localStorage.getItem("ficha_last_user") || null;
}

export default function App() {
  const { language, t, td } = useTranslation();
  useTheme();
  const [userId, setUserId] = useState<string | null>(() => getInitialUserId());
  const { ficha, setFicha, loading, saving, error, clearError } = useFicha(userId, language);
  const dice = useDice(userId, language);

  // sync userId to URL and localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (userId) {
      url.searchParams.set("usuario", userId);
      localStorage.setItem("ficha_last_user", userId);
    } else {
      url.searchParams.delete("usuario");
    }
    window.history.replaceState({}, "", url.toString());
  }, [userId]);

  const handleUserIdChange = (v: string) => {
    const trimmed = v.trim();
    setUserId(trimmed || null);
  };

  if (!userId) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <Header userId={userId} saving={saving} onUserIdChange={handleUserIdChange} />
        <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="max-w-lg mx-auto text-center bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
            <div className="h-12 w-12 rounded-xl bg-amber-500 mx-auto grid place-items-center text-zinc-950 font-black">R</div>
            <h2 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">{t("onboarding.welcome")}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-500 mt-2">
              {t("onboarding.description")}
            </p>
            <div className="mt-6 flex gap-2">
              <input
                autoFocus
                placeholder={t("onboarding.placeholder")}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const val = (e.target as HTMLInputElement).value.trim();
                    if (val) handleUserIdChange(val);
                  }
                }}
                id="onboarding-input"
                className="flex-1 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
              <button
                onClick={() => {
                  const el = document.getElementById("onboarding-input") as HTMLInputElement | null;
                  const val = el?.value.trim();
                  if (val) handleUserIdChange(val);
                }}
                className="rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 px-5 py-2.5 text-sm font-semibold"
              >
                {t("onboarding.enter")}
              </button>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-600 mt-3">
              {t("onboarding.directAccess")} <code className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-1.5 py-0.5 rounded">?usuario=seu_id</code>
            </p>
            <div className="mt-6 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-4 text-left">
              <h3 className="text-xs tracking-widest uppercase text-zinc-500">{t("onboarding.newsTitle")}</h3>
              <ul className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 space-y-1 list-disc list-inside">
                <li>{t("onboarding.news1")}</li>
                <li>{t("onboarding.news2")}</li>
                <li>{t("onboarding.news3")}</li>
                <li>{t("onboarding.news4")}</li>
              </ul>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 selection:bg-amber-500/30">
      <Header userId={userId} saving={saving} onUserIdChange={handleUserIdChange} />
      {/* background subtle texture */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-100/60 via-zinc-50 to-zinc-50 dark:from-zinc-900/40 dark:via-zinc-950 dark:to-zinc-950 pointer-events-none" />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading ? (
          <div className="py-20 text-center">
            <div className="inline-flex items-center gap-3 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              {t("common.loading")}
            </div>
          </div>
        ) : (
          <>
            {error && (
              <div className="mb-6 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-3 flex items-start justify-between gap-3">
                <p className="text-sm text-red-700 dark:text-red-300">
                  <span className="font-semibold">{errorPrefix(language)}:</span> {error}
                </p>
                <button onClick={clearError} className="shrink-0 text-xs text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 underline">
                  {t("common.close")}
                </button>
              </div>
            )}

            {/* Hero bar */}
            <div className="mb-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 backdrop-blur p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/Logo.png"
                  alt="Logo"
                  className="h-10 w-10 rounded-full object-cover border border-zinc-200 dark:border-zinc-800 hidden sm:block"
                  onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
                />
                <div>
                  <h2 className="font-display text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {ficha.dados.nomePersonagem || t("hero.unnamed")}
                    <span className="font-normal text-zinc-500"> · {ficha.dados.profissao || t("hero.undefinedClass")}</span>
                  </h2>
                  <p className="text-xs text-zinc-500">
                    {t("hero.player")}: <span className="text-zinc-700 dark:text-zinc-300">{ficha.dados.nomeJogador || "—"}</span> · {t("hero.life")} {ficha.vida.min || "0"} / {ficha.vida.max || "0"} ·{" "}
                    {ficha.condicao ? td(ficha.condicao) : t("hero.noCondition")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${saving ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-500"}`}>
                  <span className={`h-2 w-2 rounded-full ${saving ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
                  {saving ? t("common.saving") : t("common.synced")}
                </span>
                <span className="hidden sm:inline text-zinc-500">{t("hero.id")}: {userId}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Row 1: Dados | Status | Atributos */}
              <div className="lg:col-span-4 space-y-6">
                <DadosPessoais
                  dados={ficha.dados}
                  onChange={(k, v) => setFicha((prev) => ({ ...prev, dados: { ...prev.dados, [k]: v } }))}
                />
                <StatusVital ficha={ficha} onUpdate={setFicha} />
              </div>

              <div className="lg:col-span-8 space-y-6">
                <Atributos
                  atributos={ficha.atributos}
                  profBonus={ficha.profBonus}
                  onChangeValor={(idx, valor) => setFicha((prev) => ({ ...prev, atributos: prev.atributos.map((a, i) => (i === idx ? { ...a, valor } : a)) }))}
                  onRoll={(idx, adv, title) => {
                    const item = ficha.atributos[idx];
                    dice.rollD20({ title, modifierStr: item.valor, advantage: adv, profBonusStr: ficha.profBonus });
                  }}
                />
                <Habilidades
                  habilidades={ficha.habilidades}
                  onUpdateHabilidades={(next) => setFicha((prev) => ({ ...prev, habilidades: next }))}
                  onRoll={(item, adv, title) => dice.rollD20({ title, modifierStr: item.valor, advantage: adv, profBonusStr: ficha.profBonus })}
                />
              </div>

              {/* Row 2: Inventario | Combate */}
              <div className="lg:col-span-6">
                <Inventario
                  inventario={ficha.inventario}
                  onChange={(idx, field, v) => setFicha((prev) => ({ ...prev, inventario: prev.inventario.map((it, i) => (i === idx ? { ...it, [field]: v } : it)) }))}
                  onAdd={() => setFicha((prev) => ({ ...prev, inventario: [...prev.inventario, { nome: "", peso: "" }] }))}
                  onRemove={(idx) => setFicha((prev) => ({ ...prev, inventario: prev.inventario.filter((_, i) => i !== idx) }))}
                />
              </div>
              <div className="lg:col-span-6">
                <Combate
                  combate={ficha.combate}
                  onChange={(idx, field, v) => setFicha((prev) => ({ ...prev, combate: prev.combate.map((c, i) => (i === idx ? { ...c, [field]: v } : c)) }))}
                  onAdd={() => setFicha((prev) => ({ ...prev, combate: [...prev.combate, { nome: "", dados: "", range: "" }] }))}
                  onRemove={(idx) => setFicha((prev) => ({ ...prev, combate: prev.combate.filter((_, i) => i !== idx) }))}
                  onRoll={(idx) => {
                    const c = ficha.combate[idx];
                    dice.rollDamage({ title: c.nome || `Combat ${idx + 1}`, formula: c.dados, diceType: "combate" });
                  }}
                />
              </div>

              {/* Pets full width */}
              <div className="lg:col-span-12">
                <Pets
                  pets={ficha.pets}
                  petSelecionado={ficha.petSelecionado}
                  onUpdatePets={(next) => setFicha((prev) => ({ ...prev, pets: next }))}
                  onSelectPet={(nome) => setFicha((prev) => ({ ...prev, petSelecionado: nome }))}
                  onRollHabilidade={(petNome, hab, adv) => {
                    const pet = ficha.pets.find((p) => p.nome === petNome);
                    dice.rollD20({ title: hab.nome, modifierStr: hab.valor, advantage: adv, profBonusStr: ficha.profBonus, petName: petNome, petProfBonusStr: pet?.proficienciaBonus });
                  }}
                  onRollCombate={(petNome, idx) => {
                    const pet = ficha.pets.find((p) => p.nome === petNome);
                    const atk = pet?.combate[idx];
                    if (!atk) return;
                    dice.rollDamage({ title: `${atk.nome || "Attack"} — ${petNome}`, formula: atk.dados, diceType: "combate", petName: petNome });
                  }}
                />
              </div>

              {/* Rolagens + Notas */}
              <div className="lg:col-span-5">
                <RolagensGenericas
                  rolls={ficha.genericRoll}
                  onChange={(idx, field, v) => setFicha((prev) => ({ ...prev, genericRoll: prev.genericRoll.map((r, i) => (i === idx ? { ...r, [field]: v } : r)) }))}
                  onAdd={() => setFicha((prev) => ({ ...prev, genericRoll: [...prev.genericRoll, { nome: "", dados: "" }] }))}
                  onRemove={(idx) => setFicha((prev) => ({ ...prev, genericRoll: prev.genericRoll.filter((_, i) => i !== idx) }))}
                  onRoll={(idx) => {
                    const r = ficha.genericRoll[idx];
                    dice.rollDamage({ title: r.nome || `Roll ${idx + 1}`, formula: r.dados, diceType: "generic" });
                  }}
                />
                <div className="mt-6">
                  <Notas notas={ficha.notas} onChange={(v) => setFicha((prev) => ({ ...prev, notas: v }))} />
                </div>
              </div>

              <div className="lg:col-span-7">
                <Magias
                  spells={ficha.spellsSlotsArray}
                  onUpdate={(next) => setFicha((prev) => ({ ...prev, spellsSlotsArray: next }))}
                />
              </div>
            </div>

            <footer className="mt-12 text-center text-xs text-zinc-500 dark:text-zinc-600">
              {t("footer.sheet")} <span className="text-zinc-700 dark:text-zinc-500">Firestore / Jogadores/{userId}</span> ·{" "}
              <a href={`/FichaPadrãoRDR/index.html?usuario=${userId}`} className="underline hover:text-zinc-700 dark:hover:text-zinc-400">
                {t("footer.legacy")}
              </a>
            </footer>
          </>
        )}
      </main>

      <DiceModal isOpen={dice.isOpen} onClose={dice.close} result={dice.modal} />
    </div>
  );
}
