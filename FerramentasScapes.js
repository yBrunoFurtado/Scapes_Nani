// FerramentasScapes.js
// regras de uso (bateria, quantidade de usos etcc)

import { Ferramenta } from "./Basicas.js";

// Lanterna com bateria limitada 
export class Lanterna extends Ferramenta {
  #bateria; // atributo privado que controla quantos usos ainda restam

  constructor(usos = 5) {
    // "lanterna" é o identificador usado nos comandos do jogo
    super("lanterna");
    this.#bateria = usos;
  }

  // getter para exibir a bateria atual em mensagens
  get bateria() { return this.#bateria; }

  // ao "usar" a lanterna, consumimos 1 de bateria -  retorna false se acabou
  usar() {
    if (this.#bateria <= 0) return false;
    this.#bateria -= 1;
    return true;
  }

  // cenário de derrota: explosão no fogão  == lanterna fica inutilizável
  zerar() { this.#bateria = 0; }
}

// Chave enferrujada descartável 
export class ChaveEnferrujada extends Ferramenta {
  #usos;

  constructor(usos = 1) {
    super("chave_enferrujada");
    this.#usos = usos; // por padrao com  1 uso
  }

  // consome 1 uso. Se já acabou, retorna false 
  usar() {
    if (this.#usos <= 0) return false;
    this.#usos -= 1;
    return true;
  }

  get usosRestantes() { return this.#usos; }
}

// Chave Mestra: usada apenas para abrir a porta final 
export class ChaveMestra extends Ferramenta {
  constructor() { super("chave_mestra"); }
  usar() { return true; }
}
