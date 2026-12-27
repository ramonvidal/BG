# Masmorra Ao Vivo — balanceamento (versão de 12 andares)

Medido com um robô que simula cada jogada (cartas e habilidades) antes de escolher, monta combos,
escolhe Fãs e cartas por uma tabela de qualidade, remove cartas fracas e planeja o caminho no mapa.
Ele joga como uma pessoa experiente; uma pessoa começando deve ir menos longe.

## Taxa de vitória do robô (chegar ao fim do 12º andar)

| Cenário | Brigão | Pirotécnico | Dublê |
|---|---|---|---|
| Sem nenhuma melhoria do Estúdio (20 corridas cada)¹ | 40% | 35% | 25% |
| Todas as melhorias no máximo (15 cada) | 67% | 80% | 53% |
| Temporada 5 com tudo no máximo (15 cada) | 7% | 13% | 7% |

¹ Medido antes do último ajuste do Estúdio (Preparo Físico, Ensaio Geral, Agenda Cheia e Camarim Maior), que não afeta esta configuração, e antes do reforço de vida extra da Temporada 5.

Sem melhorias, o robô chega em média ao andar 10. As mortes começam no andar 3 e se concentram nos andares 9 a 12.
Vida perdida por luta comum: ~2 no andar 1, ~10 no andar 9, ~25 no andar 12. Chefes: ~18 no andar 1, ~35 no andar 12.

## Ajustes feitos com base nos testes

1. **Brigão forte demais** (Suplex atordoava 44 vezes por corrida): Suplex passou a custar 5 cargas de Força.
2. **Pirotécnico fraco** (13%): Grande Final mais barata e mais forte, Piromaníaco +40%, +3 de vida.
3. **Dublê fraco** (13–15%): habilidades mais fortes e mais baratas, +4 de vida.
4. **Habilidades em excesso** (até 130 por corrida): Ensaio Geral dá cargas sorteadas; Roteiro Pronto reduz só o maior custo.
5. **Progresso permanente forte demais** (tudo no máximo vencia até a Temporada 5 em 47–73%):
   Camarim até 4 Fãs, Preparo Físico +3 por nível, Ensaio e Agenda até nível 2, e Temporadas mais duras.

## Observações

- O progresso entre corridas tem efeito claro: sem melhorias, ~35% de vitórias; com tudo no máximo, ~65%.
- A Temporada 5 com tudo no máximo é o desafio final: só combos bem montados passam.
- Os Fãs preferidos do robô (Câmera de Replay, Roteiro Pronto, Fã Obcecado) refletem a tabela que eu dei a ele, não necessariamente os melhores. Vale observar o que jogadores reais escolhem.

## Pacote "Roteiros da Nova Temporada" (30 cartas novas)

8 cartas por classe + 6 neutras. As comuns entram no jogo direto; as incomuns, raras e lendárias (18) são liberadas no Estúdio.
Arquétipos: Brigão (contra-ataque e combos de Força), Pirotécnico (bombas e queimadura em massa), Dublê (risco controlado),
neutras que viabilizam combos (Coringa de Cena, Close-up, Duplicar Cena, Ensaio Rápido).

Vitória do robô, sem / com o pacote: sem melhorias 23% / 20%; tudo no máximo ~67%¹ / 73%; Temporada 5 com tudo no máximo ~9%¹ / 16%.
Dentro do ruído estatístico (±10 pontos): o pacote não deixou o jogo mais fácil nem mais difícil. Com ele, as três classes ficaram iguais (20% cada, sem melhorias).
Nenhuma carta nova aparece como obrigatória: as corridas que pegam cada uma vencem perto da média.

¹ Medidos antes deste pacote (não foram rodados de novo nesta comparação).
Precaução: o nível de combo foi limitado a 6, porque o Lutador Profissional mantém o combo entre turnos e ele poderia crescer sem limite.

## Diversificação (eventos, traços de inimigos, cenários)

Entraram 15 salas de evento, 8 traços de inimigo (elites a partir do andar 3, comuns a partir do 4), cenários por andar e vinhetas de episódio.
- Primeira versão: os traços apareciam já no andar 1 e a vitória (sem melhorias, com o pacote de cartas) caiu de 20% para 8%; muitas mortes cedo contra elites com traços. Traços passaram a começar no andar 3 e ficaram mais suaves.
- Foi encontrado um **empate eterno**: inimigos que se regeneram ou se dividem contra um Dublê que defende tudo, e a luta nunca acabava. Correção: a partir do turno 15 a plateia se entedia e todo inimigo ganha +2 de Força por turno. Luta mais longa medida depois: 22 turnos.
- Resultado final (sem melhorias, com o pacote): Brigão 24%, Pirotécnico 20%, Dublê 12% (19% no geral, igual ao de antes da diversificação).

