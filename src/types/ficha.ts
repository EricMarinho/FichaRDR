export interface IHabilidade {
  nome: string;
  modificador: string;
  alocado: string;
  valor: string;
}

export interface ICombate {
  nome: string;
  dados: string;
  range: string;
}

export interface IGenericRoll {
  nome: string;
  dados: string;
}

export interface IInventarioItem {
  nome: string;
  peso: string;
}

export interface IMagia {
  nome: string;
  range: string;
  nivel: string;
  castingTime: string;
  duracao: string;
}

export interface ISpellSlot {
  nivel: string;
  quantidade: string;
  magias: IMagia[];
}

export interface IPet {
  nome: string;
  vida: string;
  ac: string;
  proficienciaBonus: string;
  savingThrow: IHabilidade[];
  proficiencias: IHabilidade[];
  ataque: IHabilidade[];
  combate: ICombate[];
}

export interface FichaState {
  dados: {
    nomeJogador: string;
    nomePersonagem: string;
    idade: string;
    profissao: string;
    genero: string;
    origem: string;
  };
  vida: {
    min: string;
    max: string;
    temporaria: string;
  };
  condicao: "normal" | "ferido" | "morrendo" | "morto" | "";
  armorClass: string;
  movimento: string;
  spellsSlots: string; // percepção passiva
  profBonus: string;
  hitDiceValue: string;
  hitDiceQuantity: string;
  atributos: Array<{ nome: string; valor: string }>;
  combate: ICombate[];
  genericRoll: IGenericRoll[];
  habilidades: {
    savingThrow: IHabilidade[];
    proficiencias: IHabilidade[];
    ataque: IHabilidade[];
  };
  pets: IPet[];
  inventario: IInventarioItem[];
  spellsSlotsArray: ISpellSlot[];
  notas: string;
  petSelecionado: string | null;
}

export interface DiceRoll {
  dice: string;
  raw: number[];
  rolls: number[];
  modifier: number;
  total: number;
  display: string;
  title: string;
  type: "d20" | "damage" | "generic";
  advantage?: "normal" | "vantagem" | "desvantagem";
  timestamp: number;
}

export interface ModalResult {
  title: string;
  subtitle?: string;
  rolls: Array<{ label: string; value: string | number; highlight?: boolean }>;
  total: string | number;
  diceType: string;
}
