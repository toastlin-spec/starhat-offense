
// ============================================================
//  成就：完成後可以領星塵；有些會解鎖造型（不用買，完成就能穿）
//  進度大多用 save.rec 的累計戰績（src/2-game.js 的 addRecord）
// ============================================================
const lvBeat = id => DIFF_KEYS.some(d => bestOf(id, d) > 0);
const hardClears = () => LEVELS.filter(L => bestOf(L.id, 'hard') > 0).length;
const ownedCount = () => Object.keys(GEAR).reduce((n, slot) => n + GEAR[slot].list.filter((it, i) => i && gearOwned(slot, it)).length, 0);
const FAST_MIN = 100;                     // 「閃電攻城」：遊戲時鐘 1 小時 40 分內攻破
const hm = m => Math.floor(m / 60) + ' 小時 ' + Math.round(m % 60) + ' 分';
// dust：可以領的星塵；gear：解鎖的造型；legend：傳說金色造型（金框）；show：自訂進度文字
const ACHIEVEMENTS = [
  { id: 'first',   name: '第一次出擊', desc: '打完 1 場對戰（輸贏都算）',   goal: 1,    val: () => save.rec.matches, dust: 30 },
  { id: 'clock',   name: '鐘塔登頂',   desc: '攻下第九章的鐘面頂樓',        goal: 1,    val: () => +lvBeat('9-5'), dust: 200, gear: ['hat', 'clock'] },
  { id: 'dream',   name: '叫醒師父',   desc: '通過第十章的渡鴉渡口',        goal: 1,    val: () => +lvBeat('10-4'), dust: 200, gear: ['hat', 'dream'] },
  { id: 'win10',   name: '常勝小隊',   desc: '贏 10 場',                    goal: 10,   val: () => save.rec.wins, dust: 100 },
  { id: 'win50',   name: '勝利大法師', desc: '贏 50 場',                    goal: 50,   val: () => save.rec.wins, dust: 300 },
  { id: 'star30',  name: '星星收集家', desc: '收集 30 顆星星',              goal: 30,   val: () => totalStars(), dust: 200 },
  { id: 'star60',  name: '星光滿滿',   desc: '收集 60 顆星星',              goal: 60,   val: () => totalStars(), dust: 400 },
  { id: 'star81',  name: '滿天星斗',   desc: '收集全部 81 顆星星',          goal: 81,   val: () => totalStars(), dust: 800 },
  { id: 'sent',    name: '小隊長',     desc: '累計派出 1000 隻夥伴',        goal: 1000, val: () => save.rec.sent, dust: 150 },
  { id: 'freeze',  name: '冰凍專家',   desc: '累計凍住 200 座塔',           goal: 200,  val: () => save.rec.frozen, dust: 150 },
  { id: 'punch',   name: '薑餅拳王',   desc: '薑餅巨人打停擺 100 座塔',     goal: 100,  val: () => save.rec.punch, dust: 150 },
  { id: 'breach',  name: '直搗核心',   desc: '累計打中核心 500 點',         goal: 500,  val: () => save.rec.breach, dust: 150 },
  { id: 'scout',   name: '夜空偵察兵', desc: '咕咕累計偵察 100 次',         goal: 100,  val: () => save.rec.scouts, dust: 150 },
  { id: 'rich',    name: '收入大亨',   desc: '一場的收入衝到 +150／6秒',    goal: 150,  val: () => save.rec.maxIncome, dust: 150 },
  { id: 'fast',    name: '閃電攻城',   desc: '開戰 1 小時 40 分內攻破',     goal: 1,    val: () => +(save.rec.fastest > 0 && save.rec.fastest <= FAST_MIN), dust: 200,
    show: () => save.rec.fastest > 0 ? '最快 ' + hm(save.rec.fastest) : '還沒攻破過' },
  { id: 'forest',  name: '守住糖晶',   desc: '沉睡森林過關，糖晶沒被偷',    goal: 1,    val: () => save.rec.cleanForest, dust: 150 },
  { id: 'book',    name: '魔法學者',   desc: '把一個魔法升到 Lv 5',         goal: 5,    val: () => Math.max(...SPELL_IDS.map(spellLv)), dust: 150 },
  { id: 'fashion', name: '時尚達人',   desc: '收集 8 件造型或夥伴外觀',     goal: 8,    val: ownedCount, dust: 200 },
  { id: 'g_hat',   name: '傳說金星帽', desc: '困難難度的 9 關全部過關',     goal: 9,    val: hardClears, gear: ['hat', 'gold'], legend: true },
  { id: 'g_staff', name: '傳說金杖',   desc: '累計凍住 1000 座塔',          goal: 1000, val: () => save.rec.frozen, gear: ['staff', 'gold'], legend: true },
  { id: 'g_owl',   name: '傳說金咕咕', desc: '累計派出 5000 隻夥伴',        goal: 5000, val: () => save.rec.sent, gear: ['owl', 'gold'], legend: true },
];
const ACHV = Object.fromEntries(ACHIEVEMENTS.map(a => [a.id, a]));
const achvVal = a => Math.min(a.goal, Math.floor(a.val() || 0));
const achvDone = a => achvVal(a) >= a.goal;
const achvClaimable = () => ACHIEVEMENTS.filter(a => a.dust && achvDone(a) && !save.achv[a.id]).length;
const gearName = a => GEAR[a.gear[0]].list.find(it => it.id === a.gear[1]).name;
// 找出新完成、還沒提示過的成就（記下來，回傳名字）
function checkAchv() {
  const fresh = ACHIEVEMENTS.filter(a => !save.achvNote[a.id] && achvDone(a));
  if (!fresh.length) return [];
  for (const a of fresh) save.achvNote[a.id] = true;
  writeSave();
  return fresh.map(a => a.name);
}
// 選單畫面：新完成的成就跳提示（對戰中等結算畫面再列出來）
let achvT = 0;
function achvTick(dt) {
  if ((achvT -= dt) > 0 || note || state === 'play' || state === 'story') return;
  achvT = 0.5;
  const names = checkAchv();
  if (names.length) { SFX.star(); notice(names.length > 1 ? `完成 ${names.length} 個成就！到「成就」看看吧` : `完成成就「${names[0]}」！`, 3.2); }
}
function fixAchvSave() {
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const got = isObj(save.achv) ? save.achv : {}, seen = isObj(save.achvNote) ? save.achvNote : {};
  save.achv = {}; save.achvNote = {};
  for (const a of ACHIEVEMENTS) { if (got[a.id] === true && a.dust) save.achv[a.id] = true; if (seen[a.id] === true) save.achvNote[a.id] = true; }
}
styleReady = true;
fixStyleSave(); fixAchvSave(); writeSave();

