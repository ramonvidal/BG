# Masmorra Ao Vivo — teste de balanceamento

Feito com um robô que simula cada jogada possível antes de escolher, escolhe cartas por uma tabela de qualidade,
remove cartas fracas, planeja o caminho no mapa e usa poções. Ele joga como uma pessoa experiente, não como um iniciante.

## Resultado final (taxa de vitória do robô)

| Cenário | Brigão | Pirotécnico | Dublê |
|---|---|---|---|
| Sem desbloqueios, Temporada 0 (40 corridas cada) | 53% | 58% | 45% |
| Todos os desbloqueios, Temporada 0 (30 cada)¹ | 77% | 63% | 70% |
| Todos os desbloqueios, Temporada 3 (25 cada) | 40% | 24% | 44% |
| Todos os desbloqueios, Temporada 5 (25 cada)¹ | 12% | 20% | 12% |

¹ Medido antes dos três ajustes finos finais (vida do Pirotécnico e exigências da Seguradora e da Churrascaria).

Vida perdida média por luta (sem desbloqueios): comum 3 / 10 / 18 (andares 1/2/3), elite ~20, chefes 27 / 26 / 42.

## O que foi encontrado e corrigido

1. **Curva de dificuldade torta**: andares 1 e 2 fáceis demais (chefes vencidos 93–100%) e O Apresentador concentrava quase todas as mortes.
   Corrigido: inimigos comuns do 1º andar um pouco mais fortes, chefes 1 e 2 com mais vida, O Apresentador com um pouco menos.
2. **Dublê forte demais** (70% contra 50%): vida 85 → 78.
3. **Pirotécnico um pouco atrás**: vida 72 → 75.
4. **Patrocinadores**: Zap! e Academia Brutal quase nunca eram cumpridos (rompiam em 88–96%), Churrascaria era fácil demais.
   Exigências recalibradas e regra mais justa: o contrato só rompe com **2 falhas seguidas** (cumprir zera as falhas).
5. **Fama rápida demais**: ~180 por corrida liberava tudo em 3 corridas. Custos do Estúdio subiram ~50% (60/90/140/180/220).

## Observações que ficaram

- O chefe final continua sendo o maior desafio (é proposital), mas não é mais o único.
- A Churrascaria Inferno ficou fácil para o Pirotécnico (quase nunca rompe); aceitável por ser o patrocinador "da classe".
- O 1º andar é tranquilo de propósito: serve para aprender.
- Uma pessoa jogando pela primeira vez deve vencer bem menos que o robô; a Fama e os desbloqueios compensam com o tempo.
