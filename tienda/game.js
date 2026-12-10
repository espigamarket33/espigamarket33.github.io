/* Tienda Loca · Espiga Market — juego original. Todo el arte se dibuja en código. */
(() => {
'use strict';
const W = 540; let H = 960;
const FONT = "'Fredoka','Trebuchet MS',system-ui,sans-serif";
const $ = (id) => document.getElementById(id);
const cv = $('cv'), ctx = cv.getContext('2d'), wrap = $('wrap');
const rand = (a, b) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/* ---------------- Telegram Mini App ---------------- */
function tgInit() {
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) { try { tg.ready(); tg.expand(); if (tg.disableVerticalSwipes) tg.disableVerticalSwipes(); } catch (e) {} }
}
if (window.Telegram && window.Telegram.WebApp) tgInit();
else if (/tgWebApp/.test(location.hash + location.search)) {
  const s = document.createElement('script'); s.src = 'https://telegram.org/js/telegram-web-app.js'; s.onload = tgInit; document.head.appendChild(s);
}

/* ---------------- Textos ES / EN ---------------- */
const TXT = {
  es: {
    play: 'Jugar', levels: 'Niveles', shop: 'Mejoras', back: 'Volver', goal: 'Meta:', in: 'en', start: '¡A vender!', menu: 'Menú',
    paused: 'Pausa', resume: 'Seguir', restart: 'Reiniciar nivel', levelDone: '¡Nivel superado!', earned: 'Ganancia', served: 'Clientes atendidos',
    bestCombo: 'Mejor combo', double: 'x2 MONEDAS', watchAd: 'Ver anuncio (opcional)', next: 'Siguiente nivel', retry: 'Reintentar',
    timeUp: '¡Se acabó el tiempo!', kept: 'Te quedas con', revive: '+15 segundos', shopTitle: 'Mejoras', continue: 'Continuar',
    adLoading: 'Cargando anuncio…', level: 'Nivel', lv: 'Nv', sfx: 'Sonido', music: 'Música', playSub: 'Nivel', allDone: '¡Completaste todos los niveles!',
    loseMsg: 'Te faltaron {n} monedas. ¡Atiende más rápido y no dejes que se enojen!', max: 'MÁX', noMoney: 'Te faltan monedas', bought: '¡Mejora comprada!',
    noAd: 'No hay anuncio disponible ahora', bossTitle: '¡EL BUEN FIN!', rush: '¡HORA PICO!', combo: 'Combo', tip: 'propina', thiefGone: '¡Fuera, tlacuache!',
    stolen: '¡Se robó mercancía!', stolenCoins: '¡Se robó monedas!', angry: '¡Se fue enojado!', restock: 'SURTIR', full: 'Charola llena',
    tut1: 'Toca el producto que pide el cliente', tut2: 'Ahora toca al cliente para entregarlo', tut3: 'Toca la caja para cobrar',
    tut4: '¡Así se hace! Junta la meta antes de que acabe el tiempo', tutTray: 'Toca un producto de la charola para regresarlo',
    lockedLv: 'Supera el nivel anterior', wallet: 'Monedas',
    p_soda: 'Soda', p_pan: 'Concha', p_papas: 'Papas', p_tortillas: 'Tortillas', p_dulces: 'Dulces', p_leche: 'Leche', p_pinata: 'Piñata',
    p_aguacate: 'Aguacate', p_elote: 'Elote', p_chile: 'Chiles', p_jugo: 'Jugo', p_huevos: 'Huevos',
    n_prod: '¡Nuevo producto!', n_how: 'Cómo jugar', n_how_d: 'Toca lo que pide el cliente, entrégaselo y cóbrale en la caja. ¡Rápido = más propina!', n_abuela: 'Doña Cuca', n_abuela_d: 'Muy paciente y deja buena propina, pero pide varias cosas.',
    n_nino: 'Pepito', n_nino_d: 'Pide poquito pero se desespera rápido.', n_vip: 'Don Billetes', n_vip_d: 'Paga el doble, ¡pero no le gusta esperar!',
    n_mariachi: 'El Mariachi', n_mariachi_d: 'Pedidos enormes y buena paga.', n_restock: 'Surtir estantes', n_restock_d: 'Los productos se acaban. Toca SURTIR para rellenar.',
    n_thief: '¡Tlacuache ratero!', n_thief_d: 'Tócalo antes de que se robe tu mercancía.', n_rush: 'Hora pico', n_rush_d: 'A media jornada llega mucha gente de golpe.',
    n_boss: '¡El Buen Fin!', n_boss_d: 'Nivel jefe: clientes sin parar y todo se vende más caro.',
    u_cajera: 'Cajera más rápida', u_cajera_d: 'Cobras en menos tiempo.', u_estante: 'Estantes grandes', u_estante_d: 'Más mercancía por estante y surtido rápido.',
    u_clientes: 'Más clientes', u_clientes_d: 'Un lugar más en el mostrador y llegan más seguido.', u_paciencia: 'Música ambiente', u_paciencia_d: 'Los clientes aguantan +10% más.',
    u_charola: 'Charola grande', u_charola_d: 'Cargas un producto más a la vez.', u_decor: 'Decoración', u_decor_d: 'Tu tienda luce más bonita: +8% de propinas.'
  },
  en: {
    play: 'Play', levels: 'Levels', shop: 'Upgrades', back: 'Back', goal: 'Goal:', in: 'in', start: "Let's sell!", menu: 'Menu',
    paused: 'Paused', resume: 'Resume', restart: 'Restart level', levelDone: 'Level complete!', earned: 'Earnings', served: 'Customers served',
    bestCombo: 'Best combo', double: 'x2 COINS', watchAd: 'Watch an ad (optional)', next: 'Next level', retry: 'Retry',
    timeUp: "Time's up!", kept: 'You keep', revive: '+15 seconds', shopTitle: 'Upgrades', continue: 'Continue',
    adLoading: 'Loading ad…', level: 'Level', lv: 'Lv', sfx: 'Sound', music: 'Music', playSub: 'Level', allDone: 'You beat every level!',
    loseMsg: 'You were {n} coins short. Serve faster and keep customers happy!', max: 'MAX', noMoney: 'Not enough coins', bought: 'Upgrade bought!',
    noAd: 'No ad available right now', bossTitle: 'MEGA SALE!', rush: 'RUSH HOUR!', combo: 'Combo', tip: 'tip', thiefGone: 'Shoo, possum!',
    stolen: 'It stole your stock!', stolenCoins: 'It stole coins!', angry: 'Left angry!', restock: 'RESTOCK', full: 'Tray is full',
    tut1: 'Tap the product the customer wants', tut2: 'Now tap the customer to hand it over', tut3: 'Tap the register to charge',
    tut4: 'Nice! Reach the goal before time runs out', tutTray: 'Tap an item in the tray to put it back',
    lockedLv: 'Beat the previous level', wallet: 'Coins',
    p_soda: 'Soda', p_pan: 'Sweet bread', p_papas: 'Chips', p_tortillas: 'Tortillas', p_dulces: 'Candy', p_leche: 'Milk', p_pinata: 'Piñata',
    p_aguacate: 'Avocado', p_elote: 'Corn', p_chile: 'Chilies', p_jugo: 'Juice', p_huevos: 'Eggs',
    n_prod: 'New product!', n_how: 'How to play', n_how_d: 'Tap what the customer wants, hand it over and charge at the register. Faster = bigger tips!', n_abuela: 'Granny Cuca', n_abuela_d: 'Very patient and tips well, but orders several things.',
    n_nino: 'Little Pepe', n_nino_d: 'Small orders, but he gets impatient fast.', n_vip: 'Mr. Moneybags', n_vip_d: 'Pays double, but hates waiting!',
    n_mariachi: 'The Mariachi', n_mariachi_d: 'Huge orders and great pay.', n_restock: 'Restock shelves', n_restock_d: 'Products run out. Tap RESTOCK to refill.',
    n_thief: 'Sneaky possum!', n_thief_d: 'Tap it before it steals your stock.', n_rush: 'Rush hour', n_rush_d: 'Midway through the day a crowd shows up.',
    n_boss: 'Mega Sale!', n_boss_d: 'Boss level: nonstop customers and higher prices.',
    u_cajera: 'Faster cashier', u_cajera_d: 'Charge customers in less time.', u_estante: 'Bigger shelves', u_estante_d: 'More stock per shelf and faster restocking.',
    u_clientes: 'More customers', u_clientes_d: 'One more counter spot and customers come more often.', u_paciencia: 'Store music', u_paciencia_d: 'Customers wait 10% longer.',
    u_charola: 'Bigger tray', u_charola_d: 'Carry one more item at a time.', u_decor: 'Decorations', u_decor_d: 'A prettier store: +8% tips.'
  }
};

/* ---------------- Guardado ---------------- */
const SAVE_KEY = 'tiendaLoca.v1';
const defaultSave = () => ({ wallet: 0, stars: {}, unlocked: 1, upg: { cajera: 0, estante: 0, clientes: 0, paciencia: 0, charola: 0, decor: 0 },
  lang: null, sfx: true, music: true, tutDone: false, served: 0 });
let save = defaultSave();
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s) save = Object.assign(defaultSave(), s, { upg: Object.assign(defaultSave().upg, s.upg || {}) }); } catch (e) {}
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }
if (!save.lang) save.lang = /^es\b/i.test(navigator.language || 'es') ? 'es' : ((navigator.languages || []).some(l => /^es\b/i.test(l)) ? 'es' : 'en');
const t = (k, vars) => { let s = (TXT[save.lang] && TXT[save.lang][k]) || TXT.es[k] || k; if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]); return s; };

/* ---------------- Audio (WebAudio sintetizado) ---------------- */
const Audio = (() => {
  let ac = null, master = null, sfxG = null, musG = null, noiseBuf = null;
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination);
    sfxG = ac.createGain(); sfxG.connect(master); musG = ac.createGain(); musG.connect(master);
    applyVol();
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function applyVol() { if (!ac) return; sfxG.gain.value = save.sfx ? 0.55 : 0; musG.gain.value = save.music ? 0.22 : 0; }
  function tone(f, dur, type = 'sine', vol = 0.3, slide = 0, when = 0, dest) {
    if (!ac) return; const t0 = ac.currentTime + when;
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest || sfxG); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function noise(dur, vol = 0.2, freq = 3000, when = 0, dest, q = 1) {
    if (!ac) return; const t0 = ac.currentTime + when;
    const s = ac.createBufferSource(); s.buffer = noiseBuf; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(dest || sfxG); s.start(t0); s.stop(t0 + dur + 0.02);
  }
  const sfx = {
    pick: () => { tone(520, .07, 'triangle', .25, 760); },
    put: () => { tone(400, .07, 'triangle', .2, 260); },
    serve: () => { tone(660, .09, 'sine', .25); tone(990, .12, 'sine', .2, 0, .06); },
    done: () => { tone(784, .08, 'triangle', .22); tone(1047, .14, 'triangle', .2, 0, .07); },
    coin: () => { tone(988, .06, 'square', .08); tone(1319, .18, 'square', .08, 0, .05); },
    kaching: () => { noise(.06, .25, 5000); tone(1568, .25, 'sine', .18, 0, .03); tone(2093, .35, 'sine', .14, 0, .07); },
    angry: () => { tone(220, .32, 'sawtooth', .12, 120); },
    restock: () => { [0, .07, .14].forEach((w, i) => tone(330 + i * 110, .07, 'triangle', .18, 0, w)); },
    thief: () => { tone(300, .15, 'square', .06, 200); tone(300, .15, 'square', .06, 200, .2); },
    scare: () => { noise(.25, .3, 1200, 0, null, .7); tone(700, .2, 'triangle', .2, 1400); },
    nope: () => { tone(200, .12, 'square', .08); tone(160, .16, 'square', .08, 0, .1); },
    tap: () => { tone(880, .04, 'sine', .15); },
    combo: (n) => { tone(523 * Math.pow(1.12246, Math.min(n, 10)), .12, 'triangle', .22); },
    star: (i) => { tone(880 * Math.pow(1.26, i), .25, 'triangle', .25); tone(1760 * Math.pow(1.26, i), .2, 'sine', .1, 0, .05); },
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, 'triangle', .25, 0, i * .11)); tone(1319, .5, 'sine', .15, 0, .45); },
    lose: () => { [523, 466, 415, 349].forEach((f, i) => tone(f, .3, 'triangle', .22, 0, i * .16)); },
    whistle: () => { tone(1800, .12, 'sine', .15, 2400); tone(2400, .25, 'sine', .15, 1700, .14); }
  };
  // Música: cumbia ligera (bajo + marimba + güiro)
  let musOn = false, nextT = 0, step = 0, tempo = 104, timer = null;
  const prog = [[48, 52, 55], [53, 57, 60], [55, 59, 62], [48, 52, 55]]; // C F G C
  const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const mel = [0, 2, 1, 2, 0, 1, 2, 1];
  function sched() {
    if (!ac) return;
    while (nextT < ac.currentTime + 0.15) {
      const spb = 60 / tempo / 2; const bar = Math.floor(step / 8) % 4, s = step % 8; const ch = prog[bar];
      if (s === 0 || s === 3 || s === 4 || s === 7) { const n = (s === 3 || s === 7) ? ch[2] - 12 : ch[0] - 12; tone(mf(n), .22, 'triangle', .5, 0, nextT - ac.currentTime, musG); }
      if (s % 2 === 0) noise(s % 4 === 0 ? .12 : .05, .09, 6000, nextT - ac.currentTime, musG, 2); else noise(.04, .06, 7000, nextT - ac.currentTime, musG, 2);
      if (Math.random() < 0.72) { const n = ch[mel[(s + bar) % 8]] + 12 + (Math.random() < .2 ? 12 : 0);
        tone(mf(n), .16, 'sine', .22, 0, nextT - ac.currentTime, musG); tone(mf(n) * 4, .05, 'sine', .05, 0, nextT - ac.currentTime, musG); }
      nextT += spb; step++;
    }
  }
  function music(on, fast) {
    tempo = fast ? 126 : 104;
    if (on && !musOn && ac) { musOn = true; nextT = ac.currentTime + .05; timer = setInterval(sched, 40); }
    if (!on && musOn) { musOn = false; clearInterval(timer); }
  }
  return { init, sfx: new Proxy(sfx, { get: (o, k) => (...a) => { try { o[k](...a); } catch (e) {} } }), music, applyVol, get ctx() { return ac; } };
})();

