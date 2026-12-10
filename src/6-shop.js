
// ============================================================
//  星塵、咕咕雜貨鋪（強化、補給品）、魔法書
//  星塵：打完一場得到，留在存檔裡（場內出兵用的是糖晶，夢魘拿的是金幣，三種不一樣）
// ============================================================
var shopReady = false;                    // 用 var：存檔在這個檔案載入前就會整理一次，那時還不能碰下面的資料

// ---------- 星塵獎勵 ----------
// 過關：難度底數 + 每顆星 15；第一次拿到的星星每顆再 +40（也就是 1 點魔法點數）
// 失敗：10 + 打掉核心的比例 × 30
const DUST = { win: { easy: 50, normal: 80, hard: 120 }, star: 15, newStar: 40, lose: 10, loseMax: 30 };

// ---------- 永久強化 ----------
// 每一級的價錢 = base ×（要升到的等級）；五項全滿共 9000 星塵
// 每級的效果（UPS）用自動玩家校準過：收入和血量會滾雪球，所以給得比較少
const UPS = { bank: 4, income: 0.4, crystal: 10, spring: 0.08, train: 0.016 };
const UPGRADES = [
  { id: 'bank',    name: '糖晶存錢筒', max: 5, base: 100, desc: l => `開場糖晶 +${l * UPS.bank}`,                         tip: '一開場就能多派幾隻夥伴' },
  { id: 'income',  name: '收入魔法',   max: 5, base: 140, desc: l => `基本收入 +${+(l * UPS.income).toFixed(1)}／6秒`,      tip: '每 6 秒多拿一點糖晶' },
  { id: 'crystal', name: '魔力水晶',   max: 5, base: 100, desc: l => `魔力上限 +${l * UPS.crystal}`,                      tip: '可以存更多魔力，一次放好幾個魔法' },
  { id: 'spring',  name: '魔力泉源',   max: 5, base: 120, desc: l => `魔力回復 +${+(l * UPS.spring).toFixed(2)}／秒`,       tip: '魔力回得更快' },
  { id: 'train',   name: '夥伴訓練',   max: 5, base: 140, desc: l => `所有夥伴血量 +${+(l * UPS.train * 100).toFixed(1)}%`, tip: '夥伴更耐打，走得更遠' },
];
const UP = Object.fromEntries(UPGRADES.map(u => [u.id, u]));
const upLv = id => save.up[id] || 0;
const upPrice = (u, lv) => u.base * (lv + 1);

// ---------- 補給品：設成「使用中」，每場開始自動用掉 1 個 ----------
const ITEMS = [
  { id: 'scroll', name: '守護卷軸', price: 40, desc: '前 6 隻派出的夥伴自帶護盾（擋 45% 血量）',
    apply: g => { g.supply.scroll = 6; } },
  { id: 'potion', name: '魔力藥水', price: 50, desc: '魔力快用完時自動喝下，魔力一次回滿',
    apply: g => { g.supply.potion = true; } },
  { id: 'bag',    name: '糖晶福袋', price: 50, desc: '開場多 30 糖晶（早點派出夥伴，收入就能早點變高）',
    apply: g => { g.gold += 30; } },
  { id: 'lucky',  name: '幸運星塵', price: 60, desc: '這一場的過關星塵 ×2（新星星的獎勵不加倍）',
    apply: g => { g.supply.lucky = true; } },
];
const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const ITEM_MAX = 99;

