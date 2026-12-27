// Robô de balanceamento da Masmorra Ao Vivo.
// Joga corridas inteiras dentro do navegador (Playwright), escolhendo cada jogada por simulação:
// para cada carta/habilidade possível, copia o estado, aplica a jogada e mede o resultado.
// Uso: node tests/bot.js [corridas por classe] [classes, ex.: LPIHD] [perfil: base|pack|full]
const { chromium } = require('playwright');
const path = require('path');
const RUNS = +(process.argv[2] || 20), CLS = (process.argv[3] || 'LPDIH').split(''), PROF = process.argv[4] || 'pack';
const PAR = 4; // páginas em paralelo
const URL = 'file://' + (process.env.MASMORRA ? path.resolve(process.env.MASMORRA) : path.resolve(__dirname, '..', 'masmorra.html'));

const META = {
  base: { unlocks: ['inf', 'hack', 'dub'], upg: {} },
  pack: { unlocks: ['inf', 'hack', 'dub', 'pack1', 'pack2'], upg: {} },
  full: { unlocks: ['inf', 'hack', 'dub', 'pack1', 'pack2', 'fanstart', 'pot', 'lend'], upg: { vida: 3, cache: 2, ensaio: 1, agenda: 1 } },
}[PROF];

// ---------- código que roda dentro da página ----------
function inPage() {
  window.__bot = async function (cls, maxSteps = 40000) {
    SPEED = 0;
    const noop = () => {};
    window.sys = noop; window.toast = noop; window.showTitleCard = d => { if (d) d(); };
    window.floatNum = noop; window.flashPlayer = noop; window.fanPing = noop; window.save = noop;
    let result = null;
    window.endRun = win => { result = { win, floor: R.floor, step: R.step, deathBy: B && !win ? B.enemies.map(e => e.id).join('+') : null, deck: R.deck.length, fans: R.fans.map(f => f.id), cards: R.deck.map(c => c.id + (c.up ? '+' : '')) }; if (B) B.over = true; };
    const stats = { fights: [] };
    newRun(cls, pick(Object.keys(SPONSORS)), null, 0, 0);
    const tick = () => new Promise(r => setTimeout(r, 0));

    // ---- avaliação do estado de combate ----
    const keep = new Set(['d', 'intent', 'moves', 'opener']);
    const cl = o => { if (o === null || typeof o !== 'object') return o; if (Array.isArray(o)) return o.map(cl); const r = {}; for (const k in o) r[k] = keep.has(k) ? o[k] : cl(o[k]); return r; };
    const incoming = () => { let t = 0; for (const e of foes()) { if (e.stun > 0) continue; const m = e.intent; if (!m || !m.v) continue; let n = Math.round(m.v * dmgScale(e)) + e.st.str; if (e.st.weak > 0) n = Math.floor(n * 0.75); if (R.cls === 'P' && (B.pw.inferno ? e.st.burn : e.st.burn - 1) >= 12) n = Math.floor(n * 0.8); if (B.st.vuln > 0) n = Math.floor(n * 1.5); t += Math.max(0, n) * (m.x || 1); } return t; };
    const value = () => {
      if (R.hp <= 0) return -1e6;
      const f = foes(); if (!f.length) return 1e5 + R.hp * 10;
      let v = 0;
      for (const e of B.enemies) {
        if (e.hp <= 0) { v += 30; continue; }
        v -= e.hp + e.block * 0.4;
        v += Math.min(e.st.burn * (e.st.burn + 1) / 2 * 0.6, e.hp);
        v += Math.min((e.st.virus || 0) * 3, e.hp);
        v += e.st.weak * 1.5 + e.st.vuln * 2 - e.st.str * 3 + (e.stun > 0 ? 8 : 0);
      }
      const inc = incoming();
      v += R.hp * 1.6 + Math.min(B.block, inc) * 1.5 + Math.max(0, B.block - inc) * 0.05;
      v += B.st.str * 5 - B.st.weak * 3 - B.st.vuln * 3;
      v += (B.aud || 0) * 0.6 + Object.values(B.charge).reduce((a, b) => a + b, 0) * 0.8;
      for (const k in B.pw) v += (B.pw[k] || 0) * 9;
      v += B.hand.length * 0.3 + B.energy * 0.2;
      return v;
    };
    const SIM = { afterAction: noop, checkDeath: () => R.hp <= 0, flushSponsor: noop, winCombat: noop, ach: noop, renderCombat: noop, renderHeader: noop, endRun: noop };
    const simulate = fn => {
      const R0 = R, B0 = B, u0 = uid, saved = {}; for (const k in SIM) { saved[k] = window[k]; window[k] = SIM[k]; }
      R = cl(R0); B = cl(B0); let v = -1e9;
      try { if (fn() !== false) v = value(); } catch (e) { v = -1e9; }
      R = R0; B = B0; uid = u0; for (const k in saved) window[k] = saved[k];
      return v;
    };
    const bestAction = () => {
      const base = value(); let best = null, bv = base + 0.5;
      const tg = () => foes();
      B.hand.forEach(c => {
        if (!canPlay(c) || c.id === 'spam' && false) return;
        const ts = needsTarget(c) ? tg() : [null];
        for (const t of ts) { const ti = t ? B.enemies.indexOf(t) : -1; const v = simulate(() => playCard(c.uid, ti >= 0 ? B.enemies[ti] : null)); if (v > bv) { bv = v; best = { k: 'c', uid: c.uid, ti }; } }
      });
      (ABIL[R.cls] || []).forEach((a, i) => {
        if (!abReady(a)) return; const ts = a.tgt === 'one' ? tg() : [null];
        for (const t of ts) { const ti = t ? B.enemies.indexOf(t) : -1; const v = simulate(() => useAbility(i, ti >= 0 ? B.enemies[ti] : null)); if (v > bv) { bv = v; best = { k: 'a', i, ti }; } }
      });
      if (R.hp < R.maxHp * 0.35 && R.potions.includes('cura') && incoming() > B.block) best = { k: 'p' };
      return best;
    };

    // ---- decisões fora do combate ----
    const RAR = { s: 0, c: 1, u: 2, r: 3, l: 4 };
    const cardScore = id => { const d = CARDS[id]; if (!d || id === 'spam') return -9; let s = RAR[d.rar] || 0; if (d.cls === R.cls) s += 1.2; if (d.type === 'pow') s += 0.8; return s + Math.random() * 0.8; };
    const hp = () => R.hp / R.maxHp;
    const click = el => { el.click(); return true; };
    const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
    const ovOpen = () => !$('ov').classList.contains('hide');
    let fightStart = null;

    for (let s = 0; s < maxSteps && !result; s++) {
      await tick();
      if (ovOpen()) {
        const h = ($('ovc').querySelector('h2') || {}).textContent || '';
        const gifts = qa('#ovc [data-g]');
        if (gifts.length) { const want = hp() < 0.5 ? 'Cure' : 'Força'; click(gifts.find(b => b.textContent.includes(want)) || gifts[0]); continue; }
        const kp = qa('#ovc [data-kp]'); if (kp.length) { click(kp[Math.floor(Math.random() * kp.length)]); continue; }
        const rp = qa('#ovc [data-rp]'); if (rp.length) { click(rp[Math.floor(Math.random() * rp.length)]); continue; }
        const ks = qa('#ovc [data-k]');
        if (ks.length) {
          const list = ks.map(b => b), ids = ks.map(b => { const u = b.querySelector('[data-uid]'); return u ? u.dataset.uid : null; });
          const cards = ids.map(u => R.deck.find(c => String(c.uid) === u) || null);
          let pickI = 0;
          if (/Remover/.test(h)) { const sc = cards.map(c => c ? (c.id === 'spam' ? -10 : c.id === 'golpe' ? -5 : c.id === 'defender' ? -4 : cardScore(c.id)) : 9); pickI = sc.indexOf(Math.min(...sc)); }
          else { const sc = cards.map(c => c ? cardScore(c.id) + (c.id === 'golpe' || c.id === 'defender' ? -3 : 0) : -9); pickI = sc.indexOf(Math.max(...sc)); }
          click(list[pickI]); continue;
        }
        if (q('#ovc button')) { click(q('#ovc .pri') || q('#ovc button')); continue; }
        closeOv(); continue;
      }
      if (B && !B.over) {
        if (B.busy) continue;
        if (!fightStart) fightStart = { kind: B.kind, fl: R.floor, hp: R.hp, enc: B.enemies.map(e => e.id).join('+') };
        const a = bestAction();
        if (a) {
          if (a.k === 'c') playCard(a.uid, a.ti >= 0 ? B.enemies[a.ti] : null);
          else if (a.k === 'a') useAbility(a.i, a.ti >= 0 ? B.enemies[a.ti] : null);
          else { const i = R.potions.indexOf('cura'); R.potions[i] = null; heal(Math.ceil(R.maxHp * 0.25)); }
          continue;
        }
        endTurn(); continue; // sem await: o fim do turno pode abrir escolhas (ex.: Contrarregra), que o laço responde
      }
      if (fightStart && (!B || B.over)) { stats.fights.push({ ...fightStart, lost: fightStart.hp - R.hp }); fightStart = null; }
      if ($('mapsvg')) {
        const av = available(); const tOf = l => R.step === ROWS ? 'boss' : R.map[R.step][l].t;
        const val = t => ({ combat: 3, elite: hp() > 0.75 ? 4 : hp() > 0.6 ? 1 : -5, rest: hp() < 0.5 ? 8 : hp() < 0.75 ? 3 : 1, shop: R.gold >= 150 ? 6 : R.gold >= 80 ? 2.5 : 0.5, chest: 4, event: 2.5, boss: 9 }[t] || 0);
        const look = l => R.step >= ROWS - 1 ? 0 : Math.max(...R.map[R.step][l].next.map(n => val(R.map[R.step + 1][n].t))) * 0.5;
        let best = av[0], bv = -1e9; for (const l of av) { const v = val(tOf(l)) + look(l) + Math.random() * 0.3; if (v > bv) { bv = v; best = l; } }
        enterNode(best); continue;
      }
      const picks = qa('[data-pick]');
      if (picks.length) { const sc = picks.map(b => { const id = b.querySelector('[data-uid]'); return 0; });
        // cartas da recompensa: recalcula pela ordem dos botões
        const names = picks.map(b => b.querySelector('.cn').textContent.replace('+', ''));
        const ids = names.map(n => Object.keys(CARDS).find(k => CARDS[k].n === n));
        const scs = ids.map(cardScore); const bi = scs.indexOf(Math.max(...scs));
        if (R.deck.length >= 26 && scs[bi] < 3) click($('bSkip')); else click(picks[bi]); continue; }
      const fps = qa('[data-fp]'); if (fps.length) { const sc = fps.map(b => { const k = b.dataset.fp; return { c: 1, u: 2, r: 3 }[FANS[k].rar] + Math.random(); }); click(fps[sc.indexOf(Math.max(...sc))]); continue; }
      const evo = qa('[data-evo]:not([disabled])');
      if (evo.length) { let opts = evo; if (hp() < 0.45) { const safe = evo.filter(b => !/perde|luta/i.test(b.textContent)); if (safe.length) opts = safe; } click(opts[Math.floor(Math.random() * opts.length)]); continue; }
      if ($('evGo')) { click($('evGo')); continue; }
      if ($('sOut')) {
        const S = R.shop;
        if (!S.removed && R.gold >= S.rmCost && R.deck.some(c => c.id === 'spam' || c.id === 'golpe')) { click($('sRem')); continue; }
        const cs = qa('[data-c]').map(b => ({ b, c: S.cards[+b.dataset.c] })).filter(x => R.gold >= x.c.price && RAR[CARDS[x.c.id].rar] >= 2);
        if (cs.length && R.deck.length < 26) { click(cs[0].b); continue; }
        const fs = qa('[data-sf]').map(b => ({ b, x: S.fans[+b.dataset.sf] })).filter(o => R.gold >= o.x.price && R.fans.length < fanSlots());
        if (fs.length) { click(fs[0].b); continue; }
        click($('sOut')); continue;
      }
      if ($('rRest')) { if (hp() < 0.7 || $('rUp').disabled) click($('rRest')); else click($('rUp')); continue; }
      if ($('cOpen')) { click($('cOpen')); continue; }
      if ($('cGo')) { click($('cGo')); continue; }
      if ($('fpSkip')) { click($('fpSkip')); continue; }
      if ($('bSkip')) { click($('bSkip')); continue; }
    }
    if (!result) result = { win: false, floor: R ? R.floor : -1, stuck: true, screen: $('screen').innerText.slice(0, 120) };
    result.fights = stats.fights;
    return result;
  };
}