## Rodada 5: novas classes e inimigos exclusivos

O que mudou:
- Duas classes novas:
  - **Influenciadora**: 160 Fama. Fama é força: +1 de dano a cada 4 de Audiência.
  - **Hacker**: 190 Fama. Vírus que se replica, e todo golpe infecta.
- 13 inimigos exclusivos espalhados pelos andares 2–12.
- Fileira de inimigos em grade: com 4 ou 5 inimigos, tudo cabe na tela.

Ajustes até equilibrar:
- Influenciadora e Hacker começaram com 0% de vitórias.
- Cada uma ganhou 2 cartas defensivas:
  - Influenciadora: Assessoria de Imprensa e Bloquear Hater.
  - Hacker: Antivírus Pirata e Honeypot.
- Hacker: vida 78 → 84, Exploit 5 → 6 de Vírus, Reboot 10 → 13 de escudo, e o passivo "todo golpe infecta".
- Dublê: vida 86 → 92. Dublê de Risco agora dá escudo mínimo 12 (máx. 45).

Resultado do bot (perfil "pack"):

| Classe | Vitórias | Andar médio |
|---|---|---|
| Brigão | 13% (40 corridas) | 8.6 |
| Pirotécnico | 18% (40) | 8.2 |
| Dublê | 15% (40) | 8.6 |
| Influenciadora | 10–15% (20) | 7.8 |
| Hacker | 10–15% (20) | 8.3 |

Nenhum erro de script. Um bom jogador humano deve ficar acima desses números.

## Rodada 6: mapa com rotas

Antes, cada sala do mapa era sorteada de forma independente. Uma coluna podia ter 3 tesouros e outra 3 lutas, e às vezes não havia conexão entre as colunas.

Agora todo andar tem as mesmas 3 rotas, em colunas sorteadas:

| Rota | Salas | Troca |
|---|---|---|
| Arriscada | 2 lutas + 1 elite (ou elite + tesouro) | Mais prêmios, custa vida |
| Equilibrada | 2 lutas + 1 parada (evento, loja ou tesouro) | Um pouco de tudo |
| Tranquila | 1 luta + 2 paradas | Poupa vida, mas o baralho cresce menos |

Regras do mapa:
- As rotas se cruzam no máximo 1 vez por par de colunas em cada fileira, sem cruzamento em X.
- Todo caminho possível tem pelo menos 1 luta.
- Antes do chefe há sempre uma Zona Segura nas três rotas.
- Na Arena ("Voto da plateia"), só a rota Equilibrada ganha uma elite extra. Testei elite extra também na Arriscada, e ela matava demais.

Outras mudanças:
- Pirotécnico: vida 78 → 82.
- O bot não escolhia salas de evento por causa de um valor em branco na avaliação dele. Isso foi corrigido no bot.

Resultado do bot (perfil "pack", 30 corridas por classe; Pirotécnico com 40, depois do ajuste):

| Classe | Vitórias |
|---|---|
| Brigão | 13% |
| Pirotécnico | 10% |
| Dublê | 13% |
| Influenciadora | 13% |
| Hacker | 10% |

## Rodada 7: fãs ligados à classe

Fãs que dependem de uma mecânica agora só aparecem para a classe que usa essa mecânica. O jogo verifica isso lendo as cartas e as habilidades da classe:

| Fã | Mecânica exigida | Aparece para |
|---|---|---|
| Piromaníaco | Queimadura | Pirotécnico |
| Blogueira Parceira (era "Influenciadora") | cartas de Espetáculo | Brigão, Pirotécnico, Influenciadora, Dublê |
| Fã Obcecado | cartas de Força | Brigão, Hacker, Dublê |
| Estagiário Explorado | cartas que se exaurem | todas menos a Influenciadora |

Fãs novos:

| Fã | Efeito | Aparece para |
|---|---|---|
| Fórum Anônimo | +1 em todo Vírus aplicado | Hacker |
| Ortopedista de Plantão | +4 de escudo quando você se machuca | Dublê |
| Personal Trainer | +1 de Força a cada 3 cartas de Força | Brigão, Hacker, Dublê |
| Fã-Clube Oficial | começa cada luta com 4 de Audiência | Influenciadora, Dublê |

O fã inicial do Estúdio também respeita a classe. Hacker: vida 84 → 88.

