# 🏰 Scapes Nani – Adventure Game

Um **jogo de aventura simplificado** desenvolvido em **JavaScript (Node.js)** para a disciplina de **Programação Orientada a Objetos (PUCRS)**.  
Explore salas, colete ferramentas, resolva enigmas e descubra a saída da mansão misteriosa!

---

## 📖 Enredo

Você acorda preso em uma **mansão sombria**.  
Seu objetivo: **escapar pela porta principal** do Hall de Entrada.  
Para isso, será necessário:  
- Explorar **6 salas** (Hall, Biblioteca, Cozinha, Porão, Quarto e Jardim)  
- Interagir com **objetos misteriosos** (porta, estante, baú, gaveta, fogão…)  
- Usar **3 ferramentas** (lanterna, chave enferrujada e chave mestra)  

⚠️ Cuidado: nem todas as escolhas levam à vitória. Um passo em falso pode selar sua derrota!

---

## 🛠️ Estrutura do Projeto
codigo/
│── Basicas.js # Núcleo do jogo (Engine, Sala, Mochila, etc.)
│── FerramentasScapes.js # Definição das ferramentas
│── ObjetosScapes.js # Objetos interativos
│── SalasScapes.js # Modelagem das salas
│── Scapes_nani.js # Arquivo principal do jogo
│── index.js # Ponto de entrada
│── package.json # Configuração do projeto


---

## ▶️ Como Executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado  
- Dependências do projeto:  
  ```bash
  npm install

## Rodando o jogo
  No terminal, dentro da pasta codigo: " node index.js " ou " node Scapes_nani.js"

  | Comando                     | Ação                              |
| --------------------------- | --------------------------------- |
| `sai <Sala>`                | Mover para outra sala             |
| `pega <ferramenta>`         | Coletar uma ferramenta disponível |
| `usa <ferramenta> <objeto>` | Usar uma ferramenta em um objeto  |
| `inventario`                | Mostrar itens da mochila          |
| `descarta <ferramenta>`     | Remover item da mochila           |
| `ajuda`                     | Listar comandos disponíveis       |
| `fim`                       | Encerrar o jogo                   |


👨‍💻 Autor

Projeto desenvolvido por Bruno Furtado 
PUCRS – Disciplina de Programação Orientada a Objetos
