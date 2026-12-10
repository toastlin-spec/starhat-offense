
// ============================================================
//  造型：星帽、法杖、咕咕（每件有一點小加成，各穿一件，效果加起來）
//  夥伴外觀：五種夥伴各有三種顏色，只換外觀、沒有加成
//  買過的造型記在 save.owned（'hat.ice' 這樣的鍵），穿著的記在 save.gear
// ============================================================
var styleReady = false;                   // 用 var：存檔整理時先檢查這個，等成就也載入後（src/8-achv.js 最後）才變成 true

// fx：加成。frost 凍住秒數、heal 治癒量、shield 護盾量、mp 魔力上限、gold 開場糖晶、range 魔法範圍、hp 夥伴血量、
//     regen 魔力回復、cd 魔法冷卻、ultJam／ultHeal 星辰隕落、scout／scoutCd 咕咕偵察、income 收入、bounty 夢魘撿到的金幣、dust 星塵
// achv：完成這個成就就能穿（不用買）
const HATS = [
  { id: 'default', name: '經典紫星帽', hat: '#7a4fe0', brim: '#6a3fd0', fx: {}, bonus: '沒有加成' },
  { id: 'ice',   name: '冰晶藍星帽', hat: '#6cc8f0', brim: '#3f9ed8', trim: '#e8faff', price: 250, fx: { frost: 0.3 }, bonus: '冰霜新星凍住的時間 +0.3 秒' },
  { id: 'pink',  name: '草莓粉星帽', hat: '#ff8fb8', brim: '#e86a9a', price: 250, fx: { heal: 0.1 }, bonus: '治癒之光多回復 10% 血量' },
  { id: 'mint',  name: '薄荷綠星帽', hat: '#5ac8a0', brim: '#3fae86', price: 250, fx: { shield: 0.08 }, bonus: '魔法護盾多擋 8% 血量的傷害' },
  { id: 'night', name: '星夜黑星帽', hat: '#2a2450', brim: '#1a1638', trim: '#7af0ff', price: 350, fx: { mp: 10 }, bonus: '魔力上限 +10' },
  { id: 'clock', name: '發條銅帽',   hat: '#c98a4a', brim: '#a8703f', trim: '#ffe08a', deco: 'gear', achv: 'clock', fx: { gold: 10 }, bonus: '開場糖晶 +10' },
  { id: 'dream', name: '夢境藍帽',   hat: '#3d5fb8', brim: '#2a4590', trim: '#bfe8ff', deco: 'moon', achv: 'dream', fx: { scout: 0.15 }, bonus: '咕咕偵察的範圍 +15%（第十章）' },
  { id: 'gold',  name: '傳說金星帽', hat: '#ffd84d', brim: '#e8b020', trim: '#ff8fc8', achv: 'g_hat', fx: { range: 0.08 }, bonus: '所有魔法的範圍 +8%' },
];
const STAFFS = [
  { id: 'candy',  name: '棒棒糖杖', staff: '#fdf6ff', orb: '#ff8fc8', fx: {}, bonus: '沒有加成' },
  { id: 'ocean',  name: '海洋杖',   staff: '#3f86e0', orb: '#9fe6ff', price: 250, fx: { range: 0.06 }, bonus: '所有魔法的範圍 +6%' },
  { id: 'forest', name: '森林杖',   staff: '#7a5a32', orb: '#7be35a', price: 250, fx: { hp: 0.03 }, bonus: '所有夥伴血量 +3%' },
  { id: 'moon',   name: '月光杖',   staff: '#a8a8c8', orb: '#fff6c0', price: 350, fx: { regen: 0.05 }, bonus: '魔力回復 +5%' },
  { id: 'clock',  name: '時鐘杖',   staff: '#a8703f', orb: '#ffd27a', price: 350, fx: { cd: 0.08 }, bonus: '魔法的冷卻時間 −8%' },
  { id: 'gold',   name: '傳說金杖', staff: '#e8b020', orb: '#fff3a8', achv: 'g_staff', fx: { ultJam: 1, ultHeal: 0.1 }, bonus: '星辰隕落：停擺 +1 秒，回血 +10%' },
];
const OWLS = [
  { id: 'coco',  name: '原色咕咕',   body: '#a8764a', wing: '#8a5a3a', belly: '#f2dcc0', fx: {}, bonus: '沒有加成' },
  { id: 'snow',  name: '雪白咕咕',   body: '#f4f4fa', wing: '#d8dce8', belly: '#ffffff', price: 250, fx: { scoutCd: 2 }, bonus: '咕咕偵察的冷卻 −2 秒（第十章）' },
  { id: 'flame', name: '火焰咕咕',   body: '#ff7a3d', wing: '#e8484f', belly: '#ffe36b', price: 350, fx: { income: 0.3 }, bonus: '基本收入 +0.3／6秒' },
  { id: 'night', name: '夜梟咕咕',   body: '#3a3060', wing: '#2a2048', belly: '#8a7ac8', price: 350, fx: { bounty: 0.08 }, bonus: '夢魘撿到的金幣 −8%' },
  { id: 'cocoa', name: '可可咕咕',   body: '#6a3f28', wing: '#4a2a1a', belly: '#e8c8a0', price: 350, fx: { dust: 0.1 }, bonus: '打完一場拿到的星塵 +10%' },
  { id: 'gold',  name: '傳說金咕咕', body: '#ffd84d', wing: '#e8b020', belly: '#fff6c0', achv: 'g_owl', fx: { dust: 0.2, scoutCd: 2 }, bonus: '星塵 +20%，咕咕偵察的冷卻 −2 秒' },
];
// 夥伴外觀（第一個是原本的樣子）
const LOOK_PRICE = 50;
const LOOKS = {
  bandit:  [{ id: 'def', name: '紅頭巾', band: '#e8484f' }, { id: 'blue', name: '藍頭巾', band: '#4f8cf0' }, { id: 'purple', name: '紫頭巾', band: '#a070e0' }],
  slime:   [{ id: 'def', name: '青蘋果口味', body: '#6edc78' }, { id: 'grape', name: '葡萄口味', body: '#b58cff' }, { id: 'berry', name: '草莓口味', body: '#ff8fb8' }],
  crab:    [{ id: 'def', name: '紅鉗子', body: '#ff6a5a', line: '#e0483a', claw: '#ff7a6a' }, { id: 'blue', name: '藍鉗子', body: '#5aa8ff', line: '#3a88e0', claw: '#6ab8ff' },
            { id: 'gold', name: '金鉗子', body: '#ffc84d', line: '#e0a030', claw: '#ffd86a' }],
  giant:   [{ id: 'def', name: '原味薑餅', body: '#c98a4a' }, { id: 'choco', name: '巧克力', body: '#9a6038' }, { id: 'matcha', name: '抹茶', body: '#8ac06a' }],
  balloon: [{ id: 'def', name: '紅黃條紋', body: '#ff6a6a', stripe: '#ffd84d' }, { id: 'sky', name: '藍白條紋', body: '#62a8ff', stripe: '#ffffff' },
            { id: 'grape', name: '紫色星光', body: '#b58cff', stripe: '#ffe46b' }],
};
for (const k in LOOKS) LOOKS[k].forEach((it, i) => { it.fx = {}; if (i) it.price = LOOK_PRICE; });
const GEAR = { hat: { name: '星帽', list: HATS }, staff: { name: '法杖', list: STAFFS }, owl: { name: '咕咕', list: OWLS } };
for (const type of SEND) GEAR[type] = { name: UNIT[type].name, list: LOOKS[type], look: true };
const WEAR = ['hat', 'staff', 'owl'];       // 有加成的三個欄位

