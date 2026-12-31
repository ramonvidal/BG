# Jogos digitais

Protótipos para celular, cada um num único arquivo HTML, sem dependências:

- `masmorra.html`: **Masmorra Ao Vivo**, roguelike de construção de baralho (solo). Arte 8 bits desenhada em código; como editar os desenhos: `DUELO.md`
- `duelo.html`: **Masmorra: Duelo**, jogo de cartas com as regras de Magic: The Gathering, para aprender jogando (contra a IA). Detalhes em `DUELO.md`
- `foradoar.html`: **Masmorra: Fora do Ar**, RPG de texto no estilo dos MUDs dos anos 2000, com comandos digitados ou tocados, combate por turnos ou em tempo real e morte permanente. Como expandir: `FORADOAR.md`
- `evacuacao.html`: **Protocolo: Evacuação**, cooperativo (1–4 pessoas)
- `perimetro.html`: **Perímetro**, peças hexagonais (solo, 2–4 pessoas ou contra a IA)
- `pijama.html`: **Fuga de Pijama**, plataforma estilo Mega Drive no mundo da Masmorra (celular na horizontal). Plano em `PLATAFORMA.md`
- `flip7.html`: **Flip 7 Score +**, marcador de pontos para o jogo de cartas Flip 7 (português e inglês). O placar fica salvo no aparelho

`index.html` é a página inicial com todos.

## Publicar e instalar no Android

1. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, escolha o branch com estes arquivos e a pasta `/ (root)`, e salve.
2. Em alguns minutos o site fica em `https://<usuário>.github.io/BG/`.
3. No Android, abra um jogo no Chrome, toque em **⋮ → Instalar app**. Cada jogo vira um app com ícone próprio, abre em tela cheia e funciona sem internet depois da primeira visita.

Ao publicar uma versão nova dos jogos, aumente `VERSION` em `sw.js` para os aparelhos baixarem a atualização.
