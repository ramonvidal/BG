# Masmorra: Fora do Ar

RPG de texto para uma pessoa, offline, no estilo dos MUDs dos anos 2000. Um arquivo só: `foradoar.html`. Mesmo universo da Masmorra Ao Vivo, em tom mais sombrio.

**Atenção: este arquivo revela a história.**

## Como funciona

- **Comandos**: digitados (com abreviações, sinônimos, acentos opcionais e tolerância a um erro de digitação) ou tocados nas palavras sublinhadas e nos botões. `ajuda` mostra o que dá para fazer em cada lugar, `ajuda tudo` lista todos.
- **Combate**: `modo turnos` ou `modo tempo real`, com troca a qualquer momento, até no meio da luta. As regras são as mesmas: um compasso é a sua ação e a de cada inimigo. No tempo real um relógio roda o compasso (`velocidade lento`, `normal` ou `rápido`), e sem comando você ataca sozinho.
- **Golpes pesados** são anunciados um compasso antes. `defender` na hora certa anula o golpe e atordoa o inimigo.
- **Evolução**: 11 perícias que crescem com o uso, um ponto de vantagem por nível (32 vantagens), +10 de vida, vigor ou sinal por nível. 7 feitiços e 4 bordões, que são as palavras de poder.
- **Morte permanente**: o personagem é apagado e vai para o `memorial`. O corpo fica no lugar, com metade do ouro e a arma, para o próximo personagem encontrar.
- **Itens que revertem a morte**, só a partir de certo nível: Fita de Reprise (nível 7), Bigode do Pavê (nível 8) e Pé de Coelho Mutante (raro em contrarregras e vigias, nível 7) e plaquinha Não Perturbe (nível 13, no hotel).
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

## Segunda região: Hotel Infinito

38 lugares em 5 áreas, 9 personagens, 14 inimigos (5 chefes, 2 deles opcionais), 6 missões, 7 lembranças e 3 finais. Entrada pelo elevador da torre (`descer`), que também sobe de volta. Feito para quem chega por volta do nível 11 e termina por volta do 17.

O hotel guarda o elenco entre uma temporada e outra, e ninguém consegue sair. Todos os relógios marcam dez para a meia-noite. O dia e a noite viram **festa** e **hora morta**. O personagem do jogador foi o Espectador 1: assistia ao programa cancelado, escalou a si mesmo para avisar o elenco e já passou por ali dezesseis vezes. No fim, o contador continua em 1, e alguém está na cadeira: é o gancho da terceira região.

Para sair é preciso pagar três dívidas:

| Dívida | Solução |
|---|---|
| Mala (depósito, subsolo) | chave de serviço na despensa; vencer o Maleiro; `senha 314`, o número de estrelas (413) de trás para a frente |
| Dança (salão) | partitura na biblioteca, pôr no piano, `dançar` na hora morta; ela dá pistas do que quer ver, e cada pista é uma direção da sala |
| Chave do 413 (terceiro andar) | botão 3 na rouparia, usar no painel do elevador; vencer o Salva-Vidas |

| Segredo | Como chegar |
|---|---|
| Fim do corredor que se repete | seguir se tudo estiver igual, voltar se algo mudou; cinco acertos seguidos |
| Atrás da lua | quebrar a lua no jardim |
| Sala de registros | puxar o livro vermelho na biblioteca; o livro lista os personagens mortos do jogador |
| Quarto dos funcionários | empurrar o barril grande na adega |
| Sete lembranças | mala, atrás da lua, banheira do 217, dança, quarto dos funcionários, cofre do 212, sala de registros |
| Cartola | ganhar 400 moedas ou mais de uma vez nas cartas |
| Travesseiro da Maria | levar a pantufa do Seu Quarto (primeira região) à suíte 305 |
| Terceiro final | ter as sete lembranças |

Mecânicas próprias: inimigos que erguem espelho (golpe de arma volta, feitiço passa), traças que roubam sinal, jogo de cartas (`apostar 50`, `alta`, `baixa`, `parar`) e penhor de perícias (`penhorar`, `resgatar`).

## Como expandir

Os dados ficam no começo do script, separados do motor:

- `ITENS`, `RECEITAS`, `MOBS`: itens, alquimia e inimigos.
- `SALAS`: cada lugar tem área, nome, posição no mapa, descrição, saídas, objetos (com os verbos que aceitam), gente, inimigos, coleta e segredo.
- `NPCS`: fala inicial, assuntos e loja. `MISSOES`: etapas.
- Área nova: acrescente em `AREAS` e ligue uma saída. A sala `saida2` (elevador de carga, botão SHOPPING) é o ponto de partida da próxima região. Os finais escolhidos ficam em `S.fl.fim` (`off`, `ar`, `fitas`) e `S.fl.fim2` (`liberar`, `assinar`, `lembrar`).
- Saída com `ir` chama uma função que decide o destino (é assim que o corredor se repete). `usa` numa sala diz o que cada item faz ali.
- Num inimigo: `dz` é o multiplicador de dano próprio, `esp` ergue espelho, `dren` rouba sinal, `brasa` queima, `meia` é a função que roda quando o chefe chega à metade da vida.

Personagens salvos continuam valendo se os nomes internos (as chaves) não mudarem.

## Testes

`node tests/foradoar.js 20` percorre as duas regiões com os três finais de cada uma, aciona cada objeto, assunto e item, e depois põe um robô para jogar 20 vidas por origem, uma vez atento e outra distraído. A dificuldade da caverna se ajusta em `DUREZA`, e a do hotel em `AJ`.