/* ---------------- Arte: productos ---------------- */
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function ol(c, col = '#3b2310', w = 3.5) { c.lineWidth = w; c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
function shine(c, x, y, w, h) { c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x, y, w, h, -0.4, 0, Math.PI * 2); c.fill(); }
const PDRAW = {
  soda(c) { rr(c, -22, -38, 44, 76, 10); c.fillStyle = '#e23a3a'; c.fill(); ol(c);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-22, 0); c.bezierCurveTo(-8, -14, 8, 12, 22, -4); c.lineTo(22, 8); c.bezierCurveTo(8, 24, -8, -2, -22, 12); c.fill();
    c.fillStyle = '#cfd6dc'; rr(c, -20, -46, 40, 12, 5); c.fill(); ol(c, '#3b2310', 3); c.fillStyle = '#9aa5ad'; c.fillRect(-6, -44, 12, 4); shine(c, -12, -18, 4, 12); },
  pan(c) { c.fillStyle = '#d99a4e'; c.beginPath(); c.ellipse(0, 10, 44, 22, 0, 0, Math.PI * 2); c.fill(); ol(c);
    c.fillStyle = '#f6c6d8'; c.beginPath(); c.ellipse(0, 0, 40, 28, 0, Math.PI, 0); c.ellipse(0, 4, 40, 8, 0, 0, Math.PI); c.fill(); ol(c);
    c.strokeStyle = '#d98aaa'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 13, 4); c.quadraticCurveTo(i * 8, -14, i * 4, -26); c.stroke(); }
    c.beginPath(); c.ellipse(0, -2, 26, 12, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); shine(c, -18, -14, 6, 4); },
  papas(c) { c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(-30, -36); for (let i = 0; i <= 6; i++) c.lineTo(-30 + i * 10, i % 2 ? -42 : -36); c.lineTo(32, 38); c.quadraticCurveTo(0, 46, -32, 38); c.closePath(); c.fill(); ol(c);
    c.fillStyle = '#e8492f'; c.beginPath(); c.moveTo(-31, 14); c.lineTo(31, 14); c.lineTo(32, 26); c.lineTo(-32, 26); c.fill();
    c.fillStyle = '#f4a52a'; c.beginPath(); c.ellipse(0, -6, 16, 13, 0.3, 0, Math.PI * 2); c.fill(); ol(c, '#3b2310', 2.5);
    c.fillStyle = '#3b2310'; c.beginPath(); c.arc(-5, -8, 2.2, 0, 7); c.arc(5, -8, 2.2, 0, 7); c.fill(); c.beginPath(); c.arc(0, -3, 5, 0.2, Math.PI - 0.2); c.lineWidth = 2; c.stroke(); shine(c, -20, -20, 4, 9); },
  tortillas(c) { for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#f6e2a8' : '#f1d58a'; c.beginPath(); c.ellipse(0, 22 - i * 9, 42, 13, 0, 0, Math.PI * 2); c.fill(); ol(c, '#7a5a20', 2.5); }
    c.fillStyle = '#c79a4a'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(rand(-25, 25) | 0, -6 + rand(-5, 5), 2.2, 0, 7); c.fill(); }
    c.fillStyle = '#5aa0d8'; rr(c, -46, 18, 92, 24, 8); c.fill(); ol(c); c.fillStyle = '#fff'; for (let i = -3; i <= 3; i++) c.fillRect(i * 12 - 2, 22, 4, 16); },
  dulces(c) { const one = (x, y, col, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col;
      c.beginPath(); c.moveTo(-14, 0); c.lineTo(-30, -11); c.lineTo(-30, 11); c.closePath(); c.moveTo(14, 0); c.lineTo(30, -11); c.lineTo(30, 11); c.closePath(); c.fill(); ol(c, '#3b2310', 2.5);
      c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill(); ol(c, '#3b2310', 3); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3.5; c.beginPath(); c.arc(0, 0, 9, 0.3, 2.8); c.stroke(); c.restore(); };
    one(-8, 14, '#ff6fae', -0.3); one(10, -12, '#7b61ff', 0.25); },
  leche(c) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-24, -20); c.lineTo(-24, 42); c.lineTo(24, 42); c.lineTo(24, -20); c.lineTo(10, -40); c.lineTo(-10, -40); c.closePath(); c.fill(); ol(c);
    c.fillStyle = '#3b8de0'; c.fillRect(-23, 6, 46, 22); c.beginPath(); c.moveTo(-24, -20); c.lineTo(24, -20); c.lineTo(10, -40); c.lineTo(-10, -40); c.closePath(); c.fill(); ol(c);
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 17, 12, 7, 0, 0, 7); c.fill(); c.fillStyle = '#3b8de0'; c.font = `700 9px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LECHE', 0, 18);
    c.fillStyle = '#ddd'; c.fillRect(-8, -48, 16, 9); ol(c, '#3b2310', 2.5); },
  pinata(c) { const cols = ['#ff4fa0', '#ffd23a', '#3ac0ff', '#7ee04f', '#ff8a3a', '#b46bff', '#ff4f4f'];
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 7; c.save(); c.rotate(a); c.fillStyle = cols[i];
      c.beginPath(); c.moveTo(16, -9); c.lineTo(46, 0); c.lineTo(16, 9); c.closePath(); c.fill(); ol(c, '#3b2310', 2.5);
      c.strokeStyle = cols[(i + 3) % 7]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(46, 0); c.lineTo(52, 6); c.moveTo(46, 0); c.lineTo(53, -3); c.stroke(); c.restore(); }
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(0, 0, 21, 0, 7); c.fill(); ol(c);
    c.strokeStyle = '#ff4fa0'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 14, 0, 7); c.stroke(); c.strokeStyle = '#3ac0ff'; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.stroke(); },
  aguacate(c) { c.fillStyle = '#3f7d2c'; c.beginPath(); c.moveTo(0, -42); c.bezierCurveTo(22, -42, 20, -10, 32, 10); c.bezierCurveTo(44, 38, 18, 46, 0, 46); c.bezierCurveTo(-18, 46, -44, 38, -32, 10); c.bezierCurveTo(-20, -10, -22, -42, 0, -42); c.fill(); ol(c);
    c.fillStyle = '#d6ec8a'; c.beginPath(); c.moveTo(0, -32); c.bezierCurveTo(15, -32, 13, -8, 23, 10); c.bezierCurveTo(32, 32, 14, 38, 0, 38); c.bezierCurveTo(-14, 38, -32, 32, -23, 10); c.bezierCurveTo(-13, -8, -15, -32, 0, -32); c.fill();
    c.fillStyle = '#9b5a2a'; c.beginPath(); c.arc(0, 16, 14, 0, 7); c.fill(); ol(c, '#3b2310', 2.5); shine(c, -5, 10, 4, 3); },
  elote(c) { c.save(); c.rotate(-0.5); c.fillStyle = '#58b34a'; c.beginPath(); c.moveTo(0, 46); c.quadraticCurveTo(-34, 10, -14, -30); c.quadraticCurveTo(-8, 10, 0, 46); c.fill(); ol(c, '#2a5a20', 2.5);
    c.fillStyle = '#ffd23a'; c.beginPath(); c.ellipse(0, -4, 16, 42, 0, 0, 7); c.fill(); ol(c);
    c.fillStyle = '#f2a900'; for (let r = -34; r < 34; r += 9) for (let k = -8; k <= 8; k += 8) { c.beginPath(); c.arc(k * (1 - Math.abs(r) / 50), r, 3, 0, 7); c.fill(); }
    c.fillStyle = '#6cc35a'; c.beginPath(); c.moveTo(0, 46); c.quadraticCurveTo(34, 10, 14, -30); c.quadraticCurveTo(8, 10, 0, 46); c.fill(); ol(c, '#2a5a20', 2.5); c.restore(); },
  chile(c) { const one = (x, y, r, col) => { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = col; c.beginPath(); c.moveTo(-6, -30); c.bezierCurveTo(14, -30, 18, 0, 10, 20); c.bezierCurveTo(4, 36, -18, 44, -20, 38); c.bezierCurveTo(-8, 28, -16, -4, -6, -30); c.fill(); ol(c);
      c.fillStyle = '#3a8a2a'; c.beginPath(); c.moveTo(-8, -30); c.quadraticCurveTo(0, -38, 6, -30); c.lineTo(2, -24); c.closePath(); c.fill(); ol(c, '#204a14', 2.5);
      c.strokeStyle = '#3a8a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-1, -33); c.quadraticCurveTo(2, -44, 10, -46); c.stroke(); shine(c, 2, -12, 3, 8); c.restore(); };
    one(-12, 4, -0.35, '#e8342a'); one(12, 0, 0.3, '#3aa03a'); },
  jugo(c) { c.fillStyle = '#ff9a2a'; rr(c, -26, -32, 52, 72, 8); c.fill(); ol(c);
    c.fillStyle = '#fff3c2'; c.beginPath(); c.arc(0, 8, 16, 0, 7); c.fill(); c.fillStyle = '#ffb347'; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 8); c.arc(0, 8, 13, i * Math.PI / 4 + .1, (i + 1) * Math.PI / 4 - .1); c.fill(); }
    c.strokeStyle = '#3b2310'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 8, 16, 0, 7); c.stroke();
    c.strokeStyle = '#ff4fa0'; c.lineWidth = 5; c.beginPath(); c.moveTo(12, -30); c.lineTo(12, -46); c.lineTo(24, -52); c.stroke(); shine(c, -16, -18, 3, 9); },
  huevos(c) { c.fillStyle = '#fff6e6'; [[-22, -6], [0, -12], [22, -6]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 13, 17, 0, 0, 7); c.fill(); ol(c, '#3b2310', 2.5); });
    c.fillStyle = '#b98a52'; c.beginPath(); c.moveTo(-44, 0); c.lineTo(44, 0); c.lineTo(38, 34); c.lineTo(-38, 34); c.closePath(); c.fill(); ol(c);
    c.strokeStyle = '#8a5f30'; c.lineWidth = 2.5; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * 22, 4); c.lineTo(i * 22, 30); c.stroke(); } }
};
const PRODUCTS = [
  { id: 'soda', p: 8, lv: 1 }, { id: 'pan', p: 5, lv: 1 }, { id: 'papas', p: 7, lv: 1 }, { id: 'tortillas', p: 6, lv: 2 },
  { id: 'dulces', p: 4, lv: 3 }, { id: 'leche', p: 10, lv: 4 }, { id: 'pinata', p: 22, lv: 6 }, { id: 'aguacate', p: 9, lv: 9 },
  { id: 'elote', p: 8, lv: 11 }, { id: 'chile', p: 5, lv: 13 }, { id: 'jugo', p: 9, lv: 16 }, { id: 'huevos', p: 12, lv: 19 }];
const PBY = {}; PRODUCTS.forEach(p => PBY[p.id] = p);
const iconCache = {};
function icon(id, px) {
  const k = id + px; if (iconCache[k]) return iconCache[k];
  const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d');
  g.translate(px / 2, px / 2); g.scale(px / 112, px / 112); PDRAW[id] ? PDRAW[id](g) : null; iconCache[k] = c; return c;
}

/* ---------------- Arte: personajes ---------------- */
const SKINS = ['#ffd9b3', '#f1c27d', '#e0ac69', '#c68642', '#a8693a', '#8d5524'];
const SHIRTS = ['#e85a5a', '#4aa3ff', '#ffb43a', '#7ad14f', '#b46bff', '#ff6fae', '#3ac0c0', '#f2e14f'];
const HAIRC = ['#2b1a10', '#4a2a14', '#1b1b1b', '#6b3a1a', '#b5651d'];
function makeLook(type) {
  const L = { skin: pick(SKINS), shirt: pick(SHIRTS), hair: pick(HAIRC), style: pick(['short', 'long', 'curly', 'cap', 'pony', 'bald', 'sombrero']), scale: 1, glasses: Math.random() < .2, mustache: false, apron: false };
  if (L.style === 'bald' || L.style === 'sombrero') L.mustache = Math.random() < .6;
  if (type === 'abuela') Object.assign(L, { style: 'bun', hair: '#d8d8e0', glasses: true, shirt: '#8e5bc8', shawl: true, mustache: false });
  if (type === 'nino') Object.assign(L, { style: 'spiky', scale: .82, glasses: false, mustache: false, shirt: pick(['#ff8a3a', '#4aa3ff', '#7ad14f']) });
  if (type === 'vip') Object.assign(L, { style: 'tophat', shirt: '#2d2d44', suit: true, glasses: false, monocle: true, mustache: true, hair: '#ddd' });
  if (type === 'mariachi') Object.assign(L, { style: 'sombrero', shirt: '#1d1d1d', charro: true, mustache: true, glasses: false });
  return L;
}
function drawPerson(c, L, x, y, mood, time, blink) {
  // (x,y) = centro de la cabeza
  c.save(); c.translate(x, y); c.scale(L.scale, L.scale);
  // cuerpo
  c.fillStyle = L.shirt; c.beginPath(); c.moveTo(-46, 150); c.quadraticCurveTo(-50, 62, -20, 50); c.lineTo(20, 50); c.quadraticCurveTo(50, 62, 46, 150); c.closePath(); c.fill(); ol(c);
  if (L.suit) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-12, 50); c.lineTo(0, 90); c.lineTo(12, 50); c.fill(); c.fillStyle = '#e23a3a'; c.beginPath(); c.moveTo(-8, 56); c.lineTo(8, 56); c.lineTo(0, 64); c.fill(); c.fillStyle = '#f2c230'; c.beginPath(); c.arc(0, 78, 4, 0, 7); c.fill(); }
  if (L.charro) { c.strokeStyle = '#f2c230'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-26, 74 + i * 14, 3, 0, 7); c.stroke(); c.beginPath(); c.arc(26, 74 + i * 14, 3, 0, 7); c.stroke(); }
    c.fillStyle = '#e23a3a'; c.beginPath(); c.moveTo(-16, 54); c.lineTo(0, 66); c.lineTo(16, 54); c.lineTo(0, 74); c.fill(); }
  if (L.shawl) { c.fillStyle = '#6a3a9a'; c.beginPath(); c.moveTo(-42, 70); c.quadraticCurveTo(0, 110, 42, 70); c.lineTo(30, 52); c.quadraticCurveTo(0, 74, -30, 52); c.fill(); ol(c, '#3b2310', 2.5); }
  if (!L.suit && !L.charro && !L.shawl) { c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-10, 54); c.quadraticCurveTo(0, 64, 10, 54); c.stroke(); }
  // cuello y cabeza
  c.fillStyle = L.skin; c.fillRect(-10, 30, 20, 24);
  if (L.style === 'long' || L.style === 'pony') { c.fillStyle = L.hair; c.beginPath(); c.ellipse(0, 6, 44, 46, 0, 0, Math.PI); c.fill(); }
  c.fillStyle = L.skin; c.beginPath(); c.ellipse(-40, 4, 8, 11, 0, 0, 7); c.ellipse(40, 4, 8, 11, 0, 0, 7); c.fill(); ol(c, '#3b2310', 3);
  c.beginPath(); c.ellipse(0, 0, 40, 42, 0, 0, 7); c.fill(); ol(c);
  if (mood === 'angry') { c.fillStyle = 'rgba(230,40,30,.28)'; c.beginPath(); c.ellipse(0, 0, 39, 41, 0, 0, 7); c.fill(); }
  // pelo / sombreros
  c.fillStyle = L.hair;
  switch (L.style) {
    case 'short': c.beginPath(); c.ellipse(0, -18, 40, 26, 0, Math.PI, 0); c.quadraticCurveTo(20, -26, -40, -14); c.fill(); ol(c, '#3b2310', 3); break;
    case 'curly': for (let i = -4; i <= 4; i++) { c.beginPath(); c.arc(i * 9, -30 - Math.cos(i / 2) * 6, 11, 0, 7); c.fill(); } break;
    case 'long': c.beginPath(); c.ellipse(0, -16, 42, 30, 0, Math.PI, 0); c.quadraticCurveTo(0, -30, -42, -10); c.fill(); ol(c, '#3b2310', 3); break;
    case 'pony': c.beginPath(); c.ellipse(0, -16, 42, 28, 0, Math.PI, 0); c.quadraticCurveTo(10, -30, -42, -12); c.fill(); c.beginPath(); c.ellipse(36, -32, 10, 18, .6, 0, 7); c.fill(); c.fillStyle = '#ff6fae'; c.beginPath(); c.arc(28, -36, 6, 0, 7); c.fill(); break;
    case 'bun': c.beginPath(); c.arc(0, -44, 17, 0, 7); c.fill(); ol(c, '#7a7a88', 3); c.beginPath(); c.ellipse(0, -18, 41, 26, 0, Math.PI, 0); c.quadraticCurveTo(0, -24, -41, -14); c.fill(); c.fillStyle = '#ff4f7a'; c.beginPath(); c.arc(-14, -50, 7, 0, 7); c.fill(); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(-14, -50, 2.5, 0, 7); c.fill(); break;
    case 'spiky': c.beginPath(); c.moveTo(-40, -8); for (let i = 0; i <= 8; i++) c.lineTo(-40 + i * 10, i % 2 ? -52 : -28); c.lineTo(40, -8); c.quadraticCurveTo(0, -24, -40, -8); c.fill(); ol(c, '#3b2310', 3); break;
    case 'cap': { c.fillStyle = L.shirt === '#e85a5a' ? '#4aa3ff' : '#e85a5a'; c.beginPath(); c.ellipse(0, -20, 41, 26, 0, Math.PI, 0); c.lineTo(41, -16); c.lineTo(-41, -16); c.fill(); ol(c, '#3b2310', 3); c.beginPath(); c.ellipse(24, -18, 30, 7, 0, 0, 7); c.fill(); ol(c, '#3b2310', 3); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -32, 7, 0, 7); c.fill(); break; }
    case 'sombrero': { const hc = L.charro ? '#1d1d1d' : '#f0c75e'; const tc = L.charro ? '#f2c230' : '#c0392b';
      c.fillStyle = hc; c.beginPath(); c.ellipse(0, -26, 78, 18, 0, 0, 7); c.fill(); ol(c); c.beginPath(); c.moveTo(-28, -28); c.quadraticCurveTo(-26, -76, 0, -78); c.quadraticCurveTo(26, -76, 28, -28); c.closePath(); c.fill(); ol(c);
      c.strokeStyle = tc; c.lineWidth = 5; c.beginPath(); c.moveTo(-27, -36); c.quadraticCurveTo(0, -30, 27, -36); c.stroke(); c.beginPath(); c.ellipse(0, -26, 70, 13, 0, 0.15, Math.PI - 0.15); c.stroke(); break; }
    case 'tophat': c.fillStyle = '#1d1d2a'; c.beginPath(); c.ellipse(0, -30, 46, 10, 0, 0, 7); c.fill(); ol(c); rr(c, -28, -86, 56, 58, 6); c.fill(); ol(c); c.fillStyle = '#f2c230'; c.fillRect(-28, -44, 56, 9);
      c.fillStyle = '#ddd'; c.beginPath(); c.ellipse(-36, -10, 8, 14, 0, 0, 7); c.ellipse(36, -10, 8, 14, 0, 0, 7); c.fill(); break;
  }
  // cara
  const ey = -2;
  c.fillStyle = '#ff9a9a'; c.globalAlpha = .45; c.beginPath(); c.ellipse(-24, 16, 8, 5, 0, 0, 7); c.ellipse(24, 16, 8, 5, 0, 0, 7); c.fill(); c.globalAlpha = 1;
  if (blink) { c.strokeStyle = '#2b1a10'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(-20, ey); c.lineTo(-8, ey); c.moveTo(8, ey); c.lineTo(20, ey); c.stroke(); }
  else { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-14, ey, 9, 11, 0, 0, 7); c.ellipse(14, ey, 9, 11, 0, 0, 7); c.fill(); ol(c, '#2b1a10', 2);
    c.fillStyle = '#2b1a10'; const px = Math.sin(time * .7) * 2; c.beginPath(); c.arc(-13 + px, ey + 2, 5, 0, 7); c.arc(15 + px, ey + 2, 5, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-11 + px, ey, 1.8, 0, 7); c.arc(17 + px, ey, 1.8, 0, 7); c.fill(); }
  c.strokeStyle = '#2b1a10'; c.lineWidth = 3.5; c.beginPath();
  if (mood === 'angry') { c.moveTo(-24, -20); c.lineTo(-6, -12); c.moveTo(24, -20); c.lineTo(6, -12); }
  else if (mood === 'worried') { c.moveTo(-22, -14); c.lineTo(-8, -18); c.moveTo(22, -14); c.lineTo(8, -18); }
  else { c.moveTo(-22, -17); c.quadraticCurveTo(-14, -22, -6, -17); c.moveTo(22, -17); c.quadraticCurveTo(14, -22, 6, -17); }
  c.stroke();
  if (L.glasses) { c.strokeStyle = '#3b2310'; c.lineWidth = 2.5; c.beginPath(); c.arc(-14, ey, 12, 0, 7); c.moveTo(26, ey); c.arc(14, ey, 12, 0, 7); c.moveTo(-2, ey); c.lineTo(2, ey); c.stroke(); }
  if (L.monocle) { c.strokeStyle = '#f2c230'; c.lineWidth = 3; c.beginPath(); c.arc(14, ey, 12, 0, 7); c.stroke(); c.beginPath(); c.moveTo(24, ey + 8); c.quadraticCurveTo(30, 30, 22, 44); c.stroke(); }
  // boca
  c.strokeStyle = '#2b1a10'; c.lineWidth = 3.5; c.fillStyle = '#7a1f1f';
  if (mood === 'happy' || mood === 'paid') { c.beginPath(); c.moveTo(-14, 18); c.quadraticCurveTo(0, 36, 14, 18); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ff8a8a'; c.beginPath(); c.ellipse(0, 26, 6, 3, 0, 0, 7); c.fill(); }
  else if (mood === 'worried') { c.beginPath(); c.moveTo(-10, 24); c.lineTo(10, 22); c.stroke(); }
  else { c.beginPath(); c.moveTo(-12, 28); c.quadraticCurveTo(0, 16, 12, 28); c.stroke(); }
  if (L.mustache) { c.fillStyle = L.style === 'tophat' ? '#ddd' : '#2b1a10'; c.beginPath(); c.moveTo(0, 12); c.bezierCurveTo(-10, 6, -26, 10, -28, 22); c.bezierCurveTo(-18, 14, -8, 18, 0, 16); c.bezierCurveTo(8, 18, 18, 14, 28, 22); c.bezierCurveTo(26, 10, 10, 6, 0, 12); c.fill(); }
  c.fillStyle = '#e0906a'; c.beginPath(); c.ellipse(0, 8, 5, 4, 0, 0, 7); c.fill();
  c.restore();
}
function drawThief(c, x, y, prog, time) {
  // tlacuache (zarigüeya) original
  c.save(); c.translate(x, y); const wob = Math.sin(time * 18) * 2;
  c.rotate(Math.sin(time * 6) * .06);
  c.strokeStyle = '#e8b0b0'; c.lineWidth = 6; c.beginPath(); c.moveTo(24, 26); c.quadraticCurveTo(56, 30, 52, 4 + wob); c.stroke();
  c.fillStyle = '#9a9aa8'; c.beginPath(); c.ellipse(0, 22, 30, 22, 0, 0, 7); c.fill(); ol(c);
  c.fillStyle = '#eeeef2'; c.beginPath(); c.moveTo(-26, -4); c.quadraticCurveTo(-4, -34, 22, -8); c.quadraticCurveTo(28, 6, 4, 14); c.lineTo(-40, 8); c.closePath(); c.fill(); ol(c);
  c.fillStyle = '#2b2b33'; c.beginPath(); c.ellipse(-14, -22, 9, 11, -.4, 0, 7); c.ellipse(14, -20, 9, 11, .4, 0, 7); c.fill();
  c.fillStyle = '#2b2b33'; c.beginPath(); c.rect(-30, -8, 54, 11); c.fill(); // antifaz
  c.fillStyle = '#fff'; c.beginPath(); c.arc(-14, -3, 4, 0, 7); c.arc(6, -3, 4, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(-13, -3, 2, 0, 7); c.arc(7, -3, 2, 0, 7); c.fill();
  c.fillStyle = '#ff7aa8'; c.beginPath(); c.arc(-42, 8, 5, 0, 7); c.fill();
  c.fillStyle = '#f2c230'; rr(c, 10, 18, 26, 22, 6); c.fill(); ol(c, '#3b2310', 2.5); c.fillStyle = '#3b2310'; c.font = `700 14px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 23, 30);
  c.restore();
  // barra de robo
  c.fillStyle = 'rgba(0,0,0,.45)'; rr(c, x - 30, y - 50, 60, 9, 4); c.fill(); c.fillStyle = '#ff4f4f'; rr(c, x - 29, y - 49, 58 * prog, 7, 3); c.fill();
}