// ---------- 魔法書：每顆星星 = 1 點魔法點數，升級花的點數 = 目前等級（全滿一個魔法要 10 點） ----------
const SPELL_IDS = ['frost', 'shield', 'heal', 'ult'];
const SPELL_MAX = 5;
function spellStat(id, lv) {
  const k = lv - 1;
  if (id === 'frost') return { dur: 3.5 + 0.3 * k, r: lv >= 5 ? 132 : 120 };
  if (id === 'shield') return { amt: 0.45 + 0.075 * k };
  if (id === 'heal') return { amt: 0.6 + 0.1 * k, regen: lv >= 5 };
  return { jam: 4 + 0.5 * k, heal: 0.3 + 0.05 * k };
}
function spellDesc(id, lv, P = spellStat(id, lv)) {     // P：戰鬥中傳入這一場的實際數值（含造型加成）
  const pct = v => Math.round(v * 100) + '%';
  if (id === 'frost') return `凍住範圍內的塔 ${+P.dur.toFixed(1)} 秒。` + (lv >= 5 ? '範圍變大 10%。' : '');
  if (id === 'shield') return `替範圍內的夥伴罩上護盾，擋下 ${pct(P.amt)} 血量的傷害 7 秒。`;
  if (id === 'heal') return `範圍內的夥伴回復 ${pct(P.amt)} 血量。` + (P.regen ? '之後 4 秒每秒再回 5%。' : '');
  return `每場只能用一次：全場的塔停擺 ${+P.jam.toFixed(1)} 秒，所有夥伴回復 ${pct(P.heal)} 血量。`;
}
const spellLv = id => save.spells[id] || 1;
const spellInfo = id => id === 'ult' ? ULT : SPELL[id];
const pointsSpent = () => SPELL_IDS.reduce((n, id) => n + (spellLv(id) - 1) * spellLv(id) / 2, 0);
const pointsLeft = () => totalStars() - pointsSpent();

// 存檔裡的星塵、強化、補給品、魔法等級整理成正確的格式（讀檔案、舊存檔都會經過這裡）
function fixShopSave() {
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const int = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(Number(v)) || 0));
  save.dust = int(save.dust, 0, 1e9);
  const up = isObj(save.up) ? save.up : {}, items = isObj(save.items) ? save.items : {}, use = isObj(save.use) ? save.use : {}, sp = isObj(save.spells) ? save.spells : {};
  save.up = {}; save.items = {}; save.use = {}; save.spells = {};
  for (const u of UPGRADES) save.up[u.id] = int(up[u.id], 0, u.max);
  for (const it of ITEMS) { save.items[it.id] = int(items[it.id], 0, ITEM_MAX); save.use[it.id] = !!use[it.id]; }
  for (const id of SPELL_IDS) save.spells[id] = int(sp[id], 1, SPELL_MAX);
  if (pointsLeft() < 0) for (const id of SPELL_IDS) save.spells[id] = 1;   // 點數對不起來（例如手改過檔案）就全部重置
  // 這個版本以前拿到的星星，補發星塵（魔法點數本來就是用星星算的，不用補）
  if (!save.dustInit) {
    const back = totalStars() * DUST.newStar;
    save.dust += back; save.dustInit = true;
    if (back) notice(`之前拿到的 ${totalStars()} 顆星星，補發 ${back} 星塵！`, 4);
  }
}
shopReady = true;
fixShopSave();
writeSave();

// ---------- 開場：套用強化、魔法等級、造型、補給品 ----------
function applyMeta(g) {
  const u = save.up, b = g.fx = gearBonus();
  g.gold = 100 + UPS.bank * u.bank + b.gold;
  g.income = BAL.income + UPS.income * u.income + b.income;
  g.mpMax = 100 + UPS.crystal * u.crystal + b.mp;
  g.regen = (BAL.mpRegen + UPS.spring * u.spring) * (1 + b.regen);
  g.hpMul = 1 + UPS.train * u.train + b.hp;
  g.sp = Object.fromEntries(SPELL_IDS.map(id => [id, spellStat(id, spellLv(id))]));
  const sp = g.sp;
  sp.frost.dur += b.frost; sp.shield.amt += b.shield; sp.heal.amt = Math.min(1, sp.heal.amt + b.heal);
  sp.ult.jam += b.ultJam; sp.ult.heal += b.ultHeal;
  for (const id of ['frost', 'shield', 'heal']) sp[id].r = Math.round((sp[id].r || SPELL[id].r) * (1 + b.range));
  g.ult = b.set ? 2 : 1;
  g.supply = { scroll: 0, potion: false, lucky: false, used: [] };
  for (const it of ITEMS) {
    if (!save.use[it.id] || save.items[it.id] <= 0) continue;
    save.items[it.id]--; g.supply.used.push(it.id); it.apply(g);
  }
  if (g.supply.used.length) {
    writeSave();
    say('owl', '帶了補給品：' + g.supply.used.map(id => ITEM[id].name).join('、') + '咕！', 3.5);
  }
}

