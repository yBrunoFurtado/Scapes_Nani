// Scapes_nani.js

import { Engine } from "./Basicas.js";
import { HallEntrada, Biblioteca, Cozinha, Porao, Quarto, Jardim } from "./SalasScapes.js";

export class Scapes_nani extends Engine {
  constructor() { super(); }

  criaCenario() {
    // cria as salas do mapa 
    const hall = new HallEntrada(this);
    const biblioteca = new Biblioteca(this);
    const cozinha = new Cozinha(this);
    const porao = new Porao(this);
    const quarto = new Quarto(this);
    const jardim = new Jardim(this);

    // conexoes  
    hall.portas.set("Biblioteca", biblioteca);
    biblioteca.portas.set("Hall_de_Entrada", hall);

    hall.portas.set("Cozinha", cozinha);
    cozinha.portas.set("Hall_de_Entrada", hall);

    cozinha.portas.set("Porao", porao);
    porao.portas.set("Cozinha", cozinha);

    hall.portas.set("Quarto", quarto);
    quarto.portas.set("Hall_de_Entrada", hall);

    quarto.portas.set("Jardim", jardim);
    jardim.portas.set("Quarto", quarto);

    // sala inicial do jogo
    this.salaCorrente = hall;
  }
}
