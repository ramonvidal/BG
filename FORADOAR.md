# Masmorra: Fora do Ar

RPG de texto para uma pessoa, offline, no estilo dos MUDs dos anos 2000. Um arquivo só: `foradoar.html`. Mesmo universo da Masmorra Ao Vivo, em tom mais sombrio.

**Atenção: este arquivo revela a história.**

## Como funciona

- **Comandos**: digitados (com abreviações, sinônimos, acentos opcionais e tolerância a um erro de digitação) ou tocados nas palavras sublinhadas e nos botões. `ajuda` mostra o que dá para fazer em cada lugar, `ajuda tudo` lista todos.
- **Combate**: `modo turnos` ou `modo tempo real`, com troca a qualquer momento, até no meio da luta. As regras são as mesmas: um compasso é a sua ação e a de cada inimigo. No tempo real um relógio roda o compasso (`velocidade lento`, `normal` ou `rápido`), e sem comando você ataca sozinho.
- **Golpes pesados** são anunciados um compasso antes. `defender` na hora certa anula o golpe e atordoa o inimigo.
- **Evolução**: 11 perícias que crescem com o uso, um ponto de vantagem por nível (25 vantagens), +10 de vida, vigor ou sinal por nível. 5 feitiços e 3 bordões, que são as palavras de poder.
- **Morte permanente**: o personagem é apagado e vai para o `memorial`. O corpo fica no lugar, com metade do ouro e a arma, para o próximo personagem encontrar.
- **Itens que revertem a morte**, só a partir de certo nível: Fita de Reprise (nível 7), Bigode do Pavê (nível 8) e Pé de Coelho Mutante (raro em contrarregras e vigias, nível 7).
- **Salvamento** automático no aparelho a cada comando. `exportar` gera um texto para levar o personagem a outro aparelho.

## Primeira região

50 lugares em 9 áreas, 10 personagens, 16 inimigos (5 chefes), 7 missões, contratos de caça, 7 fitas gravadas e 3 finais.

O Pouso do Eco é o elenco esquecido da primeira temporada do programa. As estrelas são câmeras, e a Torre Muda guarda o primeiro apresentador, que tenta refazer a plateia porque o contador de audiência saiu de zero para um.

### Segredos

| Segredo | Como chegar |
|---|---|
| Fundo do poço e duto até a mina | corda (Bento) na praça |
| Cripta e chave do operador | empurrar a lápide nova no cemitério; lá embaixo, empurrar o túmulo |
| Sacristia | arrombar à noite; o diário muda o destino do padre |
| Telhado e o gato Pavê | abrir a janela do quarto alugado; ele aparece à noite e quer o sachê |
| Camarim emparedado | picareta na parede do alojamento da mina |
| Canal 13 | clareira dos televisores, à noite: `sintonizar 13` |
| Atrás do espelho | remo (missão de Celeste), ilha, quebrar o espelho |
| Seu quarto | rasgar o céu pintado nos cenários |
| Terceiro final | ter as sete fitas |

## Como expandir

Os dados ficam no começo do script, separados do motor:

- `ITENS`, `RECEITAS`, `MOBS`: itens, alquimia e inimigos.
- `SALAS`: cada lugar tem área, nome, posição no mapa, descrição, saídas, objetos (com os verbos que aceitam), gente, inimigos, coleta e segredo.
- `NPCS`: fala inicial, assuntos e loja. `MISSOES`: etapas.
- Área nova: acrescente em `AREAS` e ligue uma saída. A sala `saida` (elevador da torre) é o ponto de partida da próxima região. `S.fl.fim` guarda o final escolhido: `off`, `ar` ou `fitas`.

Personagens salvos continuam valendo se os nomes internos (as chaves) não mudarem.

## Testes

`node tests/foradoar.js 20` percorre a história com os três finais, aciona cada objeto, assunto e item, e depois põe um robô para jogar 20 vidas por origem, uma vez atento e outra distraído. A dificuldade geral se ajusta em `DUREZA`.
