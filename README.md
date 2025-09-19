🏰 Scapes Nani – Adventure Game

Projeto desenvolvido para a disciplina de Programação Orientada a Objetos (POO) – PUCRS.
O objetivo é implementar um jogo de adventure simplificado em JavaScript (Node.js), utilizando conceitos de orientação a objetos.

📖 Enredo do Jogo

Você está preso em uma mansão misteriosa, após fugir de um perseguidor. Para escapar, precisa encontrar a Chave Mestra escondida em um baú no porão.
No caminho, salas, objetos e ferramentas devem ser explorados com cuidado:

A lanterna é essencial para iluminar o porão.

A chave enferrujada abre o baú.

O fogão pode levar à derrota se usado incorretamente.

Condição de Vitória: abrir a porta principal do hall com a chave mestra.
Condição de Derrota: perder a lanterna ou falhar em resolver os enigmas.

🛠️ Estrutura do Projeto

Basicas.js → núcleo do jogo (Engine, Sala, Mochila, etc.)

FerramentasScapes.js → definição das ferramentas (lanterna, chaves, etc.)

ObjetosScapes.js → objetos interativos (porta, estante, baú, fogão, etc.)

SalasScapes.js → modelagem das salas e conexões

Scapes_nani.js → arquivo principal do jogo (cenário + execução)

index.js → ponto de entrada (importa e roda o jogo)


▶️ Como Executar

Pré-requisitos:

- Node.js instalado
- Dependência prompt-sync (para entrada no console): npm install prompt-sync

Rodando o jogo:

-No terminal, dentro da pasta codigo: " node index.js " ou " node Scapes_nani.js "


🎮 Comandos do Jogo

sai <Sala> → mover para outra sala
pega <ferramenta> → coletar ferramenta
usa <ferramenta> <objeto> → usar ferramenta em objeto
inventario → listar ferramentas na mochila
descarta <ferramenta> → remover item da mochila
ajuda → listar comandos
fim → encerrar o jogo


👥 Autoria
Projeto individual desenvolvido por Bruno Furtado para a disciplina de POO – PUCRS.
