// SalasScapes.js
import { Sala } from "./Basicas.js";
import { Lanterna, ChaveEnferrujada, ChaveMestra } from "./FerramentasScapes.js";
import { PortaSaida, Estante, Bau, Gaveta, Fogao } from "./ObjetosScapes.js";

export class HallEntrada extends Sala {
  constructor(engine) {
    super("Hall_de_Entrada", engine);
    this.objetos.set("porta_saida", new PortaSaida());
  }
  usa(ferramenta, objeto) {
    if (!this.engine.mochila.tem(ferramenta)) return false;
    if (!this.objetos.has(objeto)) return false;
    const ferr = this.engine.mochila.pega(ferramenta);
    if (typeof ferr.usar === "function" && !ferr.usar()) {
      console.log(`${ferramenta} está sem energia/usos.`);
      return false;
    }
    const porta = this.objetos.get(objeto);
    const ok = porta.usar(ferr);
    if (ok && porta.acaoOk) this.engine.indicaVitoria("Parabéns, você escapou da mansão!");
    return ok;
  }
}

export class Biblioteca extends Sala {
  constructor(engine) {
    super("Biblioteca", engine);
    this.objetos.set("estante", new Estante());
    this.revelouCompartimento = false;
  }
  usa(ferramenta, objeto) {
    if (!this.engine.mochila.tem(ferramenta)) return false;
    if (!this.objetos.has(objeto)) return false;
    const ferr = this.engine.mochila.pega(ferramenta);
    if (typeof ferr.usar === "function" && !ferr.usar()) {
      console.log(`${ferramenta} está sem energia/usos.`);
      return false;
    }
    const estante = this.objetos.get(objeto);
    const ok = estante.usar(ferr);
    if (ok && !this.revelouCompartimento) {
      this.ferramentas.set("chave_enferrujada", new ChaveEnferrujada());
      this.revelouCompartimento = true;
    }
    return ok;
  }
}

export class Cozinha extends Sala {
  constructor(engine) {
    super("Cozinha", engine);
    this.ferramentas.set("lanterna", new Lanterna());
    this.objetos.set("gaveta", new Gaveta());
    this.objetos.set("fogao", new Fogao());
  }
  usa(ferramenta, objeto) {
    if (!this.engine.mochila.tem(ferramenta)) return false;
    if (!this.objetos.has(objeto)) return false;
    const ferr = this.engine.mochila.pega(ferramenta);
    if (typeof ferr.usar === "function" && !ferr.usar()) {
      console.log(`${ferramenta} está sem energia/usos.`);
      return false;
    }
    const obj = this.objetos.get(objeto);
    const result = obj.usar(ferr);

    //  Derrota  ao usar lanterna no fogão
    if (objeto === "fogao" && ferr.nome === "lanterna") {
      this.engine.indicaDerrota("Derrota: a explosão danificou sua lanterna e você não conseguirá concluir o enigma.");
    }
    return !!result;
  }
}

export class Porao extends Sala {
  constructor(engine) {
    super("Porao", engine);
    this.objetos.set("bau", new Bau());
    this.iluminado = false;
  }
  usa(ferramenta, objeto) {
    if (!this.engine.mochila.tem(ferramenta)) return false;
    if (!this.objetos.has(objeto)) return false;
    const ferr = this.engine.mochila.pega(ferramenta);

    if (ferr.nome === "lanterna") {
      if (typeof ferr.usar === "function" && !ferr.usar()) {
        console.log("A lanterna está sem bateria.");
        return false;
      }
      this.iluminado = true;
      console.log("O porão está iluminado.");
      return true;
    }

    if (ferr.nome === "chave_enferrujada") {
      if (!this.iluminado) {
        console.log("Está escuro demais para abrir o baú.");
        return false;
      }
      if (typeof ferr.usar === "function" && !ferr.usar()) {
        console.log("A chave enferrujada já quebrou / não funciona mais.");
        return false;
      }
      const bau = this.objetos.get(objeto);
      const ok = bau.usar(ferr);
      if (ok && bau.acaoOk) this.ferramentas.set("chave_mestra", new ChaveMestra());
      return ok;
    }
    return false;
  }
}

export class Quarto extends Sala {
  constructor(engine) { super("Quarto", engine); }
}
export class Jardim extends Sala {
  constructor(engine) { super("Jardim", engine); }
}