module.exports = { inPage };
if (require.main === module) (async () => {
  const b = await chromium.launch();
  const out = {}; const errs = [];
  for (const cls of CLS) {
    out[cls] = [];
    let next = 0;
    const worker = async () => {
      const ctx = await b.newContext(); const p = await ctx.newPage();
      p.on('pageerror', e => errs.push(cls + ': ' + e.message));
      await p.addInitScript(m => { localStorage.setItem('masmorra_meta', JSON.stringify(m)); }, { fama: 0, spent: 0, history: [], runs: 0, wins: 0, seasonMax: 0, maxFloor: 0, ...META });
      while (next < RUNS) {
        next++;
        await p.goto(URL); await p.evaluate(inPage);
        try { out[cls].push(await p.evaluate(c => window.__bot(c), cls)); } catch (e) { errs.push(cls + ' run: ' + e.message.slice(0, 200)); }
      }
      await ctx.close();
    };
    await Promise.all(Array.from({ length: PAR }, worker));
    const rs = out[cls], w = rs.filter(r => r.win).length, avg = rs.reduce((a, r) => a + r.floor + 1, 0) / rs.length;
    const reach = Array.from({ length: 12 }, (_, f) => rs.filter(r => r.win || r.floor > f || (r.floor === f && r.step >= 4)).length);
    const deaths = {}; rs.filter(r => !r.win).forEach(r => { deaths[r.deathBy || (r.stuck ? 'TRAVOU' : '?')] = (deaths[r.deathBy || (r.stuck ? 'TRAVOU' : '?')] || 0) + 1; });
    const top = Object.entries(deaths).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `${k}:${v}`).join(' ');
    console.log(`${cls}: vitórias ${w}/${rs.length} (${Math.round(100 * w / rs.length)}%) · andar médio ${avg.toFixed(1)} · chegaram ao chefe de cada andar ${reach.join(' ')} · mortes: ${top}`);
  }
  require('fs').writeFileSync(path.join(__dirname, `bot_${PROF}.json`), JSON.stringify(out));
  console.log('erros', errs.slice(0, 10), errs.length);
  await b.close();
})();
