var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const savingThrow = ["Força", "Destreza", "Constituição", "Inteligência", "Sabedoria", "Carisma"];
const atributos = ["Força", "Destreza", "Constituição", "Inteligência", "Sabedoria", "Carisma", "Iniciativa", "Acerto"];
const proficiencias = ["Acrobacia", "Arcanismo", "Atletismo", "Enganação", "Futividade", "História", "Intimidação", "Intuição", "Investigação", "Lidar com animais", "Manejo", "Medicina", "Natureza", "Percepção", "Performance", "Persuasão", "Religião", "Sobrevivência"];
const ataque = [""];
const nivel = ["Cantrip", "1º", "2º", "3º", "4º", "5º", "6º", "7º", "8º", "9º"];
class Ficha {
    constructor(id, db) {
        this.id = id;
        this.db = db;
        this.dados = {
            nomeJogador: '',
            nomePersonagem: '',
            idade: '',
            profissao: '',
            genero: '',
            origem: ''
        };
        this.vida = {
            min: 0,
            max: 0,
            temporaria: 0
        };
        this.normal = false;
        this.ferido = false;
        this.morrendo = false;
        this.morto = false;
        this.condicao = '';
        this.armorClass = '0';
        this.movimento = '0';
        this.spellsSlots = '0';
        this.profBonus = '0';
        this.hitDiceValue = '0';
        this.hitDiceQuantity = '0';
        this.atributos = atributos.map(x => ({ nome: x, valor: 0 }));
        this.combate = [];
        this.spellsSlotsArray = nivel.map((x, index) => ({
            nivel: x,
            quantidade: '0',
            magias: []
        }));
        this.genericRoll = [];
        this.habilidades = {
            proficiencias: proficiencias.map(x => ({ nome: x, modificador: 0, alocado: 0, valor: 0 })),
            savingThrow: savingThrow.map(x => ({ nome: x, modificador: 0, alocado: 0, valor: 0 })),
            ataque: ataque.map(x => ({ nome: x, modificador: 0, alocado: 0, valor: 0 }))
        };
        this.pets = [];
        this.inventario = [];
        this.notas = '';
        this.petSelecionado = null;
        this.imprimirFicha();
        this.carregarFichaFirebase();
    }
    salvarCamposFirebase(campos) {
        if (!this.id)
            return;
        this.db.collection("Jogadores").doc(this.id).set(campos, { merge: true });
    }
    salvarFichaFirebase() {
        this.salvarCamposFirebase({
            dados: this.dados,
            vida: this.vida,
            normal: this.normal,
            ferido: this.ferido,
            morrendo: this.morrendo,
            morto: this.morto,
            condicao: this.condicao,
            armorClass: this.armorClass,
            movimento: this.movimento,
            spellsSlots: this.spellsSlots,
            profBonus: this.profBonus,
            hitDiceValue: this.hitDiceValue,
            hitDiceQuantity: this.hitDiceQuantity,
            atributos: this.atributos,
            combate: this.combate,
            spellsSlotsArray: this.spellsSlotsArray,
            genericRoll: this.genericRoll,
            habilidades: this.habilidades,
            pets: this.pets,
            inventario: this.inventario,
            notas: this.notas,
            petSelecionado: this.petSelecionado
        });
    }
    lerValorLocalStorage(chave, fallback) {
        const valorLocal = localStorage.getItem(`${this.id}_${chave}`);
        if (valorLocal === null)
            return fallback;
        try {
            return JSON.parse(valorLocal);
        }
        catch (_a) {
            return fallback;
        }
    }
    migrarLocalStorageParaFirebase() {
        if (!this.id)
            return false;
        const camposLegados = [
            'dados', 'vida', 'normal', 'ferido', 'morrendo', 'morto', 'condicao',
            'armorClass', 'movimento', 'spellsSlots', 'profBonus', 'hitDiceValue',
            'hitDiceQuantity', 'atributos', 'combate', 'spellsSlotsArray',
            'genericRoll', 'habilidades', 'pets', 'inventario', 'notas', 'petSelecionado'
        ];
        const temDadosLegados = camposLegados.some(chave => localStorage.getItem(`${this.id}_${chave}`) !== null);
        if (!temDadosLegados)
            return false;
        this.dados = this.lerValorLocalStorage('dados', this.dados);
        this.vida = this.lerValorLocalStorage('vida', this.vida);
        this.normal = this.lerValorLocalStorage('normal', this.normal);
        this.ferido = this.lerValorLocalStorage('ferido', this.ferido);
        this.morrendo = this.lerValorLocalStorage('morrendo', this.morrendo);
        this.morto = this.lerValorLocalStorage('morto', this.morto);
        this.condicao = this.lerValorLocalStorage('condicao', this.condicao);
        this.armorClass = this.lerValorLocalStorage('armorClass', this.armorClass);
        this.movimento = this.lerValorLocalStorage('movimento', this.movimento);
        this.spellsSlots = this.lerValorLocalStorage('spellsSlots', this.spellsSlots);
        this.profBonus = this.lerValorLocalStorage('profBonus', this.profBonus);
        this.hitDiceValue = this.lerValorLocalStorage('hitDiceValue', this.hitDiceValue);
        this.hitDiceQuantity = this.lerValorLocalStorage('hitDiceQuantity', this.hitDiceQuantity);
        this.atributos = this.lerValorLocalStorage('atributos', this.atributos);
        this.combate = this.lerValorLocalStorage('combate', this.combate);
        this.spellsSlotsArray = this.lerValorLocalStorage('spellsSlotsArray', this.spellsSlotsArray);
        this.genericRoll = this.lerValorLocalStorage('genericRoll', this.genericRoll);
        this.habilidades = this.lerValorLocalStorage('habilidades', this.habilidades);
        this.pets = this.lerValorLocalStorage('pets', this.pets);
        this.inventario = this.lerValorLocalStorage('inventario', this.inventario);
        this.notas = this.lerValorLocalStorage('notas', this.notas);
        this.petSelecionado = this.lerValorLocalStorage('petSelecionado', this.petSelecionado);
        if (this.pets.length && !this.petSelecionado) {
            this.petSelecionado = this.pets[0].nome;
        }
        return true;
    }
    carregarFichaFirebase() {
        var _a, _b, _c, _d;
        return __awaiter(this, void 0, void 0, function* () {
            if (!this.id)
                return;
            const docRef = this.db.collection("Jogadores").doc(this.id);
            const doc = yield docRef.get();
            if (!doc.exists) {
                this.migrarLocalStorageParaFirebase();
                this.salvarFichaFirebase();
                this.imprimirFicha();
                return;
            }
            const data = doc.data() || {};
            this.dados = data.dados || this.dados;
            this.vida = data.vida || this.vida;
            this.normal = (_a = data.normal) !== null && _a !== void 0 ? _a : this.normal;
            this.ferido = (_b = data.ferido) !== null && _b !== void 0 ? _b : this.ferido;
            this.morrendo = (_c = data.morrendo) !== null && _c !== void 0 ? _c : this.morrendo;
            this.morto = (_d = data.morto) !== null && _d !== void 0 ? _d : this.morto;
            this.condicao = data.condicao || this.condicao;
            this.armorClass = data.armorClass || this.armorClass;
            this.movimento = data.movimento || this.movimento;
            this.spellsSlots = data.spellsSlots || this.spellsSlots;
            this.profBonus = data.profBonus || this.profBonus;
            this.hitDiceValue = data.hitDiceValue || this.hitDiceValue;
            this.hitDiceQuantity = data.hitDiceQuantity || this.hitDiceQuantity;
            this.atributos = data.atributos || this.atributos;
            this.combate = data.combate || this.combate;
            this.spellsSlotsArray = data.spellsSlotsArray || this.spellsSlotsArray;
            this.genericRoll = data.genericRoll || this.genericRoll;
            this.habilidades = data.habilidades || this.habilidades;
            this.pets = data.pets || this.pets;
            this.inventario = data.inventario || this.inventario;
            this.notas = data.notas || this.notas;
            this.petSelecionado = data.petSelecionado || null;
            if (this.pets.length && !this.petSelecionado) {
                this.petSelecionado = this.pets[0].nome;
            }
            this.imprimirFicha();
        });
    }
    imprimirAtributos() {
        const elementoPai = document.querySelector('#atributos');
        let newHTML = '';
        this.atributos.forEach((x, index) => {
            newHTML += `<div class="d-flex flex-column align-items-center classeFlexDois">
                        <img src="DadoCinza.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="ficha.gerarDado(ficha.atributos[${index}],'normal', 1, '${x.nome}', null)">
                        <div><img src="DadosDesvantagem.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="ficha.gerarDado(ficha.atributos[${index}],'desvantagem', 2, '${x.nome}', null)">
                        <img src="DadosVantagem.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="ficha.gerarDado(ficha.atributos[${index}],'vantagem', 2, '${x.nome}', null)">
                        </div><span class="d-block">${x.nome}</span>
                        <input class="fundoPreto" id="atributos${index}" onkeyup="ficha.salvarLocalStorage(event,'valor',${index},'atributos')">
            </div>`;
        });
        elementoPai.innerHTML = newHTML;
        this.atributos.forEach((x, index) => {
            const atributoInput = document.querySelector(`#atributos${index}`);
            atributoInput.value = x.valor;
        });
    }
    imprimirCombate() {
        const elementoPai = document.querySelector("#combate");
        let newHTML = `<thead class="fontesLegais">
                <td></td>
                <td width="50%">Nome</td>
                <td width="35%">Dano</td>
               <td width="10%">Rng</td>
               <td width="5%"> </td>
                </thead>`;
        this.combate.forEach((x, index) => {
            newHTML += ` <tr>
                        <td> <img src="Dado.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="ficha.gerarDadoCombate(${index})"> </td>
                        <td><input class="fundoPretoDois fontesLegais fonteBonita" id="nomeCombate-${index}" onkeyup="ficha.salvarLocalStorage(event, 'nome', ${index},'combate')"></td>
                        <td><input class="fundoPretoDois fontesLegais" id="dadosCombate-${index}" onkeyup="ficha.salvarLocalStorage(event, 'dados', ${index},'combate')"></td>
                        <td><input class="fundoPretoDois fontesLegais" id="rangeCombate-${index}" onkeyup="ficha.salvarLocalStorage(event, 'range', ${index},'combate')"></td>
                        <td><button class="bg-dark" onclick="ficha.apagarElementoArray(${index},'combate')">X</button></td>
                        </tr> `;
        });
        elementoPai.innerHTML = newHTML;
        this.combate.forEach((x, index) => {
            const nomeInput = document.querySelector(`#nomeCombate-${index}`);
            nomeInput.value = x.nome || '';
            const dadosInput = document.querySelector(`#dadosCombate-${index}`);
            dadosInput.value = x.dados || '';
            const rangeInput = document.querySelector(`#rangeCombate-${index}`);
            rangeInput.value = x.range || '';
        });
    }
    imprimirGenericRoll() {
        const elementoPai = document.querySelector("#genericRoll");
        let newHTML = `<thead class="fontesLegais">
                <td></td>
                <td width="60%">Nome</td>
                <td width="35%">Dados</td>
               <td width="5%"> </td>
                </thead>`;
        this.genericRoll.forEach((x, index) => {
            newHTML += ` <tr>
                        <td> <img src="Dado.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="ficha.gerarDadoCombate(${index},'genericRoll')"></td>
                        <td><input class="fundoPretoDois fontesLegais fonteBonita" id="nomegenericRoll-${index}" onkeyup="ficha.salvarLocalStorage(event, 'nome', ${index},'genericRoll')"></td>
                        <td><input class="fundoPretoDois fontesLegais" id="dadosgenericRoll-${index}" onkeyup="ficha.salvarLocalStorage(event, 'dados', ${index},'genericRoll')"></td>
                        <td><button class="bg-dark" onclick="ficha.apagarElementoArray(${index},'genericRoll')">X</button></td>
                        </tr> `;
        });
        elementoPai.innerHTML = newHTML;
        this.genericRoll.forEach((x, index) => {
            const nomeInput = document.querySelector(`#nomegenericRoll-${index}`);
            nomeInput.value = x.nome || '';
            const dadosInput = document.querySelector(`#dadosgenericRoll-${index}`);
            dadosInput.value = x.dados || '';
        });
    }
    imprimirProficiencias(seletorTabela, item, idName, nomePet = null) {
        const elementoPai = document.querySelector(`.container${seletorTabela}`);
        let newHTML = `<table>
                <tr><td colspan="7">Saving Throws</td></tr>`;
        function Template(x, index, property) {
            newHTML += /* html */ ` <tr>
                <td><div><img src="DadosDesvantagem.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" id="${idName}${property}buttonDesvantagemContainer-${index}"> </td>
                <td> <img src="DadoCinza.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" id="${idName}${property}buttonContainer-${index}"> </td>
                <td> <img src="DadosVantagem.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" id="${idName}${property}buttonVantagemContainer-${index}"> </td>
                </div><td width="40%"><span class="fontesLegais">${x.nome}</span></td>
                <td width="10%"><input class="fundoPretoDois fontesLegais" id="${idName}mod${property}-${index}"></td>
                <td width="10%"><input class="fundoPretoDois fontesLegais" id="${idName}aloc${property}-${index}"></td>
                <td width="10%"><input class="fundoPretoDois fontesLegais" id="${idName}total${property}-${index}"></td>
                </tr>`;
        }
        item.savingThrow.forEach((x, index) => Template(x, index, 'savingThrow'));
        newHTML += `</table><table class="w-100"><tr><td colspan="7">Habilidades</td></tr>`;
        item.proficiencias.forEach((x, index) => Template(x, index, 'proficiencias'));
        newHTML += `</table><table class="w-100"><tr><td colspan="7">Ataque</td></tr>`;
        item.ataque.forEach((x, index) => {
            newHTML += /* html */ ` <tr>
            <div><td width="10%"> <img src="DadosDesvantagem.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" id="${idName}ataquebuttonDesvantagemContainer-${index}"> </td>
            <td width="10%"> <img src="DadoCinza.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" id="${idName}ataquebuttonContainer-${index}"> </td>
            <td width="10%"> <img src="DadosVantagem.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" id="${idName}ataquebuttonVantagemContainer-${index}"></td>
            <div><td width="40%"><input class="fundoPretoDois fontesLegais" id="${idName}nomeataque-${index}"></td>
            <td width="10%"><input class="fundoPretoDois fontesLegais" id="${idName}modataque-${index}"></td>
            <td width="10%"><input class="fundoPretoDois fontesLegais" id="${idName}alocataque-${index}"></td>
            <td width="10%"><input class="fundoPretoDois fontesLegais" id="${idName}totalataque-${index}"></td>
            <td width="10%"><button class="bg-dark" id="${idName}ataqueClose-${index}">X</button></td></tr>`;
        });
        newHTML += `</table><div class="botaoAdicionarContainer">
        <button class="bg-dark" id="${idName}ataqueAdd">+</button>
        </div>`;
        if (nomePet != null) {
            newHTML += `<table class="w-100"><tr><td colspan="7">Combate</td></tr>
            <tr class="fontesLegais">
            <td></td>
            <td width="50%">Nome</td>
            <td width="35%">Dano</td>
            <td width="10%">Rng</td>
            <td width="5%"> </td>
        </r>`;
            item.combate.forEach((x, index) => {
                newHTML += /* html */ `
                <tr>
                    <td> <img src="Dado.png" class="retrato2" data-bs-toggle="modal" data-bs-target="#exampleModal" id="${idName}combatebuttonContainer-${index}"> </td>
                    <td><input class="fundoPretoDois fontesLegais fonteBonita" id="${idName}nomecombate-${index}"></td>
                    <td><input class="fundoPretoDois fontesLegais" id="${idName}dadoscombate-${index}"></td>
                    <td><input class="fundoPretoDois fontesLegais" id="${idName}rangecombate-${index}"></td>
                    <td><button class="bg-dark" id="${idName}combateClose-${index}">X</button></td>
                    </tr> `;
            });
            newHTML += `</table><div class="botaoAdicionarContainer">
                <button class="bg-dark" id="${idName}combateAdd">+</button>
                </div>`;
        }
        elementoPai.innerHTML = newHTML;
        const propriedades = ["proficiencias", "savingThrow", "ataque"];
        propriedades.forEach(y => {
            item[y].forEach((x, index) => {
                const modInput = document.querySelector(`#${idName}mod${y}-${index}`);
                modInput.addEventListener("keyup", (event) => {
                    ficha.salvarDadosTabela(event, item[y][index], 'modificador', idName);
                });
                modInput.value = x.modificador || '';
                const alocInput = document.querySelector(`#${idName}aloc${y}-${index}`);
                alocInput.addEventListener("keyup", (event) => {
                    ficha.salvarDadosTabela(event, item[y][index], 'alocado', idName);
                });
                alocInput.value = x.alocado || '';
                const totalInput = document.querySelector(`#${idName}total${y}-${index}`);
                totalInput.addEventListener("keyup", (event) => {
                    ficha.salvarDadosTabela(event, item[y][index], 'valor', idName);
                });
                totalInput.value = x.valor || '';
                if (y === 'ataque' || y === 'combate') {
                    const nomeInput = document.querySelector(`#${idName}nome${y}-${index}`);
                    nomeInput.addEventListener("keyup", (event) => {
                        ficha.salvarDadosTabela(event, item[y][index], 'nome', idName);
                    });
                    nomeInput.value = x.nome || '';
                    const closeButton = document.querySelector(`#${idName}${y}Close-${index}`);
                    closeButton.addEventListener("click", (event) => {
                        ficha.apagarElementoArrayTabela(item[y], index, idName);
                    });
                }
                const dadoDesvantagemButton = document.querySelector(`#${idName}${y}buttonDesvantagemContainer-${index}`);
                dadoDesvantagemButton.addEventListener("click", (event) => {
                    ficha.gerarDado(x, 'desvantagem', 2, x.nome, nomePet);
                });
                const dadoButton = document.querySelector(`#${idName}${y}buttonContainer-${index}`);
                dadoButton.addEventListener("click", (event) => {
                    ficha.gerarDado(x, 'normal', 1, x.nome, nomePet);
                });
                const dadoVantagemButton = document.querySelector(`#${idName}${y}buttonVantagemContainer-${index}`);
                dadoVantagemButton.addEventListener("click", (event) => {
                    ficha.gerarDado(x, 'vantagem', 2, x.nome, nomePet);
                });
            });
        });
        if (nomePet) {
            const inputProficienciaPet = document.querySelector('.inputProficienciaPet');
            inputProficienciaPet.value = item.proficienciaBonus || '';
            const inputVidaPet = document.querySelector('.inputVidaPet');
            inputVidaPet.value = item.vida || '';
            const inputAcPet = document.querySelector('.inputAcPet');
            inputAcPet.value = item.ac || '';
            const addButton = document.querySelector(`#${idName}combateAdd`);
            addButton.addEventListener("click", (event) => {
                ficha.adicionarElementoArrayTabela(item.combate);
            });
            item.combate.forEach((x, index) => {
                const nomeInput = document.querySelector(`#${idName}nomecombate-${index}`);
                nomeInput.addEventListener("keyup", (event) => {
                    ficha.salvarDadosTabela(event, item.combate[index], 'nome', idName);
                });
                nomeInput.value = x.nome || '';
                const closeButton = document.querySelector(`#${idName}combateClose-${index}`);
                closeButton.addEventListener("click", (event) => {
                    ficha.apagarElementoArrayTabela(item.combate, index, idName);
                });
                const dadoInput = document.querySelector(`#${idName}dadoscombate-${index}`);
                dadoInput.addEventListener("keyup", (event) => {
                    ficha.salvarDadosTabela(event, item.combate[index], 'dados', idName);
                });
                dadoInput.value = x.dados || '';
                const rangeInput = document.querySelector(`#${idName}rangecombate-${index}`);
                rangeInput.addEventListener("keyup", (event) => {
                    ficha.salvarDadosTabela(event, item.combate[index], 'range', idName);
                });
                rangeInput.value = x.range || '';
                const dadoCombateButton = document.querySelector(`#${idName}combatebuttonContainer-${index}`);
                dadoCombateButton.addEventListener("click", (event) => {
                    ficha.gerarDadoCombatePets(index, nomePet);
                });
            });
        }
        const addButton = document.querySelector(`#${idName}ataqueAdd`);
        addButton.addEventListener("click", (event) => {
            ficha.adicionarElementoArrayTabela(item.ataque);
        });
    }
    imprimirListaMagias() {
        const elementoPai = document.querySelector("#magias");
        let newHTML = '';
        newHTML = `<thead class="fontesLegais">
                <td width=45% >Nome</td>
                <td width=10%>Rng</td>
                <td width=10%>Lv</td>
                <td width=15%>Cast</td>
                <td width=15%>Tempo</td>
                <td width=5%></td>
                </thead>`;
        this.spellsSlotsArray.forEach((x, index) => {
            newHTML += /*html*/ `<table>
            <tr>    
                <td colspan="7">
                    <div class="inputQuantidadeSpellSlotContainer">                
                        <span>${x.nivel}</span>
                        <div class="inputQuantidadeSpellSlotContainer">
                            <input class="fundoPretoDois fontesLegais inputQuantidadeSpellSlot" id="quantidadespellsSlotsArray-${index}" onkeyup="ficha.salvarLocalStorage(event, 'quantidade', ${index}, 'spellsSlotsArray')">
                            <button class="bg-dark" id="botaoAdicionarSpell-${index}">+</button>
                        </div>
                    </div>
                </td>
            </tr>`;
            x.magias.forEach((y, idx) => {
                newHTML += /*html*/ `
                    <tr>
                        <td><input class="fundoPretoDois fontesLegais" id="magiasNome-${index}-${idx}" onkeyup="ficha.salvarDadosMagias(event, ${index}, ${idx}, 'nome')"></td>
                        <td><input class="fundoPretoDois fontesLegais" id="magiasRng-${index}-${idx}" onkeyup="ficha.salvarDadosMagias(event, ${index}, ${idx}, 'range')"></td>
                        <td><input class="fundoPretoDois fontesLegais" id="magiasLv-${index}-${idx}" onkeyup="ficha.salvarDadosMagias(event, ${index}, ${idx}, 'nivel')"></td>
                        <td><input class="fundoPretoDois fontesLegais" id="magiasCast-${index}-${idx}" onkeyup="ficha.salvarDadosMagias(event, ${index}, ${idx}, 'castingTime')"></td>
                        <td><input class="fundoPretoDois fontesLegais" id="magiasTempo-${index}-${idx}" onkeyup="ficha.salvarDadosMagias(event, ${index}, ${idx}, 'duracao')"></td>
                        <td><button class="bg-dark" id="botaoExcluirSpell-${index}-${idx}">X</button></td>
                    </tr>`;
            });
            newHTML += /*html*/ `</table>`;
        });
        elementoPai.innerHTML = newHTML;
        this.spellsSlotsArray.forEach((x, index) => {
            const nivelInput = document.querySelector(`#quantidadespellsSlotsArray-${index}`);
            nivelInput.value = x.quantidade || '';
            x.magias.forEach((y, idx) => {
                const nomeInput = document.querySelector(`#magiasNome-${index}-${idx}`);
                nomeInput.value = y.nome || '';
                const rngInput = document.querySelector(`#magiasRng-${index}-${idx}`);
                rngInput.value = y.range || '';
                const lvInput = document.querySelector(`#magiasLv-${index}-${idx}`);
                lvInput.value = y.nivel || '';
                const castInput = document.querySelector(`#magiasCast-${index}-${idx}`);
                castInput.value = y.castingTime || '';
                const tempoInput = document.querySelector(`#magiasTempo-${index}-${idx}`);
                tempoInput.value = y.duracao || '';
                const botaoExcluirSpell = document.querySelector(`#botaoExcluirSpell-${index}-${idx}`);
                botaoExcluirSpell.addEventListener("click", (event) => {
                    ficha.apagarElementoArrayTabela(x.magias, idx, 'spellsSlotsArray');
                });
            });
            const botaoAdicionarSpell = document.querySelector(`#botaoAdicionarSpell-${index}`);
            botaoAdicionarSpell.addEventListener("click", (event) => {
                ficha.adicionarElementoArrayTabela(x.magias);
            });
        });
    }
    imprimirInventario() {
        const elementoPai = document.querySelector("#inventario");
        let newHTML = `<thead class="fontesLegais">
                <td width=95% >Nome</td>
                <td width=5%>Peso</td>
                </thead>`;
        this.inventario.forEach((x, index) => {
            newHTML += ` <tr>
                <td><input class="fundoPretoDois fontesLegais fonteBonita" id="nomeInventario-${index}" onkeyup="ficha.salvarLocalStorage(event, 'nome', ${index},'inventario')"></td>
                <td><input class="fundoPretoDois fontesLegais" id="pesoInventario-${index}" onkeyup="ficha.salvarLocalStorage(event, 'peso', ${index},'inventario')"></td>
                <td><button class="bg-dark" onclick="ficha.apagarElementoArray(${index},'inventario')">X</button></td>
                </tr> `;
        });
        elementoPai.innerHTML = newHTML;
        this.inventario.forEach((x, index) => {
            const nomeInput = document.querySelector(`#nomeInventario-${index}`);
            nomeInput.value = x.nome || '';
            const pesoInput = document.querySelector(`#pesoInventario-${index}`);
            pesoInput.value = x.peso || '';
        });
    }
    imprimirFicha() {
        this.imprimirAtributos();
        this.imprimirCombate();
        this.imprimirProficiencias('Habilidades', this.habilidades, 'habilidades');
        if (this.petSelecionado !== null) {
            this.imprimirProficiencias('Pets', this.pets.find(x => x.nome === this.petSelecionado), 'pets', this.petSelecionado);
        }
        this.imprimirInventario();
        this.imprimirGenericRoll();
        this.imprimirListaPets();
        this.imprimirListaMagias();
        const Input = document.querySelector(`#vidaInput`);
        Input.value = this.vida.min + '/' + this.vida.max;
        const Input2 = document.querySelector(`#vidaTempInput`);
        Input2.value = this.vida.temporaria;
        const camposTexto = [["jogadorInput", this.dados.nomeJogador], ["nomeInput", this.dados.nomePersonagem], ["idadeInput", this.dados.idade], ["profissaoInput", this.dados.profissao], ["generoInput", this.dados.genero], ["origemInput", this.dados.origem], ["notasTexto", this.notas]];
        camposTexto.forEach(x => {
            const elemento = document.querySelector(`#${x[0]}`);
            elemento.value = x[1];
        });
        const status = ["armorClass", "movimento", "spellsSlots", "profBonus", "hitDiceValue", "hitDiceQuantity"];
        status.forEach((x) => {
            const Input = document.querySelector(`#${x}Input`);
            Input.value = this[x];
        });
        const checkboxStatus = ["normal", "ferido", "morrendo", "morto"];
        checkboxStatus.forEach((x) => {
            const Input = document.querySelector(`#status${x}`);
            Input.checked = this[x];
        });
    }
    imprimirListaPets() {
        const elementoPai = document.querySelector(".petsSelect");
        let newHTML = '';
        this.pets.forEach(x => {
            newHTML += `<option value="${x.nome}">${x.nome}</option>`;
        });
        elementoPai.innerHTML = newHTML;
        elementoPai.value = this.petSelecionado;
    }
    adicionarPet() {
        const elementoPai = document.querySelector('.petsSelect');
        var opcaoNova = document.createElement('option');
        const promptText = prompt("Nome do Pet");
        if (promptText === null)
            return;
        opcaoNova.textContent = promptText;
        this.pets.push({
            nome: opcaoNova.textContent,
            proficienciaBonus: 0,
            vida: '',
            ac: '',
            proficiencias: proficiencias.map(x => ({ nome: x, modificador: 0, alocado: 0, valor: 0 })),
            savingThrow: savingThrow.map(x => ({ nome: x, modificador: 0, alocado: 0, valor: 0 })),
            ataque: [],
            combate: []
        });
        elementoPai.appendChild(opcaoNova);
        this.petSelecionado = opcaoNova.textContent;
        this.salvarCamposFirebase({ pets: this.pets, petSelecionado: this.petSelecionado });
        this.imprimirFicha();
    }
    excluirPet() {
        var _a;
        const elementoPai = document.querySelector('select');
        var opcaoExcluir = elementoPai.options[elementoPai.selectedIndex];
        this.pets.splice(this.pets.findIndex(x => x.nome === opcaoExcluir.value), 1);
        elementoPai.removeChild(opcaoExcluir);
        this.petSelecionado = ((_a = this.pets[0]) === null || _a === void 0 ? void 0 : _a.nome) || null;
        document.querySelector(".containerPets").innerHTML = '';
        const inputPets = document.querySelectorAll(".petSelectorContainer input");
        inputPets.forEach((x) => x.value = '');
        this.salvarCamposFirebase({ pets: this.pets, petSelecionado: this.petSelecionado });
        this.imprimirFicha();
    }
    selecionarPet(e) {
        this.petSelecionado = e.target.value;
        this.salvarCamposFirebase({ petSelecionado: this.petSelecionado });
        this.imprimirFicha();
    }
    adicionarElementoArray(property) {
        this[property].push({});
        this.salvarCamposFirebase({ [property]: this[property] });
        this.imprimirFicha();
    }
    adicionarElementoArrayTabela(item) {
        item.push({});
        this.salvarFichaFirebase();
        this.imprimirFicha();
    }
    apagarElementoArrayTabela(item, index, title) {
        item.splice(index, 1);
        this.salvarCamposFirebase({ [title]: this[title] });
        this.imprimirFicha();
    }
    apagarElementoArray(index, property) {
        this[property].splice(index, 1);
        this.salvarCamposFirebase({ [property]: this[property] });
        this.imprimirFicha();
    }
    salvarDadosMagias(e, index, idx, property) {
        this.spellsSlotsArray[index].magias[idx][property] = e.target.value;
        this.salvarCamposFirebase({ spellsSlotsArray: this.spellsSlotsArray });
    }
    salvarDadosPessoais(e, seletor) {
        this.dados[seletor] = e.target.value;
        this.salvarCamposFirebase({ dados: this.dados });
    }
    salvarStatus(e, property) {
        this[property] = e.target.value;
        this.salvarCamposFirebase({ [property]: this[property] });
    }
    salvarLocalStorage(e, seletor, index, property) {
        this[property][index][seletor] = e.target.value;
        this.salvarCamposFirebase({ [property]: this[property] });
    }
    salvarLocalStoragePet(e, property) {
        this.pets.find(x => x.nome === this.petSelecionado)[property] = (property === 'proficienciaBonus') ? parseInt(e.target.value) : e.target.value;
        this.salvarCamposFirebase({ pets: this.pets });
    }
    salvarDadosTabela(e, item, property, titulo) {
        item[property] = e.target.value;
        this.salvarCamposFirebase({ [titulo]: this[titulo] });
    }
    mudarCheckbox(e, text) {
        const optins = ["normal", "ferido", "morrendo", "morto"];
        optins.forEach(x => {
            this[x] = false;
        });
        this[text] = e.target.checked;
        this.condicao = text;
        this.salvarCamposFirebase({
            normal: this.normal,
            ferido: this.ferido,
            morrendo: this.morrendo,
            morto: this.morto,
            condicao: this.condicao
        });
        this.salvarCondicaoFirebase();
    }
    deathSave(e, isDeathSave) {
        const deathSaveContainer = document.querySelector("#deathSaveContainer");
        if (!isDeathSave) {
            deathSaveContainer.innerHTML = '';
            return;
        }
        ficha.salvarDeathSaveFirebase('sucesso', 0);
        ficha.salvarDeathSaveFirebase('fracasso', 0);
        deathSaveContainer.innerHTML = /*HTML*/ ` 
            <div>
                <span>Sucesso:</span>
                <div>
                    <input type="radio" name="deathsaveSucesso" onchange="ficha.salvarDeathSaveFirebase('sucesso',1)">    
                    <input type="radio" name="deathsaveSucesso" onchange="ficha.salvarDeathSaveFirebase('sucesso',2)">
                    <input type="radio" name="deathsaveSucesso" onchange="ficha.salvarDeathSaveFirebase('sucesso',3)">
                </div>    
            </div>
            <div>
                <span>Fracasso:</span>
                <div>
                    <input type="radio" name="deathsaveFracasso" onchange="ficha.salvarDeathSaveFirebase('fracasso',1)">
                    <input type="radio" name="deathsaveFracasso" onchange="ficha.salvarDeathSaveFirebase('fracasso',2)">
                    <input type="radio" name="deathsaveFracasso" onchange="ficha.salvarDeathSaveFirebase('fracasso',3)">
                </div>    
            </div>
        `;
    }
    mudarCaracteristica(e) {
        this.vida.min = e.target.value.split('/')[0];
        this.vida.max = e.target.value.split('/')[1];
        this.salvarCamposFirebase({ vida: this.vida });
        this.salvarStatusFirebase();
    }
    mudarVidaTemp(e) {
        this.vida.temporaria = e.target.value;
        this.salvarCamposFirebase({ vida: this.vida });
        this.salvarStatusFirebase();
    }
    mudarArmorClass(e) {
        this.armorClass = e.target.value;
        this.salvarCamposFirebase({ armorClass: this.armorClass });
        this.salvarArmorClassFirebase();
    }
    salvarArmorClassFirebase() {
        this.salvarCamposFirebase({ armorClass: this.armorClass });
    }
    salvarCondicaoFirebase() {
        this.salvarCamposFirebase({ condicao: this.condicao });
    }
    salvarDeathSaveFirebase(type, value) {
        this.salvarCamposFirebase({ [type]: value });
    }
    salvarStatusFirebase() {
        this.salvarCamposFirebase({ vida: this.vida });
    }
    salvarDadoFirebase(dadosGirados, titulo, diceType, rollType, petName) {
        const dadoRef = this.db.collection("Jogadores").doc("Dado");
        const dadoMudado = {
            idDocumento: this.id,
            dadosGirados,
            titulo,
            diceType,
            rollType,
            petName,
            id: (new Date()).getTime()
        };
        dadoRef.set(dadoMudado, { merge: true });
    }
    gerarDado(item, rollType, times, title, petName = null) {
        let newHTML = '';
        const dadosGirados = [];
        const resultados = [];
        for (let i = 0; i < times; i++) {
            dadosGirados.push({
                value: Math.floor(Math.random() * 20) + 1,
                modificador: parseInt(item.valor)
            });
            if (dadosGirados[i].value == 20) {
                if (petName == null) {
                    dadosGirados[i].modificador += parseInt(this.profBonus);
                }
                else {
                    dadosGirados[i].modificador += this.pets.find(x => x.nome === petName).proficienciaBonus;
                }
            }
            else if (dadosGirados[i].value == 1) {
                if (petName == null) {
                    dadosGirados[i].modificador -= parseInt(this.profBonus);
                }
                else {
                    dadosGirados[i].modificador -= this.pets.find(x => x.nome === petName).proficienciaBonus;
                }
            }
            resultados.push(dadosGirados[i].value + dadosGirados[i].modificador);
            newHTML += this.textoModal(String(dadosGirados[i].value), String(resultados[i]));
        }
        this.mudarModal(newHTML, title + (petName !== null ? ' - ' + petName : ''));
        this.salvarDadoFirebase(dadosGirados, title, 'Generico', rollType, petName);
    }
    gerarDadoCombate(index, property = 'combate', title = 'Combate', petName = null) {
        let result = [];
        result.push({
            value: 0
        });
        let somaString = [];
        const somaLista = this[property][index].dados.split("+");
        somaLista.forEach(q => {
            const itemSeparado = q.split("d");
            if (itemSeparado.length != 1) {
                for (let i = 0; i < parseInt(itemSeparado[0]); i++) {
                    const dadoGirado = Math.floor(Math.random() * parseInt(itemSeparado[1])) + 1;
                    somaString.push(String(dadoGirado));
                    result[0].value += dadoGirado;
                }
            }
            else {
                result[0].value += parseInt(itemSeparado[0]);
                somaString.push(itemSeparado[0]);
            }
        });
        title = (property === 'combate') ? title : this[property][index].nome;
        this.mudarModal(this.textoModal(somaString.join("+"), String(result[0].value), 'Dados'), title);
        this.salvarDadoFirebase(result, title, property, null, petName);
    }
    gerarDadoCombatePets(index, petName) {
        let result = [];
        result.push({
            value: 0
        });
        let somaString = [];
        const somaLista = this.pets.find(x => x.nome === petName).combate[index].dados.split("+");
        somaLista.forEach(q => {
            const itemSeparado = q.split("d");
            if (itemSeparado.length != 1) {
                for (let i = 0; i < parseInt(itemSeparado[0]); i++) {
                    const dadoGirado = Math.floor(Math.random() * parseInt(itemSeparado[1])) + 1;
                    somaString.push(String(dadoGirado));
                    result[0].value += dadoGirado;
                }
            }
            else {
                result[0].value += parseInt(itemSeparado[0]);
                somaString.push(itemSeparado[0]);
            }
        });
        this.mudarModal(this.textoModal(somaString.join("+"), String(result[0].value), 'Dados'), 'Combate - ' + petName);
        this.salvarDadoFirebase(result, 'Combate', 'combate', null, petName);
    }
    textoModal(dado, resultado, dadoTexto = "Dados") {
        return (`<div>${dadoTexto}: <p class="text-white" id="numeroDado">${dado}</p>
        Resultado: <p class="text-white" id="resultadoDado">${resultado}</p></div>`);
    }
    mudarModal(html, titulo) {
        const containerResultados = document.querySelector('#modalResultadoDadosContainer');
        const tituloResultados = document.querySelector('#resultadoTitulo');
        tituloResultados.innerHTML = `${titulo}`;
        containerResultados.innerHTML = html;
    }
}
const usuario = new URLSearchParams(window.location.search).get('usuario');
const ficha = new Ficha(usuario, db);
//# sourceMappingURL=index.js.map