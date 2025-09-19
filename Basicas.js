
import promptSync from "prompt-sync";


export class Ferramenta {
  constructor(nome) {
    this.nome = nome;
  }
  usar() { return true; } 
}


export class Objeto {
  constructor(nome, descricaoAntes = "", descricaoDepois = "") {
    this.nome = nome;
    this.descricaoAntes = descricaoAntes;
    this.descricaoDepois = descricaoDepois || descricaoAntes;
    this.acaoOk = false; // marcado quando a interação correta ocorreu
  }
  usar(_ferramenta) {
    return false; 
  }
  textoDescricao() {
    return this.acaoOk ? this.descricaoDepois : this.descricaoAntes;
  }
}

// --------- Mochila ---------
const CAPACIDADE_MOCHILA_PADRAO = 3;

export class Mochila {
  constructor(capacidade = CAPACIDADE_MOCHILA_PADRAO) {
    this.itens = new Map();    
    this.capacidade = capacidade;
  }
  cheia() { return this.itens.size >= this.capacidade; }
  guarda(ferramenta) {
    if (this.cheia()) return false;
    this.itens.set(ferramenta.nome, ferramenta);
    return true;
  }
  remove(nomeFerramenta) { return this.itens.delete(nomeFerramenta); }
  tem(nomeFerramenta) { return this.itens.has(nomeFerramenta); }
  pega(nomeFerramenta) { return this.itens.get(nomeFerramenta); } // referncia
  inventario() {
    const lista = Array.from(this.itens.keys());
    return lista.length ? lista.join(", ") : "(vazio)";
  }
}

// --------- Sala ---------
export class Sala {
  constructor(nome, engine) {
    this.nome = nome;
    this.engine = engine;
    this.portas = new Map();      // nomeSala -> Sala
    this.objetos = new Map();     // nomeObjeto -> Objeto
    this.ferramentas = new Map(); // nomeFerramenta -> Ferramenta
  }

  textoDescricao() {
    const portas = Array.from(this.portas.keys()).join(", ") || "nenhuma";
    const objetos = Array.from(this.objetos.keys()).join(", ") || "nenhum";
    const ferramentas = Array.from(this.ferramentas.keys()).join(", ") || "nenhuma";
    return [
      `Você está em: ${this.nome}`,
      `Portas: ${portas}`,
      `Objetos: ${objetos}`,
      `Ferramentas na sala: ${ferramentas}`
    ].join("\n");
  }

 
  usa(ferramentaNome, objetoNome) {
    if (!this.engine.mochila.tem(ferramentaNome)) return false;
    if (!this.objetos.has(objetoNome)) return false;

    const ferramenta = this.engine.mochila.pega(ferramentaNome);
    if (typeof ferramenta.usar === "function" && !ferramenta.usar()) {
      console.log(`${ferramentaNome} está sem energia/usos.`);
      return false;
    }

    const objeto = this.objetos.get(objetoNome);
    return objeto.usar(ferramenta);
  }

  // Coleta ferramenta da sala respeitando capacidade da mochila
  pega(nomeFerramenta) {
    if (!this.ferramentas.has(nomeFerramenta)) {
      console.log(`Não há "${nomeFerramenta}" nesta sala.`);
      return false;
    }
    if (this.engine.mochila.cheia()) {
      console.log(`Mochila cheia (capacidade ${this.engine.mochila.capacidade}). Use "descarta <ferramenta>" para liberar espaço.`);
      return false;
    }
    const f = this.ferramentas.get(nomeFerramenta);
    const ok = this.engine.mochila.guarda(f);
    if (ok) {
      this.ferramentas.delete(nomeFerramenta);
      console.log(`Você pegou "${nomeFerramenta}".`);
    }
    return ok;
  }
}

// --------- Engine ---------
export class Engine {
  constructor() {
    this.mochila = new Mochila();
    this.salaCorrente = null;

    // Estado de jogo para Critério 2
    this.estado = "rodando";         // "rodando" | "vitoria" | "derrota"
    this.msgFinal = null;
  }

  // Para sobrescrever no jogo específico
  criaCenario() {}

  // Compat c/ versões antigas: alguns jogos chamam isso para vitória
  indicaFimDeJogo() { this.indicaVitoria(); }

  indicaVitoria(msg = "Parabéns, você venceu!") {
    this.estado = "vitoria";
    this.msgFinal = msg;
  }

  indicaDerrota(msg = "Derrota: você não pode mais concluir o enigma.") {
    this.estado = "derrota";
    this.msgFinal = msg;
  }

  terminou() { return this.estado !== "rodando"; }

  joga() {
    this.criaCenario();
    const prompt = promptSync({ sigint: true });

    while (true) {
      if (!this.salaCorrente) {
        console.log("Sem sala corrente definida. Encerrando.");
        return;
      }

      // Mostra estado atual
      console.log("\n" + this.salaCorrente.textoDescricao());
      console.log(`Mochila: ${this.mochila.inventario()}`);

      // Lê comando
      const linha = (prompt("> ") || "").trim();
      if (!linha) continue;
      const [cmd, ...args] = linha.split(" ");

      // Parser de comandos
      if (cmd === "fim") {
        console.log("Jogo encerrado.");
        return;
      }

      if (cmd === "ajuda") {
        console.log('Comandos: sai <Sala>, pega <ferramenta>, usa <ferramenta> <objeto>, inventario, descarta <ferramenta>, ajuda, fim');
        continue;
      }

      if (cmd === "inventario") {
        console.log(`Mochila: ${this.mochila.inventario()}`);
        continue;
      }

      if (cmd === "descarta") {
        const nome = args[0];
        if (!nome) { console.log("Uso: descarta <ferramenta>"); continue; }
        if (!this.mochila.tem(nome)) { console.log(`Você não possui "${nome}".`); continue; }
        const ok = this.mochila.remove(nome);
        console.log(ok ? `Descartou "${nome}".` : `Não foi possível descartar "${nome}".`);
        continue;
      }

      if (cmd === "sai") {
        const destino = args.join(" ").trim();
        if (!destino) { console.log("Uso: sai <Sala>"); continue; }
        if (!this.salaCorrente.portas.has(destino)) {
          console.log(`Não há porta para "${destino}".`);
          continue;
        }
        this.salaCorrente = this.salaCorrente.portas.get(destino);
      }

      else if (cmd === "pega") {
        const qual = args[0];
        if (!qual) { console.log("Uso: pega <ferramenta>"); continue; }
        this.salaCorrente.pega(qual);
      }

      else if (cmd === "usa") {
        const ferr = args[0];
        const obj = args[1];
        if (!ferr || !obj) { console.log("Uso: usa <ferramenta> <objeto>"); continue; }
        const ok = this.salaCorrente.usa(ferr, obj);
        if (!ok) console.log("Nada acontece.");
      }

      else {
        console.log('Comando inválido. Dica: use "ajuda".');
      }

      // Checa fim de jogo (vitória/derrota) 
      if (this.terminou()) {
        if (this.msgFinal) console.log(this.msgFinal);
        return;
      }
    }
  }
}
