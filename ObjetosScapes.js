// ObjetosScapes.js
// Os objetos reagem as ferramentas quando utiliza-se o  método usar(ferramenta)
// Cada objeto tem 2 descricoes: antes e depois da ação

import { Objeto } from "./Basicas.js";
import { Lanterna, ChaveEnferrujada, ChaveMestra } from "./FerramentasScapes.js";

// Porta de saída do Hall: só abre com a Chave Mestra
export class PortaSaida extends Objeto {
  constructor() {
    super("porta_saida", "A porta está trancada.", "Você abriu a porta e escapou!");
  }

  usar(ferramenta) {
    if (ferramenta instanceof ChaveMestra) {
      this.acaoOk = true;   // marca que a acao correta ocorreu
      return true;          // permite que a sala sinalize fim de jogo
    }
    return false;
  }
}

// Estante da Biblioteca: só “revela” compartimento ao usar a lanterna (devido a  luz)
export class Estante extends Objeto {
  constructor() {
    super("estante", "Uma estante empoeirada.", "Você encontrou um compartimento secreto!");
  }

  usar(ferramenta) {
    if (ferramenta instanceof Lanterna) {
      this.acaoOk = true; // sinaliza que a pista foi revelada
      return true;
    }
    return false;
  }
}

// Bau do Porao: abre com a Chave Enferrujada (quando já estiver iluminado)
export class Bau extends Objeto {
  constructor() {
    super("bau", "Um baú trancado no escuro.", "Você abriu o baú! Dentro havia uma Chave Mestra.");
  }

  usar(ferramenta) {
    if (ferramenta instanceof ChaveEnferrujada) {
      this.acaoOk = true;
      return true;
    }
    return false;
  }
}

// Gaveta na Cozinha: objeto “flavor” (não faz parte do enigma da vitória)
export class Gaveta extends Objeto {
  constructor() {
    super("gaveta", "Uma gaveta emperrada.", "Você conseguiu abrir a gaveta (estava vazia).");
  }

  usar() { return false; } // por enquanto, sem interação útil
}

// Fogão: armadilha. Usar lanterna nele causa “explosão” e zera a bateria
// Atende ao requisito “possibilidade de derrota” -  perde a ferramenta essencial
export class Fogao extends Objeto {
  constructor() {
    super("fogao", "Um fogão a gás antigo.", "O fogão está queimado … que cheiro de gás!");
  }

  usar(ferramenta) {
    if (ferramenta instanceof Lanterna) {
      console.log("A chama atingiu um vazamento de gás! A explosão danificou sua lanterna.");
      ferramenta.zerar(); // sem bateria → derrota
      return true;        // açao ocorreu (efeito negativo)
    }
    return false;
  }
}