/* ---------------- Niveles ---------------- */
const MAXLV = 30;
const TYPES = {
  normal: { pat: 1, pay: 1, tip: 1, min: 1 },
  abuela: { pat: 1.5, pay: 1, tip: 1.6, min: 2, lv: 3 },
  nino: { pat: .6, pay: 1, tip: .8, min: 1, max: 1, lv: 5 },
  vip: { pat: .75, pay: 2.2, tip: 1.2, min: 1, lv: 8 },
  mariachi: { pat: 1.15, pay: 1.6, tip: 1.2, min: 3, extra: 1, lv: 14 }
};
const INTROS = { 1: ['how'], 2: ['p:tortillas'], 3: ['p:dulces', 'abuela'], 4: ['p:leche', 'rush'], 5: ['nino'], 6: ['p:pinata'], 7: ['restock'], 8: ['vip'], 9: ['p:aguacate'],
  10: ['boss'], 11: ['p:elote'], 12: ['thief'], 13: ['p:chile'], 14: ['mariachi'], 16: ['p:jugo'], 19: ['p:huevos'], 20: ['boss'], 30: ['boss'] };
function levelDef(n) {
  const boss = n % 10 === 0;
  const prods = PRODUCTS.filter(p => p.lv <= n).map(p => p.id);
  const types = Object.keys(TYPES).filter(k => !TYPES[k].lv || TYPES[k].lv <= n);
  const d = { n, boss, prods, types,
    dur: boss ? 90 : n <= 2 ? 60 : n < 10 ? 70 : 80,
    spawn: Math.max(1.4, 3.3 - n * 0.06) * (boss ? 0.75 : 1),
    maxItems: n < 3 ? 1 : n < 8 ? 2 : 3,
    patience: Math.max(13, 25 - n * 0.4),
    slots: n < 6 ? 3 : 4,
    restock: n >= 7, thieves: n >= 12, rush: n >= 4 && !boss, priceMult: boss ? 1.5 : 1 };
  // metas calibradas con partidas de prueba (bot rápido ≈ jugador experto)
  const expert = (2000 * (1 - Math.exp(-n / 9)) + 100) * (boss ? 1.6 : 1);
  const r = (0.3 + 0.12 * (n - 1) / (MAXLV - 1)) * (boss ? 0.9 : 1);
  d.target = Math.round(expert * r / 5) * 5;
  d.stars = [d.target, Math.round(d.target * 1.25 / 5) * 5, Math.round(d.target * 1.5 / 5) * 5];
  return d;
}

