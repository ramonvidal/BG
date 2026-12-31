// Testes do RPG de texto Fora do Ar.
// Uso: node tests/foradoar.js [vidas por origem]
// 1) percorre a história inteira e aciona todo objeto, assunto e item, procurando erros;
// 2) um robô joga vidas completas com cautela e mede até onde cada origem chega.
const { chromium } = require('playwright');
const path = require('path');
const VIDAS = +(process.argv[2] || 20);
const URL = 'file://' + path.resolve(__dirname, '..', 'foradoar.html');

function naPagina() {
  window.__log = [];
  const pp = poe; window.__mudo = false;
  poe = (h, cl, tag) => { __log.push(String(h).replace(/<[^>]+>/g, '')); if (__log.length > 400) __log.shift(); return __mudo ? { querySelector: () => ({ select() {} }), style: {}, isConnected: false } : pp(h, cl, tag) };
  const falha = m => { throw new Error(m + '\n' + __log.slice(-6).join('\n')) };
  const viu = t => __log.slice(-40).some(x => x.includes(t));

  // ---------- 1. história completa ----------
  window.__historia = fim => {
    META = { mortos: [], tumba: null, modo: 'turno', vel: 'normal', som: 0 };
    criar('Teste', 'obra'); povoa('barranco'); missao('main', 1);
    const deus = () => { S.hp = S.mhp = 9999; S.sk.con[0] = 95; S.sk.arr[0] = 95; S.gold = Math.max(S.gold, 3000); S.vig = 60; S.sin = 40; S.fx.ven = 0 };
    const x = t => { deus(); executa(t) };
    const limpa = () => { let n = 0; while (S && inimigos().some(m => MOBS[m.id].ag) && n++ < 900) { x(n % 3 ? 'golpe' : 'atacar'); } if (n > 890) falha('luta sem fim em ' + S.room) };
    const vaiA = r => { let n = 0; while (S.room != r && n++ < 90) { limpa(); const p = caminho(r); if (!p) falha('sem caminho para ' + r + ' de ' + S.room); x(DIRN[p[0]]) } limpa(); if (S.room != r) falha('não chegou a ' + r) };
    const passo = (d, r) => { limpa(); x(d); limpa(); if (S.room != r) falha(`"${d}" levou a ${S.room}, esperado ${r}`) };
    const tudo = () => { // aciona tudo que há na sala, menos o que decide a história
      limpa(); const R = sala();
      for (const k in R.f || {}) { x('examinar ' + R.f[k].n); if (__log[__log.length - 1].includes('não vê')) falha('não achou ' + R.f[k].n) }
      for (const k of npcsAqui()) { x('falar com ' + NPCS[k].n); for (const t in NPCS[k].topicos) if (!['verdade', 'mentira', 'perdao', 'fuga'].includes(t) && !(k == 'dalva' && t == 'padre') && (!NPCS[k].topicos[t].se || NPCS[k].topicos[t].se())) x('perguntar ' + NPCS[k].n + ' sobre ' + NPCS[k].topicos[t].n) }
      if (rs().it.length) x('pegar tudo'); if (R.coleta) x('colher'); x('procurar'); x('ouvir'); x('olhar'); x('ajuda'); x('mapa');
    };
    x('procurar'); x('procurar corpos'); if (!tem('lanterna')) falha('sem lanterna'); tudo(); x('ler bilhete');
    passo('leste', 'tunel'); tudo(); passo('leste', 'boca'); tudo(); passo('l', 'estrada'); tudo(); passo('n', 'portao'); tudo(); if (!tem('sineta')) falha('sem sineta');
    passo('n', 'praca'); tudo(); if (!tem('gravador')) falha('sem gravador'); x('ouvir fita 1'); if (!FL('of1')) falha('fita 1');
    passo('leste', 'taverna'); tudo(); x('loja'); x('comprar corda'); x('comprar 6 gazua'); x('comprar 2 pão'); x('alugar quarto'); passo('cima', 'quarto'); tudo(); x('dormir'); x('abrir janela'); passo('subir', 'telhado'); x('esperar noite'); tudo(); x('falar com gato'); if (S.q.gato != 1) falha('gato');
    vaiA('praca'); passo('oeste', 'ferraria'); tudo(); x('loja'); x('comprar picareta'); vaiA('praca'); passo('norte', 'alta'); tudo(); passo('oeste', 'casa'); tudo(); if (S.q.main < 2) falha('odete'); passo('l', 'alta'); passo('l', 'botica'); tudo(); if (S.q.lirios != 1) falha('lirios'); x('comprar lírio'); x('comprar sal'); x('misturar lírio com sal');
    passo('o', 'alta'); passo('n', 'capela'); tudo(); x('esperar noite'); for (let i = 0; i < 30 && !FL('ab_sacristia'); i++) { S.inv.gazua = 5; x('arrombar porta') } passo('l', 'sacristia'); tudo(); x('abrir escrivaninha'); x('pegar ponto'); x('ler diário'); if (S.q.padre != 1 && !tem('diario')) falha('diário'); passo('o', 'capela'); x('perguntar padre sobre diário'); x('perguntar padre sobre perdão'); if (!S.sp.includes('remendo')) falha('perdão');
    passo('o', 'cemiterio'); tudo(); x('empurrar lápide nova'); passo('baixo', 'cripta'); tudo(); x('empurrar túmulo'); if (!tem('chaveop') || !S.bo.includes('silencio')) falha('cripta');
    vaiA('praca'); x('usar corda no poço'); passo('descer', 'poco'); tudo(); passo('oeste', 'duto'); tudo(); passo('oeste', 'alojamento'); tudo(); x('usar picareta na parede'); passo('norte', 'camarim'); tudo(); x('procurar vestidos'); if (!tem('sache') || !tem('figurino')) falha('camarim'); passo('sul', 'alojamento'); passo('oeste', 'fundo'); tudo(); x('pegar capacetes'); passo('oeste', 'veio'); tudo(); if (!tem('fusivel') || !tem('germano')) falha('capataz'); vaiA('alojamento'); vaiA('praca'); vaiA('ferraria'); x('falar com iolanda'); x('perguntar iolanda sobre prego'); x('perguntar iolanda sobre ' + (fim == 'ar' ? 'mentira' : 'verdade')); if (S.q.martelo != 9) falha('martelo'); S.inv.pepita = 9; x('equipar picareta'); x('forjar picareta'); if (!Object.keys(S.inv).includes('picareta#1')) falha('forja');
    vaiA('estrada'); passo('sul', 'encruza'); tudo(); passo('oeste', 'patio'); tudo(); x('procurar escritório'); passo('oeste', 'galeria'); tudo(); passo('norte', 'deposito'); tudo(); for (let i = 0; i < 30 && !FL('bau_dep'); i++) { S.inv.gazua = 5; x('arrombar baú') } passo('sul', 'galeria'); passo('oeste', 'elevador'); tudo(); x('puxar alavanca'); passo('baixo', 'fundo'); vaiA('encruza');
    passo('leste', 'orla'); tudo(); passo('leste', 'trilha'); tudo(); passo('norte', 'clareira'); tudo(); x('esperar noite'); limpa(); x('sintonizar 5'); x('sintonizar 13'); if (!S.bo.includes('noar')) falha('noar'); passo('sul', 'trilha'); passo('leste', 'funda'); tudo(); x('procurar teias'); passo('norte', 'ninho'); tudo(); x('quebrar ovos'); if (!tem('valvula') || !tem('tripe')) falha('ninho'); passo('sul', 'funda'); passo('leste', 'cabana'); tudo(); if (!tem('fita5') || !tem('fones') || !S.sp.includes('faisca')) falha('tomé');
    vaiA('trilha'); passo('sul', 'charco'); tudo(); S.inv.lirio = 5; vaiA('botica'); x('falar com celeste'); x('dar lírio para celeste'); if (!tem('remo')) falha('remo'); vaiA('charco'); passo('leste', 'margem'); tudo(); passo('leste', 'ilha'); tudo(); x('quebrar espelho'); passo('leste', 'atras'); S.lv = 6; x('abrir armário'); if (tem('fitarep')) falha('armário abriu cedo'); S.lv = 7; x('abrir armário'); if (!tem('fitarep')) falha('fita de reprise'); tudo();
    vaiA('encruza'); passo('sul', 'arco'); tudo(); passo('sul', 'saguao'); tudo(); passo('leste', 'figurinos'); tudo(); x('procurar araras'); for (let i = 0; i < 40 && !FL('cofre'); i++) { S.inv.gazua = 5; x('arrombar cofre') } passo('oeste', 'saguao'); passo('oeste', 'cenarios'); tudo(); x('usar sineta na lina'); if (!FL('lina')) falha('lina'); x('rasgar céu'); passo('oeste', 'copia'); tudo(); if (!tem('pantufa') || !tem('fita6')) falha('cópia'); vaiA('saguao'); passo('sul', 'auditorio'); tudo(); passo('sul', 'palco'); tudo(); if (!S.bo.includes('corta')) falha('corta'); x('usar fusível'); x('usar válvula nos encaixes'); x('usar chave do operador'); if (pecas() != 3 || S.q.main != 4) falha('peças ' + pecas());
    vaiA('taverna'); x('falar com bento'); if (S.q.lina != 9) falha('lina fim'); vaiA('telhado'); if (!noite()) x('esperar noite'); S.lv = 5; S.xp = 0; x('dar sachê para gato'); S.lv = 7; x('falar com gato'); if (tem('bigode')) falha('bigode cedo'); S.lv = 8; x('falar com gato'); if (!tem('bigode')) falha('bigode');
    vaiA('palco'); passo('sul', 'forca'); tudo(); passo('cima', 'arquivo'); tudo(); x('procurar caixas'); passo('cima', 'central'); tudo(); x('ler roteiro'); passo('cima', 'cupula'); tudo(); if (S.q.main != 5) falha('lux'); for (let i = 1; i < 8; i++) x('ouvir fita ' + i); if (S.q.fitas != 9) falha('fitas');
    x({ off: 'desligar', ar: 'transmitir', fitas: 'revelar' }[fim]); if (S.fl.fim != fim) falha('fim'); passo('sul', 'saida'); tudo(); vaiA('casa'); tudo(); vaiA('capela'); tudo(); vaiA('auditorio'); x('olhar');
    for (const c of ['inventário', 'ficha', 'perícias', 'vantagens', 'vantagem casca', 'feitiços', 'missões', 'ajuda tudo', 'modo', 'velocidade', 'memorial', 'exportar', 'esperar', 'xyzzy', 'dar', 'usar', 'pegar', 'abrir', 'ir', 'ler', 'misturar', 'vender', 'comprar', 'equipar', 'largar pão', 'jogar <b>x</b>']) x(c);
    for (const i in ITENS) { S.inv[i] = 1; const n = ITENS[i].n; x('examinar ' + n); if (viu('não vê nada assim')) falha('item sem nome útil: ' + n); if (!['pvida', 'pvida2'].includes(i)) x('usar ' + n) }
    const nv = Object.keys(SALAS).filter(k => !S.vis[k]); if (nv.length) falha('salas não visitadas: ' + nv);
    // morte: os três itens salvam, na ordem, e a quarta morte apaga o personagem
    S.inv.coelho = S.inv.fitarep = S.inv.bigode = 1; for (const i of ['coelho', 'fitarep', 'bigode']) { S.hp = 1; fere(50, 'teste'); if (!S || tem(i)) falha('reversão ' + i) } S.hp = 1; const sl = S.room; fere(50, 'teste'); if (S || busca(LOJA)) falha('morte não apagou'); if (META.tumba.sala != sl) falha('tumba');
    criar('Outra', 'radio'); S.room = sl; S.vis[sl] = 1; rs().mobs = []; executa('olhar'); executa('procurar corpo'); if (S.tumba) falha('corpo');
    // toda saída aponta para uma sala que existe
    for (const r in SALAS) for (const d in SALAS[r].x) { const e = SALAS[r].x[d], t = e.to || e; if (!SALAS[t]) falha('saída quebrada ' + r + ' ' + d) }
    return 'ok';
  };

  // ---------- 2. robô ----------
  window.__vida = (ori, atento = 1, teto = 6000) => {
    META = { mortos: [], tumba: null, modo: 'turno', vel: 'normal', som: 0 }; __mudo = true;
    let ult = null, chefes = {}, nivelEm = {}; const tm = telaMorte; telaMorte = r => { ult = r }; const u = ui; ui = () => { };
    criar('Robo', ori); povoa('barranco'); let n = 0; const x = t => { if (S) { n++; executa(t) } };
    const cura = () => ['pvida2', 'pvida', 'ensopado', 'pao'].find(i => S.inv[i]);
    const gasta = () => { while (S && S.stat) x('crescer vida'); while (S && S.pts) { const p = ['grosso', 'casca', 'osso', 'fio', 'olhof', 'folego2', 'primeiro', 'tonto', 'dupla', 'escudov', 'contra', 'temp', 'sobre', 'imp', 'pulmao', 'antena', 'mao'].find(p => !perk(p) && (!VANTAGENS[p][1] || sk(VANTAGENS[p][1]) >= VANTAGENS[p][2])); if (!p) break; x('vantagem ' + VANTAGENS[p][0]) } };
    const luta = () => { let k = 0; while (S && C && k++ < 300) { const m = inimigos()[0], f = S.hp / mhp(); if (inimigos().some(y => y.ch) && Math.random() < atento) x('defender'); else if (f < .4 && cura()) x(ITENS[cura()].v + ' ' + ITENS[cura()].n); else if (f < .4 && S.sp.includes('remendo') && S.sin >= 15) x('conjurar remendo'); else if (f < .3 && !MOBS[m.id].fin) x('fugir'); else if (S.bo.length && !S.cdb && MOBS[m.id].boss) x('bradar ' + (S.bo.includes('noar') ? 'no ar' : S.bo[0])); else if (S.sp.includes('faisca') && S.sin >= 24) x('conjurar faísca'); else if (S.vig >= 20) x('golpe'); else x('atacar') } gasta() };
    const vaiA = r => { let k = 0; while (S && S.room != r && k++ < 60) { luta(); if (!S) return; const p = caminho(r); if (!p) { return false } x(DIRN[p[0]]); luta() } return S && S.room == r };
    const passo = d => { luta(); x(d); luta() };
    const melhor = () => { for (const t of ['arma', 'corpo', 'cabeca', 'escudo', 'amuleto']) { const v = i => { const o = IT(i); return t == 'arma' ? (o.dmg[0] + o.dmg[1]) * (1 + .15 * qi(i)) * (1 + (sk(o.sk) - 10) / 80) : t == 'amuleto' ? o.p : o.arm * (1 + .2 * qi(i)) }; const l = Object.keys(S.inv).filter(i => IT(i).t == t).sort((a, b) => v(b) - v(a)); if (l[0] && S.eq[t] != l[0] && (!S.eq[t] || v(l[0]) > v(S.eq[t]) + .01)) { S.eq[t] = l[0]; recalc() } } };
    const base_ = () => { if (!S) return; vaiA('taverna'); if (!S) return; x('vender tralha'); for (const i of Object.keys(S.inv)) if (['arma', 'corpo', 'cabeca', 'escudo'].includes(IT(i).t) && S.eq[IT(i).t] != i && !IT(i).uni) x('vender ' + nomeIt(i)); while (S.gold >= 60 && (S.inv.pvida || 0) < 0) { } vaiA('ferraria'); if (!S) return;
      for (const [i, t] of [['couro', 'corpo'], ['capacete', 'cabeca'], ['broquel', 'escudo'], ['malha', 'corpo']]) { const e = S.eq[t]; if ((!e || IT(e).arm < ITENS[i].arm) && S.gold > ITENS[i].p * 1.2 + 40) x('comprar ' + ITENS[i].n) } const sk1 = arma().o.sk, w = { lam: ['espada', 'facao', 'faca'], con: ['marreta', 'picareta'], pon: ['besta', 'arco'] }[sk1].find(i => S.gold > ITENS[i].p * 1.2 + 40); if (w && ITENS[w].dmg[1] > arma().o.dmg[1]) x('comprar ' + ITENS[w].n); melhor();
      if (S.eq.arma) x('forjar ' + nomeIt(S.eq.arma)); if (S.eq.corpo) x('forjar ' + nomeIt(S.eq.corpo)); vaiA('botica'); if (!S) return; while (S.gold >= 40 && (S.inv.pvida || 0) < (S.lv > 5 ? 8 : 4)) x('comprar tônico de vida'); while (S.lv > 6 && S.gold >= 90 && (S.inv.pvida2 || 0) < 4) x('comprar tônico forte'); for (let k = 0; k < 4; k++) x('descansar'); vaiA('portao'); if (!S) return; x('perguntar dalva sobre trabalho') };
    const caca = (salas, nv) => { let k = 0; while (S && S.lv < nv && k++ < 40 && n < teto) { base_(); for (const r of salas) { if (!S || S.lv >= nv) break; if (S.hp < mhp() * .6) break; vaiA(r); if (S && sala().coleta) x('colher') } if (S) S.t += 40 } };
    const chefe = (r, id) => { let k = 0; while (S && !S.kills[id] && k++ < 8) { base_(); if (!S) return; vaiA(r); if (S && !S.kills[id]) S.lv }; if (S) { chefes[id] = S.lv; melhor(); x('pegar tudo') } };
    x('procurar'); x('procurar corpos'); passo('leste'); passo('leste'); passo('leste'); passo('norte'); passo('norte'); passo('leste'); passo('oeste'); passo('oeste'); passo('leste'); passo('norte'); passo('leste'); passo('oeste'); passo('oeste'); x('falar com odete'); passo('leste'); passo('sul');
    if (S) { base_(); vaiA('estrada'); passo('sul'); passo('leste'); passo('oeste'); passo('oeste'); caca(['encruza', 'orla', 'patio', 'tunel'], 3) } if (S) { vaiA('orla'); passo('leste'); passo('leste'); caca(['trilha', 'orla', 'funda', 'encruza', 'patio'], 5) }
    if (S) { base_(); vaiA('patio'); passo('oeste'); passo('oeste'); x('puxar alavanca'); passo('baixo'); vaiA('elevador'); caca(['galeria', 'elevador', 'fundo'], 6) } if (S) { S.vis.veio = 1; chefe('veio', 'capataz') }
    if (S) { S.vis.ninho = 1; chefe('ninho', 'mae'); if (S) { vaiA('funda'); passo('leste'); x('aprender com ele') } } if (S) { S.vis.arco = S.vis.saguao = S.vis.figurinos = S.vis.cenarios = 1; caca(['arco', 'saguao', 'cenarios', 'figurinos'], 8) } if (S) { S.vis.auditorio = S.vis.palco = 1; chefe('auditorio', 'claque'); if (S) { vaiA('palco'); x('examinar letras') } }
    if (S) { S.fl.pf = S.fl.pv = S.fl.pc = 1; S.vis.forca = S.vis.arquivo = S.vis.central = S.vis.cupula = 1; caca(['forca', 'arquivo'], 9); chefe('central', 'eco'); chefe('cupula', 'lux') }
    telaMorte = tm; ui = u; __mudo = false; const r = S ? { fim: S.kills.lux ? 'venceu' : 'parou em ' + S.room, nv: S.lv } : { fim: 'morreu', por: ult.quem, onde: ult.sala, nv: ult.nv }; r.chefes = chefes; r.n = n; S = null; C = null; return r;
  };
}