Resultado do bot (perfil "pack"):

| Classe | Vitórias |
|---|---|
| Brigão | 13% (30 corridas) |
| Pirotécnico | 20% (30) |
| Dublê | 10% (30) |
| Influenciadora | 20% (40) |
| Hacker | 8% (40, depois do ajuste) |

## Rodada 8: robô novo, cartas da Hacker, mapa e Estúdio

**Robô novo (`tests/bot.js`).** O robô antigo ficava fora do repositório e se perdeu. O novo está no repositório. Ele escolhe cada jogada simulando todas as cartas e habilidades possíveis e medindo o resultado. Uso: `node tests/bot.js 60 LPDIH pack`.

Ele joga de outro jeito, então os números não se comparam com as rodadas anteriores:
- Aproveita muito melhor o Vírus.
- Joga pior com Queimadura e Força.

Na primeira medição, a Hacker era a classe **mais forte** (23–28% de vitórias), e não a mais fraca.

**Hacker (mudanças nas cartas, vida de volta para 84):**
- Backdoor: continua causando 2× o Vírus do alvo (3× melhorada), mas agora o alvo perde metade do Vírus. Antes, Botnet + Ransomware + Backdoor formavam um motor sem custo.
- Três cartas novas:
  - **Keylogger:** 3 de Vírus e 2 de Fraco.
  - **Patch de Emergência:** 7 de escudo, +2 por inimigo infectado.
  - **Proxy Reverso:** poder; +2 de escudo sempre que o Vírus causa dano.
- Na primeira versão, o escudo do Proxy era proporcional ao Vírus, e a Hacker venceu 45% das corridas. Agora o valor é fixo.

**Mapa:** a última fileira virou uma única Zona Segura no meio, onde as três rotas se encontram.

**Estúdio:** a Fama tem novos usos.
- **Maestria** por classe, em 3 níveis (100, 200 e 350):
  1. Carta incomum melhorada no início da corrida.
  2. Talento da classe.
  3. Cargas de habilidade no início de cada luta.
- **Favores da Produção:** compras avulsas que valem só para a próxima corrida e podem ser compradas de novo:
  - Cachê Adiantado (50)
  - Kit Médico (40)
  - Fã Contratado (80)
  - Roteiro Vazado (100)

Resultado do robô novo (perfil "pack", 60 corridas por classe, sem Maestria):

| Classe | Vitórias | Andar médio |
|---|---|---|
| Brigão | 2% | 8.2 |
| Pirotécnico | 0% | 7.3 |
| Dublê | 5% | 9.0 |
| Influenciadora | 10% | 8.5 |
| Hacker | 15% | 9.7 |

Pirotécnico e Brigão ficaram baixos neste robô, mas estavam entre 13% e 20% no antigo. É provável que parte disso venha do jeito do robô novo jogar.

## Rodada 9 — Brigão e Pirotécnico

Medição de partida (60 corridas, perfil `pack`): Brigão 8%, Pirotécnico 0% (morria no andar 6,8 em média; perdia ~60 de vida por chefe a partir do andar 8).

Mudanças:
- **Brigão — Sangue quente (traço de classe):** todo turno em que joga ao menos um ataque, ganha 1 de Força até o fim da luta.
- Brigão: Muralha de Músculos 12/16 → 15/20 de escudo; Suplex custa 4 de Força em vez de 5.
- **Pirotécnico — Todo golpe acende (traço):** cada acerto aplica +1 de Queimadura; inimigos com 12+ de Queimadura causam 20% menos dano (a prévia da intenção já mostra o valor reduzido).
- Pirotécnico: Coquetel 5/5 → 6/6 (7/7 → 8/8), Molotov 6 → 8 (9 → 11), Faísca 3 → 4 (4 → 6), Escudo de Sucata 9 → 11, Bomba de Fumaça 7 → 9, Escudo Térmico mín. 5 → 8 (10 melhorada); Grande Final 8 → 10; Cortina de Fumaça 10 → 15 de escudo.

Atenção: durante os ajustes um comentário mal colocado desligou o Vulnerável sobre o jogador; as medições daquele intervalo (Hacker 40%) foram descartadas. Corrigido.

Resultado (60 corridas cada, depois da correção): Brigão 12%, Pirotécnico 13%, Hacker 18%, Influenciadora 8%, Dublê 3%. A variação entre rodadas de 60 é de uns ±5 pontos.

`tests/bot.js` aceita `MASMORRA=caminho.html` para medir outra versão do jogo.