// ---------- 結束：發星塵 ----------
function giveReward(win, prevStars) {
  const D = G.diff;
  let base, starPart = 0, fresh = 0;
  if (win) {
    base = DUST.win[D]; starPart = DUST.star * G.stars;
    fresh = DUST.newStar * Math.max(0, G.stars - prevStars);
  } else base = DUST.lose + Math.round(DUST.loseMax * (1 - G.core.hp / G.core.max));
  const mul = G.supply.lucky ? 2 : 1, bonus = fxv('dust');          // bonus：咕咕造型的星塵加成
  const total = Math.round((base + starPart) * mul * (1 + bonus)) + fresh;
  save.dust += total;
  writeSave();
  return { base, starPart, fresh, mul, bonus, total, points: win ? Math.max(0, G.stars - prevStars) : 0 };
}

// ============================================================
//  畫面：星塵圖示、咕咕雜貨鋪、魔法書
// ============================================================
// 星塵：淡藍色的四角星，旁邊兩顆小亮點
function drawDust(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, r = i % 2 ? 4 : 12; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  ctx.closePath(); fillStroke('#bfe8ff', 2.5);
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(2, -2); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
  circ(10, -9, 2.4); ctx.fillStyle = '#fff6c0'; ctx.fill();
  circ(-9, 9, 1.8); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.restore();
}
// 星塵數量的膠囊（雜貨鋪裡連點 3 下是秘技：+1000 星塵）
let dustFx = [];
function dustPill(x, y, w, cheat) {
  rrect(x, y, w, 46, 23); fillStroke('rgba(30,22,58,.9)', 3, '#bfe8ff');
  drawDust(x + 28, y + 23, 1.05);
  txt(String(save.dust), x + 50, y + 24, 22, '#ffffff', 'left', 4);
  txt('星塵', x + w - 16, y + 25, 14, '#bfe8ff', 'right');
  if (cheat && cheatsOn()) hit(x, y, w, 46, tripleTapAny('dust', () => {
    save.dust += 1000; writeSave(); SFX.coin();
    dustFx.push({ t0: T, x: x + w / 2 + (Math.random() - 0.5) * 40, y: y + 70 });
  }));
  dustFx = dustFx.filter(f => T - f.t0 < 1.2);
  for (const f of dustFx) { const k = (T - f.t0) / 1.2; ctx.globalAlpha = 1 - k; txt('+1000', f.x, f.y - k * 50, 26, '#bfe8ff', 'center', 5); ctx.globalAlpha = 1; }
}
// 選關畫面以外也能用的連點 3 下（戰鬥用的 tripleTap 會檢查對戰狀態）
function tripleTapAny(id, fn) {
  return () => {
    const now = performance.now();
    tapRun = tapRun.id === id && now - tapRun.t < TAP_GAP ? { id, n: tapRun.n + 1, t: now } : { id, n: 1, t: now };
    if (tapRun.n >= TAP_N) { tapRun = { id: '', n: 0, t: 0 }; fn(); }
  };
}
function redDot(x, y, n) {
  circ(x, y, 13); fillStroke('#ff5a6e', 2.5, '#ffffff');
  txt(n > 9 ? '!' : String(n), x, y + 1, 14, '#ffffff');
}
// 雜貨鋪的商品圖示
function drawShopIcon(id, x, y) {
  const bg = { bank: '#ffe0f0', income: '#e0ffe6', crystal: '#dff0ff', spring: '#dff6ff', train: '#fff0d8',
               scroll: '#efe4ff', potion: '#dff0ff', bag: '#ffe0f0', lucky: '#e6f4ff' }[id] || '#ffffff';
  circ(x, y, 34); fillStroke(bg, 3);
  ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (id === 'bank') {
    rrect(-16, -12, 32, 30, 9); fillStroke('rgba(220,240,255,.9)', 3);
    rrect(-12, -19, 24, 8, 4); fillStroke('#ff8fb8', 3);
    ctx.restore(); drawCrystal(x - 5, y + 5, 0.75); drawCrystal(x + 6, y + 8, 0.6); return;
  }
  if (id === 'income') {
    ctx.restore(); drawCrystal(x - 4, y + 2, 1.3);
    circ(x + 15, y - 13, 10); fillStroke('#7be38a', 2.5); txt('+', x + 15, y - 12, 18, OUT); return;
  }
  if (id === 'crystal' || id === 'potion') {
    if (id === 'crystal') {
      ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(14, -6); ctx.lineTo(0, 22); ctx.lineTo(-14, -6); ctx.closePath(); fillStroke('#7ad7ff', 3);
      ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(4, -6); ctx.lineTo(0, 16); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
    } else {
      rrect(-6, -22, 12, 12, 3); fillStroke('#c9a46a', 2.5);
      circ(0, 6, 16); fillStroke('#7ad7ff', 3);
      circ(-5, 1, 4); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
    }
  } else if (id === 'spring') {
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(16, -2, 16, 18, 0, 18); ctx.bezierCurveTo(-16, 18, -16, -2, 0, -22); fillStroke('#62b8ff', 3);
    circ(-5, 6, 4); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
  } else if (id === 'scroll') {
    rrect(-18, -14, 36, 28, 6); fillStroke('#fff3d6', 3);
    circ(-18, 0, 6); fillStroke('#e0c07a', 2.5); circ(18, 0, 6); fillStroke('#e0c07a', 2.5);
    ctx.restore(); drawSpellIcon('barrier', x, y, 0.55); return;
  } else if (id === 'bag') {
    ctx.beginPath(); ctx.moveTo(-8, -14); ctx.quadraticCurveTo(-22, 6, -14, 18); ctx.lineTo(14, 18); ctx.quadraticCurveTo(22, 6, 8, -14); ctx.closePath(); fillStroke('#ff9fb8', 3);
    ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(10, -14); ctx.lineWidth = 4; ctx.strokeStyle = '#e8484f'; ctx.stroke();
    ctx.restore(); drawCrystal(x, y + 4, 0.8); return;
  } else if (id === 'lucky') {
    ctx.restore(); drawDust(x - 6, y, 1.3); txt('×2', x + 14, y + 12, 16, '#3d7fd0', 'center', 3, '#ffffff'); return;
  } else if (id === 'train') {
    ctx.restore(); drawUnitIcon('bandit', x, y + 24, 0.85); return;
  }
  ctx.restore();
}