/* ---------------- Mejoras ---------------- */
const UPGRADES = [
  { id: 'cajera', max: 5, base: 200 }, { id: 'charola', max: 3, base: 320 }, { id: 'paciencia', max: 5, base: 240 },
  { id: 'estante', max: 4, base: 380 }, { id: 'clientes', max: 2, base: 700 }, { id: 'decor', max: 5, base: 260 }];
const upCost = (u) => Math.round(u.base * Math.pow(1.8, save.upg[u.id]) / 10) * 10;
const U = {
  chargeTime: () => 1.0 - save.upg.cajera * 0.14,
  tray: () => 3 + save.upg.charola,
  patience: () => 1 + save.upg.paciencia * 0.1,
  stock: () => 5 + save.upg.estante * 2,
  restockTime: () => 1.6 - save.upg.estante * 0.25,
  slots: (d) => Math.min(5, d.slots + save.upg.clientes),
  spawnMul: () => 1 - save.upg.clientes * 0.08,
  tipMul: () => 1 + save.upg.decor * 0.08
};

/* ---------------- Layout ---------------- */
const L = {};
function layout() {
  const ex = H - 960; L.hud = 80; L.shelfTop = 94; L.rowH = 102 + Math.min(26, ex * 0.13); L.pscale = L.rowH / 102; L.cellW = 124; L.shelfX = 22;
  L.barTop = H - 128 - Math.min(20, ex * .1); L.counterTop = L.barTop - 128; L.headY = L.counterTop - 108;
  L.trayY = L.barTop + 62; L.regX = 452; L.regY = L.barTop + 62;
  L.gapTop = L.shelfTop + 3 * L.rowH + 8; L.gapH = (L.headY - 165) - L.gapTop;
}
function cellRect(i) { const r = Math.floor(i / 4), col = i % 4; return { x: L.shelfX + col * L.cellW, y: L.shelfTop + r * L.rowH, w: L.cellW, h: L.rowH, cx: L.shelfX + col * L.cellW + L.cellW / 2, cy: L.shelfTop + r * L.rowH + L.rowH / 2 - 6 }; }
function slotX(i, n) { const span = W - 60; return 30 + span * (i + .5) / n; }
function trayPos(i) { return { x: 46 + i * 66, y: L.trayY }; }

/* ---------------- Estado del juego ---------------- */
let G = null; let screen = 'menu'; let lastScreenBeforeShop = 'menu';
let uid = 0;
function newGame(n) {
  const d = levelDef(n);
  const nslots = U.slots(d);
  G = { d, n, time: d.dur, coins: 0, served: 0, lost: 0, combo: 0, bestCombo: 0, lastServe: -99, clock: 0,
    customers: [], slots: new Array(nslots).fill(null), tray: [], queue: [], charging: null,
    shelf: d.prods.map(id => ({ id, stock: U.stock(), max: U.stock(), restock: 0, bump: 0 })),
    spawnT: 0.6, rushT: d.rush ? rand(d.dur * .35, d.dur * .55) : -1, rushLeft: 0, thief: null, thiefT: d.thieves ? rand(8, 14) : -1,
    parts: [], floats: [], banner: null, shake: 0, drag: null, revived: false, over: false,
    tut: (n === 1 && !save.tutDone) ? { step: 0 } : null, hudCoinBump: 0, starsGot: 0 };
  if (!d.restock) G.shelf.forEach(s => { s.stock = Infinity; s.max = Infinity; });
  if (d.boss) G.banner = { text: t('bossTitle'), t: 0, col: '#e23a3a' };
}
function freeSlot() { const f = []; G.slots.forEach((s, i) => { if (!s) f.push(i); }); return f.length ? pick(f) : -1; }
function spawnCustomer(forceOrder) {
  const si = freeSlot(); if (si < 0) return false;
  const d = G.d; let type = 'normal';
  if (!forceOrder) { const r = Math.random(); const opts = d.types.filter(x => x !== 'normal');
    if (opts.length && r < Math.min(.42, .16 + opts.length * .065)) { type = pick(opts); if (type === 'mariachi' && Math.random() < .45) type = pick(opts); }
    if (type !== 'normal' && G.customers.filter(c => c.type === type && c.state !== 'leave').length >= 2) type = 'normal'; }
  const T = TYPES[type];
  let nItems = forceOrder ? forceOrder.length : clamp(randi(T.min, d.maxItems + (T.extra || 0)), T.min, T.max || 9);
  if (d.boss) nItems = Math.min(nItems + (Math.random() < .3 ? 1 : 0), 4);
  const order = forceOrder || [];
  // productos más caros (piñata) aparecen menos
  while (order.length < nItems) { let id = pick(d.prods); if (id === 'pinata' && Math.random() < .5) id = pick(d.prods); order.push(id); }
  order.sort();
  const pat = (d.patience + nItems * 3.2) * T.pat * U.patience() * (G.tut ? 99 : 1);
  const fromLeft = slotX(si, G.slots.length) < W / 2;
  const c = { id: ++uid, type, look: makeLook(type), slot: si, x: fromLeft ? -70 : W + 70, tx: slotX(si, G.slots.length), state: 'enter',
    order, got: order.map(() => false), pat, maxPat: pat, enterT: G.clock, blinkT: rand(1, 4), hop: 0, shakeT: 0, payAmt: 0, face: fromLeft ? 1 : -1 };
  G.slots[si] = c; G.customers.push(c);
  return true;
}
function custMood(c) {
  if (c.state === 'leave') return c.happy ? 'paid' : 'angry';
  if (c.state === 'pay') return 'happy';
  const f = c.pat / c.maxPat; return f > .55 ? 'happy' : f > .28 ? 'worried' : 'angry';
}
function orderValue(c) { return c.order.reduce((s, id) => s + PBY[id].p, 0); }
function leave(c, happy) {
  c.state = 'leave'; c.happy = happy; c.tx = c.x < W / 2 ? -90 : W + 90; G.slots[c.slot] = null;
  const qi = G.queue.indexOf(c); if (qi >= 0) G.queue.splice(qi, 1);
  if (G.charging && G.charging.c === c) G.charging = null;
}
function angryLeave(c) {
  leave(c, false); G.lost++; G.combo = 0; Audio.sfx.angry(); floatText(c.x, L.headY - 70, t('angry'), '#ff5a4a', 22);
  puff(c.x, L.headY - 40, '#888', 8);
}

/* ---------- acciones ---------- */
function shelfTake(i) {
  const s = G.shelf[i]; if (!s) return;
  if (G.d.restock && s.stock <= 0) { if (s.restock <= 0) { s.restock = U.restockTime(); Audio.sfx.restock(); } return; }
  if (s.restock > 0) return;
  if (G.tray.length >= U.tray()) { Audio.sfx.nope(); toastGame(t('full')); G.trayShake = .3; return; }
  s.stock--; s.bump = 1; G.tray.push({ id: s.id, from: cellRect(i), t: 0 });
  Audio.sfx.pick();
  if (G.tut && G.tut.step === 0) G.tut.step = 1;
}
function trayReturn(i) {
  const it = G.tray[i]; if (!it) return; G.tray.splice(i, 1);
  const s = G.shelf.find(s => s.id === it.id); if (s && G.d.restock) s.stock = Math.min(s.max, s.stock + 1);
  Audio.sfx.put();
}
function giveTo(c, id) {
  if (c.state !== 'wait') return false;
  for (let k = 0; k < c.order.length; k++) if (!c.got[k] && c.order[k] === id) { c.got[k] = true; return true; }
  return false;
}
function serveCustomer(c) {
  if (c.state === 'pay') { tapRegister(); return; }
  if (c.state !== 'wait') return;
  let gave = 0;
  for (let i = G.tray.length - 1; i >= 0; i--) { if (giveTo(c, G.tray[i].id)) { const tp = trayPos(i); flyItem(G.tray[i].id, tp.x, tp.y, c.x, L.headY - 90); G.tray.splice(i, 1); gave++; } }
  if (!gave) { c.shakeT = .35; Audio.sfx.nope(); return; }
  Audio.sfx.serve(); c.hop = 1; checkDone(c);
}
function checkDone(c) {
  if (c.got.every(Boolean)) {
    c.state = 'pay'; G.queue.push(c); Audio.sfx.done(); c.pat = Math.max(c.pat, c.maxPat * .5);
    if (G.tut && G.tut.step <= 1) G.tut.step = 2;
  }
}
function tapRegister() {
  if (G.charging || !G.queue.length) { if (!G.queue.length) Audio.sfx.tap(); return; }
  G.charging = { c: G.queue[0], t: 0, dur: U.chargeTime() }; G.regBump = 1; Audio.sfx.tap();
}
function finishCharge() {
  const c = G.charging.c; G.charging = null;
  const T = TYPES[c.type];
  const base = Math.round(orderValue(c) * T.pay * G.d.priceMult);
  const f = clamp(c.pat / c.maxPat, 0, 1);
  if (G.clock - G.lastServe < 8) G.combo++; else G.combo = 1;
  G.lastServe = G.clock; G.bestCombo = Math.max(G.bestCombo, G.combo);
  const mult = 1 + Math.min(.5, (G.combo - 1) * 0.05);
  const tip = Math.round(base * (0.15 + f * 0.45) * T.tip * U.tipMul());
  const total = Math.round((base + tip) * mult);
  G.coins += total; G.served++; save.served++;
  Audio.sfx.kaching(); if (G.combo > 1) Audio.sfx.combo(G.combo);
  floatText(c.x, L.headY - 90, '+' + total, '#ffd23a', 34);
  if (tip > 0) floatText(c.x, L.headY - 55, '+' + tip + ' ' + t('tip'), '#bff58a', 18, .25);
  if (G.combo > 1) { floatText(W / 2, L.counterTop - 20, t('combo') + ' x' + G.combo + '!', comboCol(G.combo), 30 + Math.min(G.combo, 8) * 2, 0, true); }
  coinBurst(L.regX, L.regY - 30, Math.min(12, 3 + Math.round(total / 8)));
  leave(c, true);
  if (G.tut && G.tut.step === 2) { G.tut.step = 3; G.tut.t = 0; save.tutDone = true; persist(); }
  const s = G.d.stars; const st = G.coins >= s[2] ? 3 : G.coins >= s[1] ? 2 : G.coins >= s[0] ? 1 : 0;
  if (st > G.starsGot) { G.starsGot = st; Audio.sfx.star(st - 1); confetti(W / 2, 60, 26); }
}
function comboCol(n) { return ['#fff', '#fff', '#ffd23a', '#ffb43a', '#ff8a3a', '#ff5ab0', '#b46bff'][Math.min(6, n)]; }
function scareThief() {
  const th = G.thief; if (!th) return; G.thief = null; Audio.sfx.scare(); puff(th.x, th.y, '#ddd', 14);
  G.coins += 5; floatText(th.x, th.y - 30, t('thiefGone') + ' +5', '#fff', 22); G.thiefT = rand(12, 20) * (G.d.boss ? .7 : 1);
}

/* ---------- efectos ---------- */
function floatText(x, y, text, col, size, delay = 0, big) { G.floats.push({ x, y, text, col, size, t: -delay, big }); }
function puff(x, y, col, n) { for (let i = 0; i < n; i++) G.parts.push({ k: 'puff', x, y, vx: rand(-90, 90), vy: rand(-110, 10), r: rand(8, 16), t: 0, life: rand(.4, .7), col }); }
function coinBurst(x, y, n) { for (let i = 0; i < n; i++) G.parts.push({ k: 'coin', x, y, sx: x, sy: y, cx: x + rand(-120, 120), cy: y - rand(120, 300), t: -i * 0.04, life: .75 }); }
function confetti(x, y, n) { const cols = ['#ff4fa0', '#ffd23a', '#3ac0ff', '#7ee04f', '#ff8a3a', '#b46bff'];
  for (let i = 0; i < n; i++) G.parts.push({ k: 'conf', x: x + rand(-200, 200), y, vx: rand(-60, 60), vy: rand(40, 200), r: rand(4, 8), rot: rand(0, 6), t: 0, life: rand(1.2, 2), col: pick(cols) }); }