// ---------- 成就畫面 ----------
function goAchv() { state = 'achv'; aim = null; info = null; hold = null; showHelp = false; G = null; setMusic('title'); }
function claimAchv(a) {
  save.achv[a.id] = true; save.dust += a.dust; writeSave(); SFX.coin();
  notice(`領到 ${a.dust} 星塵！`);
}
function drawAchv() {
  menuBg();
  menuTitle('成就', goLevels);
  dustPill(40, 30, 230, false);
  const done = ACHIEVEMENTS.filter(achvDone).length;
  txt(`完成 ${done} / ${ACHIEVEMENTS.length}`, 290, 54, 20, '#ffffff', 'left', 4);
  card(40, 100, 1200, 606);
  const cw = 384, ch = 76;
  ACHIEVEMENTS.forEach((a, i) => {
    const x = 56 + (i % 3) * (cw + 12), y = 114 + Math.floor(i / 3) * (ch + 8);
    const v = achvVal(a), ok = v >= a.goal, got = !!save.achv[a.id], gold = '#c98a00';
    rrect(x, y, cw, ch, 16);
    fillStroke(a.legend ? (ok ? '#fff3c0' : '#fffaf0') : ok ? (a.dust && !got ? '#fff8d8' : '#efffe8') : '#ffffff', a.legend ? 3.5 : 3, a.legend ? gold : OUT);
    drawStar(x + 30, y + 38, 16, ok ? '#ffd84d' : '#e6deee', OUT, 2.5);
    txt(a.name, x + 56, y + 22, 18, a.legend ? gold : OUT, 'left');
    txt(a.desc, x + 56, y + 45, 13, '#7a6a8a', 'left');
    // 進度條
    const bw = 150;
    rrect(x + 56, y + 56, bw, 10, 5); ctx.fillStyle = '#ece4f6'; ctx.fill();
    if (v > 0) { rrect(x + 56, y + 56, Math.max(10, bw * v / a.goal), 10, 5); ctx.fillStyle = ok ? '#7be35a' : '#a98bff'; ctx.fill(); }
    txt(a.show ? a.show() : `${v} / ${a.goal}`, x + 62 + bw, y + 62, 12, '#7a6a8a', 'left');
    // 右邊：獎勵或領取
    const rx = x + cw - 56;
    if (a.dust && ok && !got) { bigButton(x + cw - 104, y + 14, 92, 40, '領 ' + a.dust, () => claimAchv(a), '#ffe46b', 16); if (a.gear) txt('＋' + gearName(a), rx, y + 66, 11, gold); return; }
    if (got) { txt('已領取', rx, y + (a.gear ? 28 : 38), 15, '#3f9a45'); if (a.gear) txt(gearName(a) + ' 已解鎖', rx, y + 52, 11, gold); return; }
    if (a.legend) { txt(ok ? '已解鎖' : '解鎖造型', rx, y + 30, 15, ok ? gold : '#9a8fae'); txt(gearName(a), rx, y + 52, 12, gold); return; }
    drawDust(rx - 24, y + (a.gear ? 28 : 38), 0.75);
    txt(String(a.dust), rx - 10, y + (a.gear ? 29 : 39), 16, '#3d7fd0', 'left');
    if (a.gear) txt('＋' + gearName(a), rx, y + 54, 12, gold);
  });
}
// 結算畫面：這一場新完成的成就
function drawAchvLine(cx, y) {
  const n = G.newAchv;
  if (!n || !n.length) return;
  const s = '完成成就：' + (n.length > 3 ? n.slice(0, 3).join('、') + ' 等 ' + n.length + ' 個' : n.join('、'));
  ctx.font = `900 16px ${FONT}`; const w = ctx.measureText(s).width;
  drawStar(cx - w / 2 - 14, y, 11, '#ffd84d', OUT, 2.5);
  txt(s, cx + 6, y + 1, 16, '#c98a00');
}