// ---------- 咕咕雜貨鋪 ----------
let shopTab = 0;
function goShop() { state = 'shop'; aim = null; info = null; hold = null; showHelp = false; G = null; setMusic('title'); }
function buy(price, act) {
  if (save.dust < price) { SFX.fizzle(); notice('星塵不夠，再去打幾場吧！'); return; }
  save.dust -= price; act(); writeSave(); SFX.coin();
}
function drawShop() {
  menuBg();
  menuTitle('咕咕雜貨鋪', goLevels);
  dustPill(40, 30, 230, true);
  card(60, 100, 1160, 600);
  ['強化', '補給品', '造型'].forEach((nm, i) => bigButton(90 + i * 184, 118, 170, 52, nm, () => { shopTab = i; SFX.click(); }, shopTab === i ? '#ffe46b' : '#e8e0f0', 22));
  drawPortrait('owl', 1150, 144, 26);
  txt(['強化會一直有效，每一場都用得到咕！', '設成「使用中」的補給品，每場開始自動用掉 1 個咕！', '換上造型會有一點小加成咕！'][shopTab], 1112, 145, 17, '#7a6a8a', 'right');
  if (shopTab === 2) drawStyleTab();
  else if (shopTab === 0) UPGRADES.forEach((u, i) => {
    const y = 186 + i * 100, lv = upLv(u.id), full = lv >= u.max, price = upPrice(u, lv);
    rrect(90, y, 1100, 90, 18); fillStroke('#ffffff', 3);
    drawShopIcon(u.id, 140, y + 45);
    txt(u.name, 190, y + 30, 22, OUT, 'left');
    txt(u.tip, 190, y + 62, 14, '#9a8fae', 'left');
    for (let k = 0; k < u.max; k++) { rrect(470 + k * 38, y + 16, 30, 18, 9); fillStroke(k < lv ? '#ffe46b' : '#ece6f2', 2.5); }
    txt('Lv ' + lv + ' / ' + u.max, 668, y + 26, 15, '#8a6a9a', 'left');
    txt(lv ? '現在：' + u.desc(lv) : '還沒有強化', 470, y + 62, 16, '#5a4a6a', 'left');
    if (!full) txt('→ 下一級：' + u.desc(lv + 1), 730, y + 62, 16, '#3f9a45', 'left');
    if (full) { rrect(990, y + 17, 180, 56, 24); fillStroke('#f1ecff', 3); txt('已經滿級', 1080, y + 46, 20, '#8a6a9a'); }
    else priceButton(990, y + 17, 180, price, '升級', () => buy(price, () => { save.up[u.id] = lv + 1; notice(u.name + ' 升到 Lv ' + (lv + 1) + '！'); }));
  });
  else ITEMS.forEach((it, i) => {
    const y = 186 + i * 125, n = save.items[it.id], on = save.use[it.id];
    rrect(90, y, 1100, 112, 18); fillStroke('#ffffff', 3);
    drawShopIcon(it.id, 140, y + 56);
    txt(it.name, 190, y + 32, 22, OUT, 'left');
    wrapText(it.desc, 190, y + 66, 520, 22, 16, '#5a4a6a');
    txt('擁有 ' + n + ' 個', 760, y + 56, 20, n ? OUT : '#b9aec8');
    bigButton(840, y + 28, 140, 56, on ? '使用中' : '不使用', () => { save.use[it.id] = !on; writeSave(); SFX.click(); }, on ? '#7be38a' : '#e8e0f0', 20);
    if (n >= ITEM_MAX) { rrect(1000, y + 28, 170, 56, 24); fillStroke('#f1ecff', 3); txt('放滿了', 1085, y + 57, 20, '#8a6a9a'); }
    else priceButton(1000, y + 28, 170, it.price, '買 1 個', () => buy(it.price, () => { save.items[it.id] = n + 1; if (!n) save.use[it.id] = true; }));
  });
}
// 有價錢的按鈕：星塵不夠時變灰
function priceButton(x, y, w, price, label, act, h = 56) {
  const ok = save.dust >= price, fs = h < 44 ? 16 : 18, cy = y + h / 2 + 1;
  bigButton(x, y, w, h, '', act, ok ? '#ffe46b' : '#e8e0f0', 20);
  buttons[buttons.length - 1].label = label;
  ctx.font = `900 ${fs}px ${FONT}`;
  const tw = 26 + ctx.measureText(String(price)).width + 10 + ctx.measureText(label).width, sx = x + w / 2 - tw / 2;
  drawDust(sx + 10, cy - 1, fs / 22.5);
  txt(String(price), sx + 24, cy, fs, ok ? OUT : '#9a8fae', 'left');
  txt(label, sx + tw, cy, fs, ok ? OUT : '#9a8fae', 'right');
}