function flyItem(id, x, y, tx, ty) { G.parts.push({ k: 'item', id, sx: x, sy: y, x, y, tx, ty, t: 0, life: .28 }); }

/* ---------------- Actualización ---------------- */
function update(dt) {
  const g = G; g.clock += dt;
  const tutActive = g.tut && g.tut.step < 3;
  if (!tutActive && !g.over) g.time -= dt;
  if (g.tut && g.tut.step >= 3) { g.tut.t = (g.tut.t || 0) + dt; if (g.tut.t > 3.2 && !save.tutDone) { save.tutDone = true; persist(); } if (g.tut.t > 3.5) g.tut = null; }
  // llegada de clientes
  if (!g.over) {
    if (tutActive) { if (!g.customers.length && g.clock > .3) spawnCustomer(['soda']); }
    else {
      let rate = 1; if (g.rushLeft > 0) rate = 2.2; g.spawnT -= dt * rate;
      if (g.spawnT <= 0) { if (spawnCustomer()) g.spawnT = g.d.spawn * U.spawnMul() * rand(.75, 1.25); else g.spawnT = .4; }
      if (g.rushT > 0 && g.d.dur - g.time >= g.rushT) { g.rushT = -1; g.rushLeft = 12; g.banner = { text: t('rush'), t: 0, col: '#ff8a3a' }; Audio.sfx.whistle(); Audio.music(true, true); }
      if (g.rushLeft > 0) { g.rushLeft -= dt; if (g.rushLeft <= 0) Audio.music(save.music, g.d.boss); }
      // ladrón
      if (g.thiefT > 0) { g.thiefT -= dt; if (g.thiefT <= 0) {
        const cands = g.shelf.map((s, i) => i).filter(i => g.shelf[i].stock > 0);
        if (cands.length) { const i = pick(cands), r = cellRect(i); g.thief = { i, x: r.cx, y: r.cy + 4, prog: 0, dur: Math.max(2.6, 4 - g.n * 0.04), t: 0 }; Audio.sfx.thief(); }
        else g.thiefT = 4; } }
      if (g.thief) { const th = g.thief; th.t += dt; th.prog = th.t / th.dur;
        if (th.prog >= 1) { const s = g.shelf[th.i]; if (g.d.restock && isFinite(s.stock)) { s.stock = Math.max(0, s.stock - 3); floatText(th.x, th.y - 40, t('stolen'), '#ff5a4a', 22); }
          else { const lost = Math.min(g.coins, 15); g.coins -= lost; floatText(th.x, th.y - 40, t('stolenCoins') + ' -' + lost, '#ff5a4a', 22); }
          Audio.sfx.angry(); puff(th.x, th.y, '#aaa', 10); g.thief = null; g.thiefT = rand(10, 18); } }
    }
  }
  // clientes
  for (const c of g.customers) {
    const dx = c.tx - c.x; const sp = c.state === 'leave' ? 520 : 600;
    if (Math.abs(dx) > 2) { c.x += Math.sign(dx) * Math.min(Math.abs(dx), sp * dt); c.walk = (c.walk || 0) + dt; c.face = Math.sign(dx); } else { c.x = c.tx; c.walk = 0; }
    if (c.state === 'enter' && Math.abs(c.tx - c.x) < 3) c.state = 'wait';
    if ((c.state === 'wait' || c.state === 'pay') && !g.over) {
      c.pat -= dt * (c.state === 'pay' ? .5 : 1) * (g.rushLeft > 0 ? 1.15 : 1);
      if (c.pat <= 0) angryLeave(c);
    }
    c.blinkT -= dt; if (c.blinkT < -0.12) c.blinkT = rand(2, 5);
    c.hop = Math.max(0, c.hop - dt * 3); c.shakeT = Math.max(0, c.shakeT - dt);
  }
  g.customers = g.customers.filter(c => !(c.state === 'leave' && (c.x < -80 || c.x > W + 80)));
  // caja
  if (g.charging) { g.charging.t += dt; if (g.charging.t >= g.charging.dur) finishCharge(); }
  g.regBump = Math.max(0, (g.regBump || 0) - dt * 4); g.trayShake = Math.max(0, (g.trayShake || 0) - dt);
  // surtir
  for (const s of g.shelf) { s.bump = Math.max(0, s.bump - dt * 5); if (s.restock > 0) { s.restock -= dt; if (s.restock <= 0) { s.stock = s.max; s.restock = 0; s.bump = 1; } } }
  for (const it of g.tray) it.t = Math.min(1, it.t + dt * 4.5);
  // partículas
  for (const p of g.parts) { p.t += dt;
    if (p.k === 'puff' || p.k === 'conf') { p.x += p.vx * dt; p.y += p.vy * dt; if (p.k === 'puff') p.vy -= 60 * dt; else { p.vy += 30 * dt; p.rot += dt * 6; } }
    if (p.k === 'coin' && p.t >= p.life) { g.hudCoinBump = 1; if (Math.random() < .5) Audio.sfx.coin(); }
  }
  g.parts = g.parts.filter(p => p.t < p.life);
  for (const f of g.floats) f.t += dt; g.floats = g.floats.filter(f => f.t < 1.3);
  g.hudCoinBump = Math.max(0, g.hudCoinBump - dt * 4);
  if (g.banner) { g.banner.t += dt; if (g.banner.t > 2.2) g.banner = null; }
  g.shake = Math.max(0, g.shake - dt);
  // fin del nivel
  if (!g.over && g.time <= 0) { g.time = 0; endLevel(); }
  if (!g.over && g.time < 10 && Math.ceil(g.time) !== g.lastTick) { g.lastTick = Math.ceil(g.time); Audio.sfx.tap(); }
}

/* ---------------- Fondo (cacheado) ---------------- */
let bgCache = null, bgKey = '';
function txt(c, s, x, y, size, col, stroke = '#3b2310', sw = 0, align = 'center', weight = 700) {
  c.font = `${weight} ${size}px ${FONT}`; c.textAlign = align; c.textBaseline = 'middle';
  if (sw) { c.lineWidth = sw; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); }
  c.fillStyle = col; c.fillText(s, x, y);
}
function drawWheat(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f2c230'; c.strokeStyle = '#8a5a00'; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(0, 28); c.lineTo(0, -10); c.lineWidth = 3; c.strokeStyle = '#f2c230'; c.stroke(); c.lineWidth = 1.5; c.strokeStyle = '#8a5a00';
  const gr = (gx, gy, r) => { c.save(); c.translate(gx, gy); c.rotate(r); c.beginPath(); c.ellipse(0, 0, 4, 8, 0, 0, 7); c.fill(); c.stroke(); c.restore(); };
  gr(0, -20, 0); gr(-7, -9, -.6); gr(7, -9, .6); gr(-7, 3, -.7); gr(7, 3, .7); gr(-7, 15, -.8); gr(7, 15, .8); c.restore(); }
function buildBg() {
  const key = [H, save.upg.decor, cv.width].join('|'); if (bgCache && bgKey === key) return bgCache; bgKey = key;
  const b = document.createElement('canvas'); b.width = cv.width; b.height = cv.height; const c = b.getContext('2d');
  const sc = cv.width / W; c.scale(sc, sc);
  const dec = save.upg.decor;
  // pared
  let gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#f7dcae'); gr.addColorStop(1, '#eab57a'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(160,90,30,.07)'; for (let i = 0; i < 160; i++) { c.beginPath(); c.arc((i * 97) % W, (i * 211) % H, 3 + (i % 5), 0, 7); c.fill(); }
  // toldo
  for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#fff4d6' : '#1f7a48'; c.fillRect(i * 45, 0, 45, 72); }
  for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#fff4d6' : '#1f7a48'; c.beginPath(); c.arc(i * 45 + 22.5, 72, 22.5, 0, Math.PI); c.fill(); }
  c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, 0, W, 72);
  // estante
  const sx = 12, sy = L.shelfTop - 8, sw = W - 24, sh = 3 * L.rowH + 16;
  c.fillStyle = '#7a4a24'; rr(c, sx, sy, sw, sh, 10); c.fill(); ol(c, '#3b2310', 4);
  c.fillStyle = '#5a3418'; c.fillRect(sx + 10, sy + 8, sw - 20, sh - 16);
  for (let r = 0; r < 3; r++) { const py = L.shelfTop + (r + 1) * L.rowH - 14;
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(sx + 10, py - 18, sw - 20, 18);
    c.fillStyle = '#c98b4a'; c.fillRect(sx + 4, py, sw - 8, 12); c.fillStyle = '#e0a868'; c.fillRect(sx + 4, py, sw - 8, 4); c.strokeStyle = '#3b2310'; c.lineWidth = 2.5; c.strokeRect(sx + 4, py, sw - 8, 12); }
  // decoración: papel picado
  const ppY = L.gapTop + 6;
  if (dec >= 1) for (let row = 0; row < (H > 1050 ? 2 : 1); row++) { const y0 = ppY + row * 70; c.strokeStyle = '#3b2310'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, y0); c.quadraticCurveTo(W / 2, y0 + 16, W, y0); c.stroke();
    const cols = ['#ff4fa0', '#ffd23a', '#3ac0ff', '#7ee04f', '#ff8a3a', '#b46bff'];
    for (let i = 0; i < 11; i++) { const x = 10 + i * 48, yy = y0 + 16 * (1 - Math.pow((x - W / 2) / (W / 2), 2)) * .9; c.fillStyle = cols[(i + row) % 6]; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 38, yy); c.lineTo(x + 38, yy + 30); for (let k = 0; k < 5; k++) c.lineTo(x + 38 - k * 9.5 - 4.75, yy + (k % 2 ? 30 : 36)); c.lineTo(x, yy + 30); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(x + 19, yy + 15, 5, 0, 7); c.fill(); c.fillRect(x + 7, yy + 8, 5, 5); c.fillRect(x + 26, yy + 8, 5, 5); } }
  // letrero en el hueco
  if (L.gapH > 120) { const cy = L.gapTop + L.gapH / 2 + (dec >= 1 ? 22 : 0); const w = 360, h = 86;
    c.fillStyle = dec >= 5 ? '#14532f' : '#1f6b42'; rr(c, W / 2 - w / 2, cy - h / 2, w, h, 14); c.fill(); c.lineWidth = 6; c.strokeStyle = dec >= 5 ? '#ffd23a' : '#c99a2a'; c.stroke();
    drawWheat(c, W / 2 - 130, cy, 1.2); txt(c, 'Tienda Loca', W / 2 + 18, cy + 2, 46, '#f2c230', '#5a3a00', 5); }
  else if (L.gapH > 40) { const cy = L.gapTop + L.gapH / 2; txt(c, 'Tienda Loca', W / 2, cy, 30, '#1f6b42', '#fff4d6', 5); }
  // pizarrón de oferta
  if (dec >= 4) { const bx = W - 118, by = L.headY - 150; c.fillStyle = '#2b2b2b'; rr(c, bx, by, 96, 70, 8); c.fill(); c.lineWidth = 5; c.strokeStyle = '#a8703a'; c.stroke();
    txt(c, '¡OFERTA!', bx + 48, by + 20, 16, '#fff'); txt(c, '2x$30', bx + 48, by + 46, 24, '#ffd23a'); }
  // mostrador
  const ct = L.counterTop;
  c.fillStyle = '#b87838'; c.fillRect(0, ct, W, 22); c.fillStyle = '#d8995a'; c.fillRect(0, ct, W, 7); c.fillStyle = '#3b2310'; c.fillRect(0, ct + 22, W, 3);
  gr = c.createLinearGradient(0, ct + 25, 0, L.barTop - 28); gr.addColorStop(0, '#237a48'); gr.addColorStop(1, '#17583a'); c.fillStyle = gr; c.fillRect(0, ct + 25, W, L.barTop - 28 - ct - 25);
  const mid = (ct + 25 + L.barTop - 28) / 2;
  c.strokeStyle = dec >= 5 ? '#ffd23a' : '#c99a2a'; c.lineWidth = 4; c.strokeRect(16, mid - 32, W - 32, 64);
  drawWheat(c, W / 2 - 128, mid, 1.0); txt(c, 'Espiga Market', W / 2 + 16, mid + 2, 38, '#f2c230', '#0e3a22', 5);
  // talavera
  const ty = L.barTop - 28; for (let i = 0; i < 20; i++) { const x = i * 28; c.fillStyle = '#fbf6ea'; c.fillRect(x, ty, 28, 28); c.strokeStyle = '#2a5aa8'; c.lineWidth = 1; c.strokeRect(x, ty, 28, 28);
    c.fillStyle = i % 2 ? '#2a5aa8' : '#e8a020'; c.beginPath(); c.moveTo(x + 14, ty + 3); c.lineTo(x + 25, ty + 14); c.lineTo(x + 14, ty + 25); c.lineTo(x + 3, ty + 14); c.closePath(); c.fill();
    c.fillStyle = '#fbf6ea'; c.beginPath(); c.arc(x + 14, ty + 14, 4, 0, 7); c.fill(); }
  // piso / barra inferior
  for (let yy = L.barTop; yy < H; yy += 40) for (let x = 0; x < W; x += 40) { c.fillStyle = ((x + yy) / 40) % 2 ? '#c8643a' : '#b9552f'; c.fillRect(x, yy, 40, 40); }
  c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, L.barTop, W, H - L.barTop);
  c.fillStyle = 'rgba(255,244,214,.12)'; rr(c, 10, L.barTop + 16, 368, 92, 18); c.fill();
  // plantas
  if (dec >= 2) [[22, L.counterTop - 4], [W - 22, L.counterTop - 4]].forEach(([x, y]) => { c.fillStyle = '#c0582a'; c.beginPath(); c.moveTo(x - 18, y - 30); c.lineTo(x + 18, y - 30); c.lineTo(x + 13, y); c.lineTo(x - 13, y); c.fill(); ol(c);
    c.fillStyle = '#3f9a3a'; for (let k = -2; k <= 2; k++) { c.beginPath(); c.ellipse(x + k * 8, y - 50 - Math.abs(k) * -4, 7, 22, k * .35, 0, 7); c.fill(); ol(c, '#1f4a1a', 2); } });
  bgCache = b; return b;
}