const abre = async erros => { const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => erros.push(e.message)); await p.goto(URL); await p.evaluate(naPagina); return { b, p } };
const resumo = (o, at, r) => {
  if (typeof r[0] == 'string') return o + ' ' + r[0];
  const c = {}; r.forEach(x => { const k = x.fim == 'morreu' ? 'morreu: ' + x.por + ' (' + x.onde + ', nv ' + x.nv + ')' : x.fim; c[k] = (c[k] || 0) + 1 });
  const v = r.filter(x => x.fim == 'venceu');
  return o + (at < 1 ? ' (distraído)' : '') + ': venceu ' + v.length + '/' + r.length + ', comandos ' + Math.round(r.reduce((a, x) => a + x.n, 0) / r.length) + ', nível em cada chefe ' + JSON.stringify(v[0] && v[0].chefes) + '\n' + Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, n]) => '  ' + n + 'x ' + k).join('\n');
};

(async () => {
  const erros = [], fila = [];
  for (const f of ['off', 'ar', 'fitas']) fila.push(async p => 'história, final ' + f + ': ' + await p.evaluate(f => { try { return __historia(f) } catch (e) { return 'FALHOU ' + e.stack.slice(0, 1500) } }, f));
  if (VIDAS) for (const at of [1, .5]) for (const o of ['acougue', 'obra', 'chaveiro', 'radio', 'farmacia'])
    fila.push(async p => resumo(o, at, await p.evaluate(([o, n, at]) => { const l = []; for (let i = 0; i < n; i++) try { l.push(__vida(o, at)) } catch (e) { return ['ERRO ' + e.stack] } return l }, [o, VIDAS, at])));
  // um navegador por núcleo, deixando um livre
  const n = Math.max(1, Math.min(fila.length, require('os').cpus().length - 1));
  await Promise.all(Array.from({ length: n }, async () => { const { b, p } = await abre(erros); while (fila.length) console.log(await fila.shift()(p)); await b.close() }));
  if (erros.length) { console.log('ERROS NA PÁGINA', erros); process.exitCode = 1 }
})();