// ---------- 魔法書 ----------
function goBook() { state = 'book'; aim = null; info = null; hold = null; showHelp = false; G = null; setMusic('title'); }
const bookAlert = () => SPELL_IDS.filter(id => spellLv(id) < SPELL_MAX && pointsLeft() >= spellLv(id)).length;
function drawBook() {
  menuBg();
  menuTitle('魔法書', goLevels);
  rrect(40, 30, 250, 46, 23); fillStroke('rgba(30,22,58,.9)', 3, '#ffe46b');
  drawStar(68, 53, 12, '#ffe46b', OUT, 2.5);
  txt('魔法點數 ' + pointsLeft(), 90, 54, 22, '#ffffff', 'left', 4);
  card(60, 100, 1160, 600);
  txt('每拿到一顆新的星星，就得到 1 點魔法點數。', 90, 134, 19, OUT, 'left');
  txt(`目前有 ${totalStars()} 顆星，已經用掉 ${pointsSpent()} 點。升級花的點數＝現在的等級。`, 90, 162, 15, '#8a6a9a', 'left');
  bigButton(1000, 116, 190, 52, '全部重置', () => {
    SFX.click();
    if (!pointsSpent()) { notice('還沒有升級任何魔法'); return; }
    openConfirm('要重置魔法嗎？', ['所有魔法回到 Lv 1，用掉的魔法點數全部退回來。', '重置是免費的，可以重新分配點數。'], '重置', () => {
      for (const id of SPELL_IDS) save.spells[id] = 1; writeSave(); SFX.star(); notice('魔法點數已經退回來了');
    });
  }, '#e8e0f0', 20);
  SPELL_IDS.forEach((id, i) => {
    const S = spellInfo(id), lv = spellLv(id), full = lv >= SPELL_MAX, cost = lv, ok = pointsLeft() >= cost, y = 186 + i * 126;
    rrect(90, y, 1100, 114, 18); fillStroke('#ffffff', 3);
    circ(148, y + 57, 40); fillStroke('#f1ecff', 3);
    drawSpellIcon(S.icon, 148, y + 57, 1.5);
    txt(S.name, 206, y + 34, 24, OUT, 'left');
    txt(id === 'ult' ? '按 R・每場一次' : '按 ' + S.key + '・' + S.cost + ' 魔力', 206, y + 64, 14, '#9a8fae', 'left');
    for (let k = 0; k < SPELL_MAX; k++) drawStar(220 + k * 26, y + 90, 10, k < lv ? '#ffe46b' : '#ece6f2', OUT, 2);
    txt('Lv ' + lv, 360, y + 91, 15, '#8a6a9a', 'left');
    txt('現在：' + spellDesc(id, lv), 420, y + 38, 16, '#5a4a6a', 'left');
    if (!full) txt('下一級：' + spellDesc(id, lv + 1), 420, y + 76, 16, '#3f9a45', 'left');
    else txt('已經學到最高級了！', 420, y + 76, 16, '#c98a00', 'left');
    if (full) return;
    bigButton(1010, y + 29, 160, 56, `升級（${cost} 點）`, () => {
      if (!ok) { SFX.fizzle(); notice(`魔法點數不夠，要 ${cost} 點。多拿幾顆星星吧！`); return; }
      save.spells[id] = lv + 1; writeSave(); SFX.star(); notice(S.name + ' 升到 Lv ' + (lv + 1) + '！');
    }, ok ? '#ffe46b' : '#e8e0f0', 17);
  });
}