/* ---------------- Dibujo por cuadro ---------------- */
function drawShelf(c, time) {
  const g = G;
  for (let i = 0; i < 12; i++) {
    const r = cellRect(i), s = g && g.shelf[i];
    if (!s) { // frasco decorativo
      c.globalAlpha = .55; c.fillStyle = ['#c9a36a', '#a8d0c0', '#d8b0c8'][i % 3]; rr(c, r.cx - 18, r.cy - 10, 36, 40, 8); c.fill(); ol(c, '#3b2310', 2.5);
      c.fillStyle = '#8a5a32'; c.fillRect(r.cx - 20, r.cy - 16, 40, 8); c.globalAlpha = 1; continue; }
    const empty = g.d.restock && s.stock <= 0;
    const sz = 76 * L.pscale * (1 + s.bump * .12);
    if (!empty) {
      if (g.d.restock && s.stock > 1) { c.globalAlpha = .55; c.drawImage(icon(s.id, 128), r.cx - sz / 2 + 14, r.cy - sz / 2 - 4, sz * .85, sz * .85); c.globalAlpha = 1; }
      c.drawImage(icon(s.id, 128), r.cx - sz / 2, r.cy - sz / 2 + 2, sz, sz);
    } else if (s.restock <= 0) {
      const p = .5 + .5 * Math.sin(time * 6);
      c.fillStyle = `rgba(255,${180 + p * 60 | 0},40,.95)`; rr(c, r.cx - 50, r.cy - 18, 100, 38, 12); c.fill(); ol(c);
      txt(c, t('restock'), r.cx, r.cy + 1, 19, '#4a2b00');
      c.globalAlpha = .25; c.drawImage(icon(s.id, 128), r.cx - 34, r.cy - 54, 40, 40); c.globalAlpha = 1;
    }
    if (s.restock > 0) { const f = 1 - s.restock / U.restockTime(); c.drawImage(icon(s.id, 128), r.cx - 30, r.cy - 30, 60, 60);
      c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.moveTo(r.cx, r.cy); c.arc(r.cx, r.cy, 34, -Math.PI / 2 + f * Math.PI * 2, Math.PI * 1.5); c.fill(); }
    if (g.d.restock && !empty) { c.fillStyle = s.stock <= 1 ? '#e23a3a' : '#1f6b42'; c.beginPath(); c.arc(r.x + r.w - 22, r.y + r.h - 34, 13, 0, 7); c.fill(); ol(c, '#fff', 2.5); txt(c, String(s.stock), r.x + r.w - 22, r.y + r.h - 33, 15, '#fff'); }
  }
}
function bubbleGeom(c) {
  const n = c.order.length, small = G.slots.length >= 5;
  const is = small ? 37 : 44, cols = n <= 2 ? n : 2, rows = Math.ceil(n / cols);
  let w = cols * (is + 4) + 14, h = rows * (is + 4) + 22; if (c.state === 'pay') { w = Math.max(w, 78); h = Math.max(h, 80); }
  const x = clamp(c.x - w / 2, 4, W - w - 4), y = L.headY - 98 - h;
  return { x, y, w, h, is, cols };
}
function drawCustomer(c, time) {
  const mood = custMood(c); const walkB = c.walk ? Math.abs(Math.sin(c.walk * 12)) * 8 : 0;
  const shake = c.shakeT > 0 ? Math.sin(c.shakeT * 60) * 6 : 0;
  const breathe = Math.sin(time * 2.4 + c.id) * 2;
  const hy = L.headY + (1 - c.look.scale) * 60 - walkB - c.hop * 18 + breathe;
  drawPerson(ctx, c.look, c.x + shake, hy, mood, time + c.id, c.blinkT < 0);
  if (mood === 'angry' && c.state !== 'leave') { const p = (time * 1.5 + c.id) % 1; ctx.globalAlpha = 1 - p; ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(c.x + 34, hy - 46 - p * 30, 6 + p * 8, 0, 7); ctx.arc(c.x - 34, hy - 46 - p * 30, 6 + p * 8, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  if (c.type === 'vip' && c.state !== 'leave') { ctx.fillStyle = '#ffd23a'; for (let k = 0; k < 3; k++) { const a = time * 2 + k * 2.1; star(ctx, c.x + Math.cos(a) * 48, hy - 20 + Math.sin(a) * 20, 5); } }
}
function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } c.closePath(); c.fill(); }
function drawBubble(c, time) {
  if (c.state === 'leave' || c.state === 'enter') return;
  const b = bubbleGeom(c); const f = clamp(c.pat / c.maxPat, 0, 1);
  const pulse = f < .28 ? 1 + Math.sin(time * 14) * .04 : 1;
  ctx.save(); ctx.translate(b.x + b.w / 2, b.y + b.h); ctx.scale(pulse, pulse); ctx.translate(-(b.x + b.w / 2), -(b.y + b.h));
  ctx.fillStyle = c.state === 'pay' ? '#fff6c2' : '#fff'; rr(ctx, b.x, b.y, b.w, b.h, 14); ctx.fill();
  ctx.beginPath(); ctx.moveTo(c.x - 9, b.y + b.h - 1); ctx.lineTo(c.x, b.y + b.h + 13); ctx.lineTo(c.x + 9, b.y + b.h - 1); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = c.type === 'vip' ? '#d4a000' : '#3b2310'; rr(ctx, b.x, b.y, b.w, b.h, 14); ctx.stroke();
  if (c.state === 'pay') {
    const amt = '$' + Math.round(orderValue(c) * TYPES[c.type].pay * G.d.priceMult);
    const bob = Math.sin(time * 6) * 2;
    const cyy = b.y + (b.h - 30) / 2 + 4 + bob, rr3 = Math.min(18, (b.h - 30) / 2);
    ctx.fillStyle = '#f6c21a'; ctx.beginPath(); ctx.arc(b.x + b.w / 2, cyy, rr3, 0, 7); ctx.fill(); ol(ctx, '#a86f00', 3);
    txt(ctx, '$', b.x + b.w / 2, cyy + 1, rr3 * 1.1, '#a86f00');
    txt(ctx, amt, b.x + b.w / 2, b.y + b.h - 22, 16, '#1f6b42');
  } else {
    c.order.forEach((id, k) => { const col = k % b.cols, row = Math.floor(k / b.cols);
      const ix = b.x + 7 + col * (b.is + 4), iy = b.y + 6 + row * (b.is + 4);
      ctx.globalAlpha = c.got[k] ? .3 : 1; ctx.drawImage(icon(id, 96), ix, iy, b.is, b.is); ctx.globalAlpha = 1;
      if (c.got[k]) { ctx.strokeStyle = '#2fae5a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ix + 10, iy + b.is / 2); ctx.lineTo(ix + b.is / 2 - 2, iy + b.is - 10); ctx.lineTo(ix + b.is - 6, iy + 8); ctx.stroke(); } });
  }
  // paciencia
  const px = b.x + 8, pw = b.w - 16, py = b.y + b.h - 12;
  ctx.fillStyle = '#e8dcc0'; rr(ctx, px, py, pw, 7, 3.5); ctx.fill();
  ctx.fillStyle = f > .55 ? '#3ac05a' : f > .28 ? '#f2b318' : '#e8342a'; rr(ctx, px, py, Math.max(7, pw * f), 7, 3.5); ctx.fill();
  if (c.type === 'vip') { ctx.fillStyle = '#ffd23a'; star(ctx, b.x + 4, b.y + 4, 11); ol(ctx, '#a86f00', 2); }
  ctx.restore();
}
function drawRegister(time) {
  const g = G, x = L.regX, y = L.regY, bump = (g.regBump || 0);
  const has = g.queue.length > 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(1 + bump * .06, 1 - bump * .04);
  if (has && !g.charging) { const p = .5 + .5 * Math.sin(time * 7); ctx.fillStyle = `rgba(255,220,60,${.25 + p * .35})`; ctx.beginPath(); ctx.ellipse(0, 4, 82, 60, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#3a3f48'; rr(ctx, -62, -6, 124, 56, 10); ctx.fill(); ol(ctx);
  ctx.fillStyle = '#2a2e35'; rr(ctx, -54, 22, 108, 22, 5); ctx.fill(); ctx.fillStyle = '#c99a2a'; ctx.fillRect(-12, 30, 24, 5);
  ctx.fillStyle = '#4a505a'; ctx.beginPath(); ctx.moveTo(-50, -6); ctx.lineTo(-40, -48); ctx.lineTo(40, -48); ctx.lineTo(50, -6); ctx.closePath(); ctx.fill(); ol(ctx);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { ctx.fillStyle = (r + k) % 3 ? '#d8dde4' : '#f2c230'; rr(ctx, -34 + k * 18, -30 + r * 12, 13, 8, 2); ctx.fill(); }
  ctx.fillStyle = '#123a24'; rr(ctx, -40, -80, 80, 32, 6); ctx.fill(); ol(ctx);
  const label = g.charging ? '…' : has ? '$' + Math.round(orderValue(g.queue[0]) * TYPES[g.queue[0].type].pay * g.d.priceMult) : '$0';
  txt(ctx, label, 0, -63, 20, has ? '#7dff9a' : '#3a8a5a');
  if (g.queue.length) { ctx.fillStyle = '#e8342a'; ctx.beginPath(); ctx.arc(52, -72, 15, 0, 7); ctx.fill(); ol(ctx, '#fff', 3); txt(ctx, String(g.queue.length), 52, -71, 17, '#fff'); }
  if (g.charging) { const f = g.charging.t / g.charging.dur; ctx.strokeStyle = '#7dff9a'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 8, 70, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); ctx.stroke(); }
  ctx.restore();
}
function drawTray(time) {
  const g = G, cap = U.tray(); const sh = g.trayShake > 0 ? Math.sin(g.trayShake * 50) * 5 : 0;
  for (let i = 0; i < cap; i++) { const p = trayPos(i); ctx.fillStyle = 'rgba(255,244,214,.22)'; ctx.beginPath(); ctx.arc(p.x + sh, p.y, 29, 0, 7); ctx.fill(); ctx.setLineDash([5, 5]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,244,214,.6)'; ctx.stroke(); ctx.setLineDash([]); }
  g.tray.forEach((it, i) => { if (g.drag && g.drag.from === 'tray' && g.drag.i === i && g.drag.moved) return;
    const p = trayPos(i), e = easeOut(it.t); const x = lerp(it.from.cx, p.x, e) + sh, y = lerp(it.from.cy, p.y, e) - Math.sin(e * Math.PI) * 60;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 29, 0, 7); ctx.fill(); ol(ctx, '#3b2310', 3);
    ctx.drawImage(icon(it.id, 96), x - 25, y - 25, 50, 50); });
  if (!g.tray.length && g.n <= 2) txt(ctx, save.lang === 'es' ? 'charola' : 'tray', 46 + (cap - 1) * 33, L.trayY + 44, 14, 'rgba(255,244,214,.6)');
}
function drawHUD(time) {
  const g = G;
  // nivel
  ctx.fillStyle = g.d.boss ? '#b9342b' : '#1f6b42'; rr(ctx, 10, 10, 104, 42, 21); ctx.fill(); ol(ctx, '#f2c230', 3);
  drawWheat(ctx, 30, 31, .55); txt(ctx, t('lv') + ' ' + g.n, 72, 32, 21, '#fff');
  // tiempo
  const low = g.time < 10; ctx.fillStyle = '#1f2a22'; rr(ctx, 122, 10, 170, 42, 21); ctx.fill(); ol(ctx, '#f2c230', 3);
  const f = clamp(g.time / g.d.dur, 0, 1); ctx.fillStyle = low ? (Math.sin(time * 12) > 0 ? '#ff4a3a' : '#c92a1a') : '#3ac05a'; rr(ctx, 160, 20, 124 * f + 1, 22, 11); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(141, 31, 13, 0, 7); ctx.fill(); ol(ctx, '#3b2310', 2.5); ctx.strokeStyle = '#3b2310'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(141, 31); ctx.lineTo(141, 23); ctx.moveTo(141, 31); ctx.lineTo(147, 34); ctx.stroke();
  const s = Math.ceil(g.time); txt(ctx, Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), 222, 32, 21, '#fff', '#12301e', 4);
  // monedas
  const cb = 1 + g.hudCoinBump * .12; ctx.save(); ctx.translate(386, 31); ctx.scale(cb, cb);
  ctx.fillStyle = '#1f2a22'; rr(ctx, -86, -21, 172, 42, 21); ctx.fill(); ol(ctx, '#f2c230', 3);
  ctx.fillStyle = '#f6c21a'; ctx.beginPath(); ctx.arc(-64, 0, 14, 0, 7); ctx.fill(); ol(ctx, '#a86f00', 3); txt(ctx, '$', -64, 1, 16, '#a86f00');
  txt(ctx, String(g.coins), -12, 1, 22, '#fff', '#12301e', 4); txt(ctx, '/' + g.d.target, 46, 3, 15, '#f2c230');
  ctx.restore();
  // pausa
  ctx.fillStyle = '#fff4d6'; ctx.beginPath(); ctx.arc(504, 31, 22, 0, 7); ctx.fill(); ol(ctx, '#3b2310', 3); ctx.fillStyle = '#1f6b42'; ctx.fillRect(496, 22, 6, 18); ctx.fillRect(507, 22, 6, 18);
  // progreso de estrellas
  const st = g.d.stars, mx = st[2] * 1.08, bx = 30, bw = 470, by = 60;
  ctx.fillStyle = 'rgba(0,0,0,.4)'; rr(ctx, bx, by, bw, 12, 6); ctx.fill();
  const pf = clamp(g.coins / mx, 0, 1); const pg = ctx.createLinearGradient(bx, 0, bx + bw, 0); pg.addColorStop(0, '#ffe066'); pg.addColorStop(1, '#ff9a2a');
  ctx.fillStyle = pg; rr(ctx, bx, by, Math.max(12, bw * pf), 12, 6); ctx.fill();
  st.forEach((v, i) => { const x = bx + bw * v / mx, on = g.coins >= v; ctx.fillStyle = on ? '#ffd23a' : '#9a8a6a'; star(ctx, x, by + 6, 14); ol(ctx, on ? '#a86f00' : '#5a4a3a', 2.5); });
}
function drawParts() {
  for (const p of G.parts) { const f = clamp(p.t / p.life, 0, 1); if (p.t < 0) continue;
    if (p.k === 'puff') { ctx.globalAlpha = 1 - f; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + f), 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    else if (p.k === 'conf') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = 1 - f * f; ctx.fillStyle = p.col; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); ctx.globalAlpha = 1; }
    else if (p.k === 'coin') { const e = f * f; const x = (1 - e) * (1 - e) * p.sx + 2 * (1 - e) * e * p.cx + e * e * 322, y = (1 - e) * (1 - e) * p.sy + 2 * (1 - e) * e * p.cy + e * e * 31;
      ctx.fillStyle = '#f6c21a'; ctx.beginPath(); ctx.ellipse(x, y, 11 * Math.abs(Math.cos(p.t * 12)) + 2, 11, 0, 0, 7); ctx.fill(); ol(ctx, '#a86f00', 2.5); }
    else if (p.k === 'item') { const e = easeOut(f); ctx.drawImage(icon(p.id, 96), lerp(p.sx, p.tx, e) - 22, lerp(p.sy, p.ty, e) - 22 - Math.sin(e * Math.PI) * 50, 44, 44); }
  }
  for (const fl of G.floats) { if (fl.t < 0) continue; const f = fl.t / 1.3; const sc = fl.big ? 1 + Math.max(0, .4 - fl.t) * 1.5 : 1;
    ctx.globalAlpha = f > .7 ? (1 - f) / .3 : 1; ctx.save(); ctx.translate(fl.x, fl.y - f * 50); ctx.scale(sc, sc);
    txt(ctx, fl.text, 0, 0, fl.size, fl.col, '#3b2310', Math.max(4, fl.size / 6)); ctx.restore(); ctx.globalAlpha = 1; }
}
function drawBanner() {
  const b = G.banner; if (!b) return; const f = b.t / 2.2; const sx = f < .15 ? lerp(-W, 0, easeOut(f / .15)) : f > .85 ? lerp(0, W, (f - .85) / .15) : 0;
  const y = L.gapTop + Math.max(60, L.gapH / 2);
  ctx.save(); ctx.translate(sx, 0); ctx.fillStyle = b.col; ctx.beginPath(); ctx.moveTo(0, y - 40); ctx.lineTo(W, y - 50); ctx.lineTo(W, y + 34); ctx.lineTo(0, y + 44); ctx.closePath(); ctx.fill(); ol(ctx, '#fff', 4);
  txt(ctx, b.text, W / 2, y - 2, 48, '#fff', '#3b2310', 8); ctx.restore();
}
function drawTutorial(time) {
  const tu = G.tut; if (!tu) return; let tx, ty, msg;
  const c = G.customers[0];
  if (tu.step === 0) { const r = cellRect(0); tx = r.cx; ty = r.cy; msg = t('tut1'); }
  else if (tu.step === 1) { if (!c || c.state !== 'wait') return; tx = c.x; ty = L.headY + 20; msg = t('tut2'); }
  else if (tu.step === 2) { tx = L.regX; ty = L.regY - 20; msg = t('tut3'); }
  else { msg = t('tut4'); }
  if (tx !== undefined) { const p = (time * 1.6) % 1; ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(tx, ty, 30 + p * 30, 0, 7); ctx.stroke();
    const by = Math.sin(time * 6) * 8; ctx.save(); ctx.translate(tx + 22, ty + 22 + by); ctx.rotate(-.5);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, 22, 18, 22, 0, 0, 7); ctx.fill(); ol(ctx); rr(ctx, -7, -26, 14, 40, 7); ctx.fill(); ol(ctx); ctx.restore(); }
  const my = L.gapTop + 34;
  ctx.font = `700 22px ${FONT}`; const w = Math.min(W - 30, ctx.measureText(msg).width + 40);
  ctx.fillStyle = 'rgba(20,50,30,.92)'; rr(ctx, W / 2 - w / 2, my - 26, w, 52, 16); ctx.fill(); ol(ctx, '#f2c230', 3); txt(ctx, msg, W / 2, my + 1, 22, '#fff');
}
function render(time) {
  const sc = cv.width / W; ctx.setTransform(sc, 0, 0, sc, 0, 0);
  ctx.drawImage(buildBg(), 0, 0, W, H);
  if (!G) { drawIdle(time); return; }
  drawShelf(ctx, time);
  if (G.thief) drawThief(ctx, G.thief.x, G.thief.y, G.thief.prog, time);
  // clientes (detrás del mostrador)
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, L.counterTop + 2); ctx.clip();
  const cs = G.customers.slice().sort((a, b) => a.id - b.id); for (const c of cs) drawCustomer(c, time);
  ctx.restore();
  // luces (decoración 3)
  if (save.upg.decor >= 3) drawLights(time);
  for (const c of cs) drawBubble(c, time);
  drawRegister(time); drawTray(time); drawHUD(time); drawParts(); drawBanner(); drawTutorial(time);
  if (G.drag && G.drag.moved) { ctx.globalAlpha = .9; ctx.drawImage(icon(G.drag.id, 128), G.drag.x - 34, G.drag.y - 44, 68, 68); ctx.globalAlpha = 1; }
  if (G.rushLeft > 0) { ctx.fillStyle = `rgba(255,120,40,${.08 + .05 * Math.sin(time * 8)})`; ctx.fillRect(0, 0, W, H); }
}
function drawLights(time) { const y0 = L.shelfTop + 3 * L.rowH + 4; ctx.strokeStyle = '#3b2310'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, y0); ctx.quadraticCurveTo(W / 2, y0 + 24, W, y0); ctx.stroke();
  const cols = ['#ffd23a', '#ff4fa0', '#3ac0ff', '#7ee04f'];
  for (let i = 0; i < 14; i++) { const x = 18 + i * 37, yy = y0 + 24 * (1 - Math.pow((x - W / 2) / (W / 2), 2)) * .5 + 6; const on = (Math.floor(time * 3) + i) % 3 !== 0;
    ctx.fillStyle = on ? cols[i % 4] : '#777'; ctx.globalAlpha = on ? 1 : .6; ctx.beginPath(); ctx.ellipse(x, yy, 5, 7, 0, 0, 7); ctx.fill();
    if (on) { ctx.globalAlpha = .25; ctx.beginPath(); ctx.arc(x, yy, 13, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; } }
// Escena del menú: clientes de adorno
const idle = { people: [] };
function drawIdle(time) {
  if (!idle.people.length) { [-1, 0, 1].forEach((k, i) => idle.people.push({ look: makeLook(['abuela', 'mariachi', 'nino'][i]), x: W / 2 + k * 160 })); }
  for (let i = 0; i < 12; i++) { const r = cellRect(i), id = PRODUCTS[i].id; const z = 76 * L.pscale; ctx.drawImage(icon(id, 128), r.cx - z / 2, r.cy - z / 2, z, z); }
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, L.counterTop + 2); ctx.clip();
  idle.people.forEach((p, i) => drawPerson(ctx, p.look, p.x, L.headY + (1 - p.look.scale) * 60 + Math.sin(time * 2 + i) * 4, 'happy', time + i, ((time + i * 1.3) % 4) < .12));
  ctx.restore();
}