const gearKey = (slot, id) => slot + '.' + id;
function gearOwned(slot, it) {
  if (it === GEAR[slot].list[0] || save.owned[gearKey(slot, it.id)]) return true;
  return !!it.achv && achvDone(ACHV[it.achv]);
}
function gearOf(slot) {
  const g = GEAR[slot];
  return g.list.find(it => it.id === save.gear[slot] && gearOwned(slot, it)) || g.list[0];
}
const goldSet = () => WEAR.every(slot => gearOf(slot).id === 'gold');
// 雜貨鋪裡放大的法杖（跟 drawWizard 裡的法杖同一個畫法）
function drawStaffIcon(x, y, s, it) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.28); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.translate(0, 36);
  rrect(-3.5, -72, 7, 82, 3.5); fillStroke(it.staff, 3);
  ctx.strokeStyle = it.orb; ctx.lineWidth = 3;
  for (let k = -64; k < 8; k += 14) { ctx.beginPath(); ctx.moveTo(-3, k + 6); ctx.lineTo(3, k); ctx.stroke(); }
  drawGlow(0, -72, 24, it.orb, 0.5);
  circ(0, -72, 13); fillStroke(it.orb, 3);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath();
  for (let k = 0; k < 26; k++) { const an = k * 0.55, rr = k * 0.42; ctx.lineTo(Math.cos(an) * rr, -72 + Math.sin(an) * rr); }
  ctx.stroke();
  ctx.restore();
}
// 預覽用：暫時換成某件造型來畫
let lookTry = null;
function ulook(type) { return lookTry && lookTry.slot === type ? lookTry.it : gearOf(type); }
function heroPal(hat = gearOf('hat'), staff = gearOf('staff')) {
  return Object.assign({}, WIZ_PAL, { hat: hat.hat, brim: hat.brim, deco: hat.deco, staff: staff.staff, orb: staff.orb }, hat.trim ? { trim: hat.trim } : {});
}
function owlPal() { return lookTry && lookTry.slot === 'owl' ? lookTry.it : gearOf('owl'); }

