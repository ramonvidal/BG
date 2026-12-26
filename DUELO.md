# Masmorra: Duelo

Jogo de cartas com as mecânicas de Magic: The Gathering e o tema da Masmorra, feito para **aprender Magic jogando**. As cartas, nomes e desenhos são originais; as regras seguem as do Magic.

## O que tem

- **Escola**: 6 lições (terrenos e criaturas, bloqueios, pilha, palavras-chave, truque na hora certa, letal). As duas últimas são desafios de "vença neste turno".
- **Duelo**: 10 baralhos (5 de uma cor, 5 de duas) contra a IA, nos níveis Aprendiz e Normal. Dicas aparecem na primeira vez que cada situação acontece.
- **Montar baralho**: todas as cartas liberadas, até 4 cópias, mínimo de 40 cartas, curva de custo e sugestão de terrenos.
- **Guia**: regras e termos, com o nome em inglês usado no Magic.

## Cores

| Duelo | Magic | Terreno | Estilo |
|---|---|---|---|
| Elenco | Branco | Estúdio | muitas criaturas pequenas, proteção |
| Sinal | Azul | Central de Sinal | voar, comprar, anular |
| Assombro | Preto | Shopping Zumbi | destruir, descarte, cemitério |
| Fogo | Vermelho | Arena | ataque rápido, dano direto |
| Fera | Verde | Esgoto Neon | criaturas grandes, energia extra |

## Regras implementadas

Fases completas do turno, pilha e prioridade, ações baseadas no estado, habilidades ativadas e desencadeadas, auras, equipamentos, fichas, marcadores, mulligan, enjoo de invocação e 12 palavras-chave.

## Simplificações (também listadas no Guia do jogo)

- O jogo escolhe quais terrenos virar e como dividir o dano entre vários bloqueadores.
- Depois de lançar algo, a prioridade passa direto para o rival.
- Baralhos de 40 cartas; sem planeswalkers, cartas lendárias, reserva nem cartas multicoloridas.
- A partida em andamento não é salva: fechar o jogo encerra o duelo.

## Como mexer

Tudo está em `duelo.html`. `CARDS` define as cartas e `DECKS` os baralhos. Cada carta tem `cost` (ex.: `"2W"`), `tg` (alvos), `fx` (efeito) e `ai` (como a IA usa). O texto das cartas é montado por `rulesText`. O motor (de `newGame` a `playGame`) não depende da tela, então dá para simular partidas entre IAs no Node.

## Arte 8 bits

Desenhada no próprio código, sem arquivos de imagem. Em `SPR` (criaturas) e `ICP` (mágicas e artefatos), cada desenho é uma grade de 16x16 letras, uma por cor da paleta `PX`; linhas com 8 letras são espelhadas. `a`, `b` e `c` são a cor da carta (normal, escura e clara), e o contorno é automático. `SCN` tem os cenários (80x52) e `SYM` os símbolos (9x9). Mostre os desenhos em múltiplos de 18 px para os pixels ficarem iguais.

`masmorra.html` usa a mesma arte, com mais desenhos (os 12 andares e outras criaturas). Um desenho mudado num jogo precisa ser copiado para o outro.

## Balanceamento

Todos contra todos, 1.440 partidas entre IAs no nível Normal: vitórias por baralho entre 38% e 64%, 19 turnos em média, quem começa vence 54%. O nível Normal vence o Aprendiz em 71% das partidas com o mesmo baralho. Os extremos são Coisas do Ralo (64%) e Fauna do Esgoto (63%) contra Esquadrilha Aérea (38%) e Sinal Pirata (40%): a IA joga pior com baralhos azuis, que dependem de esperar.