/* ---------------- Entrada ---------------- */
function toLogical(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
function hitCustomer(x, y) {
  for (const c of G.customers) { if (c.state !== 'wait' && c.state !== 'pay') continue; const b = bubbleGeom(c);
    if (Math.abs(x - c.x) < 52 && y > b.y && y < L.counterTop + 10) return c; }
  return null;
}
function hitShelf(x, y) { for (let i = 0; i < G.shelf.length; i++) { const r = cellRect(i); if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return i; } return -1; }
function hitTray(x, y) { for (let i = 0; i < G.tray.length; i++) { const p = trayPos(i); if (Math.hypot(x - p.x, y - p.y) < 34) return i; } return -1; }
cv.addEventListener('pointerdown', (e) => {
  Audio.init(); if (screen !== 'play' || !G || G.over) return; e.preventDefault();
  const { x, y } = toLogical(e);
  if (Math.hypot(x - 504, y - 31) < 32) { pauseGame(); return; }
  if (G.thief && Math.hypot(x - G.thief.x, y - G.thief.y) < 56) { scareThief(); return; }
  if (Math.abs(x - L.regX) < 75 && y > L.regY - 95 && y < L.regY + 60) { tapRegister(); return; }
  const ti = hitTray(x, y); if (ti >= 0) { G.drag = { from: 'tray', i: ti, id: G.tray[ti].id, x, y, sx: x, sy: y, moved: false }; return; }
  const si = hitShelf(x, y); if (si >= 0) { const s = G.shelf[si];
    if ((G.d.restock && s.stock <= 0) || s.restock > 0) { shelfTake(si); return; }
    G.drag = { from: 'shelf', i: si, id: s.id, x, y, sx: x, sy: y, moved: false }; return; }
  const c = hitCustomer(x, y); if (c) serveCustomer(c);
});
window.addEventListener('pointermove', (e) => { if (!G || !G.drag) return; const { x, y } = toLogical(e); const d = G.drag; d.x = x; d.y = y; if (Math.hypot(x - d.sx, y - d.sy) > 14) d.moved = true; });
window.addEventListener('pointerup', (e) => {
  if (!G || !G.drag) return; const d = G.drag; G.drag = null; if (screen !== 'play') return;
  const { x, y } = toLogical(e);
  if (!d.moved) { if (d.from === 'shelf') shelfTake(d.i); else { trayReturn(d.i); if (G.tut) {} } return; }
  const c = hitCustomer(x, y);
  if (c && c.state === 'wait') {
    if (d.from === 'shelf') { const s = G.shelf[d.i]; if (giveTo(c, d.id)) { if (G.d.restock) s.stock--; s.bump = 1; Audio.sfx.serve(); c.hop = 1; checkDone(c); if (G.tut && G.tut.step < 2 && c.state === 'pay') G.tut.step = 2; } else { c.shakeT = .35; Audio.sfx.nope(); } }
    else { if (giveTo(c, d.id)) { G.tray.splice(d.i, 1); Audio.sfx.serve(); c.hop = 1; checkDone(c); } else { c.shakeT = .35; Audio.sfx.nope(); } }
    return;
  }
  if (d.from === 'shelf' && y > L.barTop) shelfTake(d.i);
});
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'p') { if (screen === 'play') pauseGame(); else if (screen === 'pause') resumeGame(); } });