// 目前穿的造型加起來的效果（set：金色三件套，星辰隕落每場 2 次）
const FX_KEYS = ['frost', 'heal', 'shield', 'mp', 'gold', 'range', 'hp', 'regen', 'cd', 'ultJam', 'ultHeal', 'scout', 'scoutCd', 'income', 'bounty', 'dust'];
function gearBonus() {
  const b = Object.fromEntries(FX_KEYS.map(k => [k, 0]));
  for (const slot of WEAR) for (const [k, v] of Object.entries(gearOf(slot).fx)) b[k] += v;
  b.set = goldSet();
  return b;
}
// 存檔裡的造型整理成正確的格式
function fixStyleSave() {
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const gear = isObj(save.gear) ? save.gear : {}, owned = isObj(save.owned) ? save.owned : {};
  save.gear = {}; save.owned = {};
  for (const slot in GEAR) {
    const list = GEAR[slot].list;
    save.gear[slot] = list.some(it => it.id === gear[slot]) ? gear[slot] : list[0].id;
    for (const it of list) if (owned[gearKey(slot, it.id)] === true) save.owned[gearKey(slot, it.id)] = true;
  }
}

// ============================================================
//  雜貨鋪的「造型」分頁
// ============================================================
let styleTab = 'hat';
const STYLE_TABS = [['hat', '星帽'], ['staff', '法杖'], ['owl', '咕咕'], ['look', '夥伴']];
function wearGear(slot, it) { save.gear[slot] = it.id; writeSave(); SFX.click(); }
function buyGear(slot, it) {
  buy(it.price, () => { save.owned[gearKey(slot, it.id)] = true; save.gear[slot] = it.id; notice('買到「' + it.name + '」，已經換上了！'); });
}
function drawStyleTab() {
  STYLE_TABS.forEach(([k, nm], i) => bigButton(90 + i * 132, 184, 120, 42, nm, () => { styleTab = k; SFX.click(); }, styleTab === k ? '#ffb8d8' : '#f1ecff', 18));
  if (styleTab === 'look') { drawLookTab(); return; }
  const slot = styleTab, list = GEAR[slot].list, cw = 357, ch = 136;
  list.forEach((it, i) => {
    const x = 90 + (i % 3) * (cw + 14), y = 236 + Math.floor(i / 3) * (ch + 8);
    const own = gearOwned(slot, it), cur = gearOf(slot) === it, legend = it.id === 'gold';
    rrect(x, y, cw, ch, 18); fillStroke(cur ? '#fff3c0' : '#ffffff', cur ? 4.5 : 3, cur || legend ? '#c98a00' : OUT);
    ctx.save(); rrect(x + 6, y + 6, 112, ch - 12, 14); ctx.clip();
    if (slot === 'owl') drawOwl(x + 62, y + 114, T, 0, 1.7, false, it);
    else if (slot === 'hat') drawWizard(x + 60, y + 128, 0.6, T, 0, '#ffd84d', heroPal(it));
    else { drawWizard(x + 46, y + 128, 0.5, T, 0, '#ffd84d', heroPal(undefined, it)); drawStaffIcon(x + 92, y + 72, 0.82, it); }
    ctx.restore();
    txt(it.name, x + 126, y + 26, 19, legend ? '#c98a00' : OUT, 'left');
    wrapText(it.bonus, x + 126, y + 52, cw - 138, 18, 14, it.price || it.achv ? '#7a4fe0' : '#9a8fae');
    const bx = x + cw - 142, by = y + ch - 48;
    if (cur) txt('穿著中', bx + 66, by + 20, 18, '#c98a00');
    else if (own) bigButton(bx, by, 132, 38, '換上', () => wearGear(slot, it), '#7be38a', 17);
    else if (it.achv) { txt('完成成就', bx + 66, by + 8, 12, '#9a8fae'); txt('「' + ACHV[it.achv].name + '」', bx + 66, by + 28, 13, '#9a8fae'); }
    else priceButton(bx, by, 132, it.price, '買', () => buyGear(slot, it), 38);
  });
  const worn = WEAR.map(gearOf).filter(it => it.price || it.achv);
  txt('目前加成：' + (worn.length ? worn.map(it => it.bonus).join('；') : '沒有'), 90, 672, 15, '#7a6a8a', 'left');
  if (goldSet()) txt('★ 傳說金色三件套：星辰隕落每場可以用 2 次！', 1190, 196, 16, '#c98a00', 'right');
  else txt('星帽、法杖、咕咕都換成傳說金色：星辰隕落每場 2 次', 1190, 205, 14, '#9a8fae', 'right');
}
function drawLookTab() {
  txt('夥伴外觀只換顏色，沒有加成', 1190, 205, 14, '#9a8fae', 'right');
  SEND.forEach((type, r) => {
    const y = 236 + r * 88, list = LOOKS[type];
    rrect(90, y, 1100, 80, 16); fillStroke('#ffffff', 3);
    txt(UNIT[type].name, 110, y + 41, 19, OUT, 'left');
    list.forEach((it, i) => {
      const x = 250 + i * 312, own = gearOwned(type, it), cur = gearOf(type) === it;
      if (cur) { rrect(x, y + 6, 300, 68, 14); fillStroke('#fff3c0', 3, '#c98a00'); }
      lookTry = { slot: type, it };
      drawUnitIcon(type, x + 44, y + (type === 'balloon' ? 70 : 66), type === 'giant' ? 0.95 : 0.9);
      lookTry = null;
      txt(it.name, x + 94, y + 24, 16, OUT, 'left');
      if (cur) txt('使用中', x + 94, y + 52, 15, '#c98a00', 'left');
      else if (own) bigButton(x + 94, y + 36, 110, 32, '換上', () => wearGear(type, it), '#7be38a', 15);
      else priceButton(x + 94, y + 36, 130, it.price, '買', () => buyGear(type, it), 32);
    });
  });
}
