export const SAVING_THROW = [
  "Força",
  "Destreza",
  "Constituição",
  "Inteligência",
  "Sabedoria",
  "Carisma",
] as const;

export const ATRIBUTOS = [
  "Força",
  "Destreza",
  "Constituição",
  "Inteligência",
  "Sabedoria",
  "Carisma",
  "Iniciativa",
  "Acerto",
] as const;

export const PROFICIENCIAS = [
  "Acrobacia",
  "Arcanismo",
  "Atletismo",
  "Enganação",
  "Furtividade",
  "História",
  "Intimidação",
  "Intuição",
  "Investigação",
  "Lidar com animais",
  "Manejo",
  "Medicina",
  "Natureza",
  "Percepção",
  "Performance",
  "Persuasão",
  "Religião",
  "Sobrevivência",
] as const;

export const NIVEIS = [
  "Cantrip",
  "1º",
  "2º",
  "3º",
  "4º",
  "5º",
  "6º",
  "7º",
  "8º",
  "9º",
] as const;

export const createDefaultHabilidade = (nome: string) => ({
  nome,
  modificador: "",
  alocado: "",
  valor: "",
});

export const createDefaultPet = (nome: string) => ({
  nome,
  vida: "",
  ac: "",
  proficienciaBonus: "",
  savingThrow: SAVING_THROW.map((n) => createDefaultHabilidade(n)),
  proficiencias: PROFICIENCIAS.map((n) => createDefaultHabilidade(n)),
  ataque: [] as ReturnType<typeof createDefaultHabilidade>[],
  combate: [] as Array<{ nome: string; dados: string; range: string }>,
});