/* ---------------- Pantallas (DOM) ---------------- */
const SCR = ['menu', 'levels', 'intro', 'pause', 'win', 'lose', 'shop'];
function show(name) { screen = name; SCR.forEach(s => $(s).classList.toggle('on', s === name)); if (name === 'menu') G = null; refreshTexts(); }
let toastT = null;
function toast(msg) { const el = $('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 1600); }
let gToastT = 0; function toastGame(m) { const n = performance.now(); if (n - gToastT > 1200) { gToastT = n; toast(m); } }
function refreshTexts() {
  document.documentElement.lang = save.lang;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  ['bSfx', 'pSfx'].forEach(id => { $(id).textContent = '🔊 ' + t('sfx'); $(id).classList.toggle('off', !save.sfx); });
  ['bMusic', 'pMusic'].forEach(id => { $(id).textContent = '♪ ' + t('music'); $(id).classList.toggle('off', !save.music); });
  ['bLang', 'pLang'].forEach(id => $(id).innerHTML = save.lang === 'es' ? '<b>ES</b> / en' : 'es / <b>EN</b>');
  const next = Math.min(save.unlocked, MAXLV);
  $('playSub').textContent = t('playSub') + ' ' + next; $('mWallet').textContent = save.wallet;
}
function toggleLang() { save.lang = save.lang === 'es' ? 'en' : 'es'; persist(); refreshTexts(); if (screen === 'shop') buildShop(); if (screen === 'levels') buildLevels(); }
function toggleSfx() { save.sfx = !save.sfx; persist(); Audio.init(); Audio.applyVol(); refreshTexts(); }
function toggleMusic() { save.music = !save.music; persist(); Audio.init(); Audio.applyVol(); Audio.music(save.music && (screen === 'play' || screen === 'menu'), false); refreshTexts(); }
$('bLang').onclick = $('pLang').onclick = () => { Audio.sfx.tap(); toggleLang(); };
$('bSfx').onclick = $('pSfx').onclick = toggleSfx; $('bMusic').onclick = $('pMusic').onclick = toggleMusic;
document.addEventListener('click', (e) => { if (e.target.closest('button')) { Audio.init(); Audio.sfx.tap(); } }, true);
$('bPlay').onclick = () => { Audio.music(save.music); openIntro(Math.min(save.unlocked, MAXLV)); };
$('bLevels').onclick = () => { buildLevels(); show('levels'); };
$('bShop').onclick = () => { lastScreenBeforeShop = 'menu'; buildShop(); show('shop'); };
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => show('menu'));
document.querySelectorAll('[data-back-menu]').forEach(b => b.onclick = () => { TiendaAds.gameplayStop(); show('menu'); Audio.music(save.music); });

function buildLevels() {
  const gEl = $('lvGrid'); gEl.innerHTML = ''; let tot = 0;
  for (let n = 1; n <= MAXLV; n++) { const st = save.stars[n] || 0; tot += st; const b = document.createElement('button'); const lock = n > save.unlocked;
    b.className = 'lv' + (n % 10 === 0 ? ' boss' : '') + (lock ? ' lock' : '') + (n === save.unlocked ? ' cur' : '');
    b.innerHTML = (lock ? '🔒' : n) + `<span class="s">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span>`;
    b.onclick = () => { if (lock) { toast(t('lockedLv')); return; } Audio.music(save.music); openIntro(n); }; gEl.appendChild(b); }
  $('starTotal').textContent = tot + '/' + MAXLV * 3;
}
function iconCanvas(drawFn) { const c = document.createElement('canvas'); c.width = c.height = 104; const g = c.getContext('2d'); drawFn(g); return c; }
function personIcon(type) { return iconCanvas(g => { g.translate(52, 50); g.scale(.62, .62); drawPerson(g, makeLook(type), 0, 0, 'happy', 0, false); }); }
let pendingLevel = 1;
function openIntro(n) {
  pendingLevel = n; const d = levelDef(n);
  $('inTitle').textContent = (d.boss ? '★ ' : '') + t('level') + ' ' + n + (d.boss ? ' ★' : '');
  $('inTitle').classList.toggle('red', d.boss);
  $('inGoal').textContent = d.target; $('inTime').textContent = d.dur + ' s';
  $('inStars').innerHTML = d.stars.map((s, i) => `<span>${'<i class="star on"></i>'.repeat(i + 1)} ${s}</span>`).join('');
  const box = $('inNew'); box.innerHTML = '';
  (INTROS[n] || []).forEach(k => { const el = document.createElement('div'); el.className = 'nb'; let cnv, title, desc;
    if (k.startsWith('p:')) { const id = k.slice(2); cnv = iconCanvas(g => { g.drawImage(icon(id, 104), 0, 0); }); title = t('n_prod'); desc = t('p_' + id) + ' · $' + PBY[id].p; }
    else if (TYPES[k]) { cnv = personIcon(k); title = t('n_' + k); desc = t('n_' + k + '_d'); }
    else if (k === 'thief') { cnv = iconCanvas(g => drawThief(g, 52, 50, 0, 0)); title = t('n_thief'); desc = t('n_thief_d'); }
    else if (k === 'how') { cnv = iconCanvas(g => { g.drawImage(icon('soda', 104), 0, 0); }); title = t('n_how'); desc = t('n_how_d'); }
    else { cnv = iconCanvas(g => { g.fillStyle = k === 'boss' ? '#e23a3a' : k === 'rush' ? '#ff8a3a' : '#ffd23a'; g.beginPath(); g.arc(52, 52, 44, 0, 7); g.fill(); txt(g, k === 'boss' ? '%' : k === 'rush' ? '!!' : '↻', 52, 55, 50, '#fff', '#3b2310', 6); });
      title = t('n_' + k); desc = t('n_' + k + '_d'); }
    el.appendChild(cnv); const tx = document.createElement('div'); tx.innerHTML = `<b></b><span></span>`; tx.querySelector('b').textContent = title; tx.querySelector('span').textContent = desc; el.appendChild(tx); box.appendChild(el); });
  show('intro');
}
$('bStart').onclick = () => startLevel(pendingLevel);
function startLevel(n) { newGame(n); show('play'); Audio.music(save.music, G.d.boss); TiendaAds.gameplayStart(); }
function pauseGame() { if (screen !== 'play') return; show('pause'); TiendaAds.gameplayStop(); }
function resumeGame() { show('play'); TiendaAds.gameplayStart(); lastT = performance.now(); }
$('bResume').onclick = resumeGame; $('bRestart').onclick = () => startLevel(G.n);

function setAdBtn(id, visible) { $(id).classList.toggle('hidden', !visible); $(id).disabled = false; }
function endLevel() {
  const g = G; g.over = true; TiendaAds.gameplayStop();
  // los que quedan se van
  g.customers.forEach(c => { if (c.state !== 'leave') leave(c, true); });
  const d = g.d;
  if (g.coins >= d.target) {
    const st = g.coins >= d.stars[2] ? 3 : g.coins >= d.stars[1] ? 2 : 1;
    save.stars[g.n] = Math.max(save.stars[g.n] || 0, st); if (g.n >= save.unlocked) save.unlocked = Math.min(MAXLV + 1, g.n + 1);
    save.wallet += g.coins; persist(); g.reward = g.coins;
    setTimeout(() => { show('win'); Audio.sfx.win(); TiendaAds.happyTime();
      const stars = $('winStars').children; for (let i = 0; i < 3; i++) { stars[i].className = 'star'; if (i < st) setTimeout(() => { stars[i].className = 'star on'; Audio.sfx.star(i); }, 350 + i * 300); }
      $('winTitle').textContent = g.n === MAXLV ? t('allDone') : t('levelDone');
      $('winCoins').textContent = g.coins; $('winServed').textContent = g.served; $('winCombo').textContent = 'x' + Math.max(1, g.bestCombo);
      $('bNext').classList.toggle('hidden', g.n >= MAXLV);
      setAdBtn('bDouble', TiendaAds.rewardedAvailable()); }, 700);
  } else {
    const kept = Math.floor(g.coins * .3); g.reward = kept; save.wallet += kept; persist();
    setTimeout(() => { show('lose'); Audio.sfx.lose(); $('loseMsg').textContent = t('loseMsg', { n: d.target - g.coins }); $('loseCoins').textContent = kept;
      setAdBtn('bRevive', !g.revived && TiendaAds.rewardedAvailable()); }, 700);
  }
}
async function watchAd() { $('adwait').classList.add('on'); Audio.music(false); const r = await TiendaAds.showRewarded(); $('adwait').classList.remove('on'); Audio.music(save.music); if (!r.ok) toast(t('noAd')); return r.ok; }
$('bDouble').onclick = async () => { $('bDouble').disabled = true; if (await watchAd()) { save.wallet += G.reward; persist(); $('winCoins').textContent = G.reward * 2; $('bDouble').classList.add('hidden'); Audio.sfx.kaching(); } else $('bDouble').disabled = false; };
$('bRevive').onclick = async () => { $('bRevive').disabled = true; if (await watchAd()) { save.wallet -= G.reward; persist(); G.over = false; G.revived = true; G.time = 15; show('play'); TiendaAds.gameplayStart(); } else $('bRevive').disabled = false; };
async function afterLevel(fn) { await TiendaAds.showInterstitial(); fn(); }
$('bNext').onclick = () => afterLevel(() => openIntro(Math.min(G.n + 1, MAXLV)));
$('bWinRetry').onclick = $('bRetry').onclick = () => afterLevel(() => startLevel(G.n));
$('bWinShop').onclick = $('bLoseShop').onclick = () => { lastScreenBeforeShop = G && G.coins >= G.d.target ? 'next' : 'retry'; buildShop(); show('shop'); };
$('bShopGo').onclick = () => { const g = G; if (lastScreenBeforeShop === 'menu' || !g) show('menu');
  else if (lastScreenBeforeShop === 'next') openIntro(Math.min(g.n + 1, MAXLV)); else openIntro(g.n); };

function upIcon(id) { return iconCanvas(g => { g.translate(52, 52);
  g.fillStyle = '#1f6b42'; g.beginPath(); g.arc(0, 0, 48, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = '#f2c230'; g.stroke();
  if (id === 'cajera') { g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 4, 26, 0, 7); g.fill(); ol(g); g.strokeStyle = '#3b2310'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, -12); g.moveTo(0, 4); g.lineTo(12, 10); g.stroke(); g.fillStyle = '#e23a3a'; g.fillRect(-6, -32, 12, 8); }
  if (id === 'charola') { g.fillStyle = '#c0c6cc'; g.beginPath(); g.ellipse(0, 14, 36, 12, 0, 0, 7); g.fill(); ol(g); g.drawImage(icon('soda', 60), -32, -26, 34, 34); g.drawImage(icon('pan', 60), -6, -24, 34, 34); }
  if (id === 'paciencia') { g.fillStyle = '#ffd23a'; g.beginPath(); g.ellipse(-8, 18, 12, 9, -.3, 0, 7); g.fill(); ol(g); g.fillRect(2, -24, 5, 42); g.beginPath(); g.moveTo(2, -24); g.quadraticCurveTo(26, -18, 20, 0); g.lineTo(18, -6); g.quadraticCurveTo(20, -14, 7, -14); g.fill(); }
  if (id === 'estante') { g.fillStyle = '#c98b4a'; g.fillRect(-32, -4, 64, 8); g.fillRect(-32, 22, 64, 8); ['soda', 'leche', 'jugo'].forEach((p, i) => g.drawImage(icon(p, 60), -32 + i * 21, -30, 26, 26)); ['papas', 'huevos'].forEach((p, i) => g.drawImage(icon(p, 60), -26 + i * 26, -4, 26, 26)); }
  if (id === 'clientes') { g.scale(.4, .4); drawPerson(g, { skin: '#f1c27d', shirt: '#4aa3ff', hair: '#2b1a10', style: 'short', scale: 1 }, -36, -10, 'happy', 0, false); drawPerson(g, { skin: '#c68642', shirt: '#ff6fae', hair: '#4a2a14', style: 'curly', scale: 1 }, 40, 0, 'happy', 0, false); }
  if (id === 'decor') { const cols = ['#ff4fa0', '#ffd23a', '#3ac0ff', '#7ee04f']; for (let i = 0; i < 4; i++) { g.fillStyle = cols[i]; g.fillRect(-34 + i * 18, -20, 15, 22); } g.strokeStyle = '#3b2310'; g.lineWidth = 2; g.beginPath(); g.moveTo(-38, -20); g.lineTo(38, -20); g.stroke(); g.fillStyle = '#3f9a3a'; g.beginPath(); g.ellipse(0, 22, 10, 16, 0, 0, 7); g.fill(); }
}); }
function buildShop() {
  $('sWallet').textContent = save.wallet; const list = $('upList'); list.innerHTML = '';
  UPGRADES.forEach(u => { const lv = save.upg[u.id], max = lv >= u.max, cost = upCost(u);
    const row = document.createElement('div'); row.className = 'up'; row.appendChild(upIcon(u.id));
    const info = document.createElement('div'); info.className = 'info'; info.innerHTML = `<b></b><small></small><div class="pips">${Array.from({ length: u.max }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</div>`;
    info.querySelector('b').textContent = t('u_' + u.id); info.querySelector('small').textContent = t('u_' + u.id + '_d'); row.appendChild(info);
    const b = document.createElement('button'); b.className = 'btn buy ' + (max ? 'max' : 'gold'); b.innerHTML = max ? t('max') : `<i class="coin"></i>${cost}`;
    if (!max && save.wallet < cost) b.disabled = true;
    b.onclick = () => { if (max) return; if (save.wallet < cost) { toast(t('noMoney')); return; } save.wallet -= cost; save.upg[u.id]++; persist(); Audio.sfx.kaching(); toast(t('bought')); buildShop(); bgCache = null; };
    row.appendChild(b); list.appendChild(row); });
}

/* ---------------- Bucle principal ---------------- */
function resize() {
  const vw = window.innerWidth, vh = window.innerHeight;
  H = clamp(Math.round(W * vh / vw), 1000, 1170);
  let w = vw, h = vw * H / W; if (h > vh) { h = vh; w = vh * W / H; }
  wrap.style.width = w + 'px'; wrap.style.height = h + 'px'; wrap.style.fontSize = (w / 27) + 'px';
  const dpr = Math.min(2.5, window.devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  layout(); bgCache = null;
  if (G) { G.customers.forEach(c => { c.tx = c.state === 'leave' ? c.tx : slotX(c.slot, G.slots.length); }); }
}
window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (screen === 'play') pauseGame(); Audio.music(false); } else if (screen !== 'play' && screen !== 'pause') Audio.music(save.music); });
let lastT = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (screen === 'play' && G) update(dt); else if (G && G.over) update(dt * 0); // congelado
  render(now / 1000);
  requestAnimationFrame(frame);
}
resize(); TiendaAds.init(); refreshTexts(); show('menu'); requestAnimationFrame(frame);
window.__tienda = { get H() { return H; }, get G() { return G; }, get save() { return save; }, get screen() { return screen; }, startLevel, openIntro, update: (dt) => update(dt), finishCharge, endLevel, L };
})();