// ---------- 選關畫面上的星塵、成就、魔法書、雜貨鋪 ----------
function drawLevelMenu() {
  dustPill(1006, 18, 190, false);
  bigButton(484, 634, 180, 50, '成就', () => { SFX.click(); goAchv(); }, '#fff6e8', 18);
  const a = achvClaimable(); if (a) redDot(654, 638, a);
  bigButton(676, 634, 180, 50, '魔法書', () => { SFX.click(); goBook(); }, '#fff6e8', 18);
  const n = bookAlert(); if (n) redDot(846, 638, pointsLeft());
  bigButton(868, 634, 180, 50, '咕咕雜貨鋪', () => { SFX.click(); goShop(); }, '#fff6e8', 18);
}
// 結算畫面上的星塵獎勵
function drawRewardLine(cx, y) {
  const R = G.reward;
  if (!R) return;
  const parts = [];
  if (G.over === 'win') parts.push('過關 ' + R.base, '星星 ' + R.starPart);
  else parts.push('打掉核心 ' + Math.round((1 - G.core.hp / G.core.max) * 100) + '%');
  if (R.mul > 1) parts.push('幸運 ×2');
  if (R.bonus) parts.push('咕咕 +' + Math.round(R.bonus * 100) + '%');
  if (R.fresh) parts.push('新星星 +' + R.fresh);
  const main = '+' + R.total + ' 星塵', sub = '（' + parts.join('・') + '）' + (R.points ? '　魔法點數 +' + R.points : '');
  ctx.font = `900 22px ${FONT}`; const w1 = ctx.measureText(main).width;
  ctx.font = `900 14px ${FONT}`; const w2 = ctx.measureText(sub).width;
  const sx = cx - (30 + w1 + 8 + w2) / 2;
  drawDust(sx + 12, y, 1);
  txt(main, sx + 30, y + 1, 22, '#3d7fd0', 'left');
  txt(sub, sx + 38 + w1, y + 2, 14, R.points ? '#c98a00' : '#8a6a9a', 'left');
}
