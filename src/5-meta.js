
// ============================================================
//  家長設定、遊戲時間限制、秘技、存檔檔案
// ============================================================

// ---------- 選單用的小提示（戰鬥外也能顯示） ----------
let note = null;
function notice(text, dur = 2.4) { note = { text, t: 0, dur }; }
function drawNotice() {
  if (!note) return;
  const a = Math.max(0, Math.min(1, note.t * 6, (note.dur - note.t) * 4));
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = `900 20px ${FONT}`;
  const w = Math.max(260, ctx.measureText(note.text).width + 70), y = state === 'title' ? H - 124 : ['shop', 'book', 'achv', 'savefile', 'parent'].includes(state) ? 28 : 86;   // 選單畫面的按鈕多在下方，所以放上面（有分頁的畫面蓋在標題上）
  rrect(W / 2 - w / 2, y, w, 52, 26); fillStroke('rgba(30,22,58,.94)', 3, '#ffe46b');
  txt(note.text, W / 2, y + 27, 20, '#ffffff');
  ctx.restore();
}

// ---------- 選單畫面的背景：夜空、星星、月亮 ----------
function menuBg() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#120d30'); sky.addColorStop(1, '#2b2150');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.6})`; circ(rnd(i + 40) * W, rnd(i + 90) * H, 1 + rnd(i) * 1.2); ctx.fill(); }
}
function menuTitle(s, back) {
  txt(s, W / 2, 58, 40, '#ffe46b', 'center', 9);
  bigButton(1070, 26, 170, 54, '返回', () => { SFX.click(); back(); }, '#fff6e8', 22);
}
function card(x, y, w, h) { rrect(x, y + 6, w, h, 28); ctx.fillStyle = OUT; ctx.fill(); rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5); }

// ---------- 彈出視窗：數字鍵盤、確認、說明 ----------
// pad：{ title, sub, val, ok(v) }，ok 回傳錯誤訊息就留在鍵盤上，不然就關掉
let modal = null;
function openPad(title, ok, sub = '') { modal = { kind: 'pad', title, sub, val: '', ok, err: '', errT: -9 }; }
function openConfirm(title, lines, yesLabel, yes, opt = {}) { modal = Object.assign({ kind: 'confirm', title, lines, yesLabel, yes }, opt); }
function openInfo(title, lines) { modal = { kind: 'info', title, lines }; }
function padKey(k) {
  const m = modal;
  if (!m || m.kind !== 'pad') return;
  if (k === 'del') { m.val = m.val.slice(0, -1); SFX.click(); return; }
  if (k === 'ok') {
    if (!m.val) { SFX.fizzle(); return; }
    modal = null;
    const err = m.ok(m.val);
    if (err) { m.err = err; m.errT = T; m.val = ''; modal = m; SFX.fizzle(); }
    return;
  }
  if (m.val.length < 8) { m.val += k; SFX.click(); }
}
function drawModal() {
  const m = modal;
  ctx.fillStyle = 'rgba(16,10,34,.6)'; ctx.fillRect(0, 0, W, H);
  hit(0, 0, W, H, () => {});                              // 擋住後面的按鈕
  if (m.kind === 'pad') {
    const x = 440, y = 95, w = 400, h = 530;
    card(x, y, w, h);
    txt(m.title, x + w / 2, y + 42, 26, OUT);
    if (m.sub) txt(m.sub, x + w / 2, y + 74, 14, '#8a6a9a');
    rrect(x + 60, y + 92, 280, 54, 16); fillStroke('#ffffff', 3);
    if (m.val) for (let i = 0; i < m.val.length; i++) { circ(x + w / 2 + (i - (m.val.length - 1) / 2) * 30, y + 119, 9); ctx.fillStyle = OUT; ctx.fill(); }
    else txt('輸入數字', x + w / 2, y + 120, 18, '#c9bfd3');
    if (m.err && T - m.errT < 3) txt(m.err, x + w / 2, y + 162, 16, '#e8484f');
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
    keys.forEach((k, i) => {
      const bx = x + 44 + (i % 3) * 108, by = y + 180 + Math.floor(i / 3) * 66;
      bigButton(bx, by, 96, 56, k === 'del' ? '刪除' : k === 'ok' ? '確定' : k, () => padKey(k), k === 'ok' ? '#ffe46b' : k === 'del' ? '#ffd0dc' : '#ffffff', k.length > 1 ? 20 : 26);
    });
    bigButton(x + 130, y + 452, 140, 50, '取消', () => { modal = null; SFX.click(); }, '#e8e0f0', 20);
    return;
  }
  const x = 300, w = 680, lineH = 30, h = 176 + m.lines.length * lineH, y = Math.max(30, (H - h) / 2);
  card(x, y, w, h);
  txt(m.title, x + w / 2, y + 46, 28, m.danger ? '#e8484f' : OUT);
  m.lines.forEach((l, i) => txt(l, x + 50, y + 92 + i * lineH, 18, '#5a4a6a', 'left'));
  const by = y + h - 80;
  if (m.kind === 'info') { bigButton(x + w / 2 - 100, by, 200, 56, '知道了', () => { modal = null; SFX.click(); }, '#ffe46b', 22); return; }
  bigButton(x + 60, by, 250, 56, m.noLabel || '取消', () => { modal = null; SFX.click(); }, '#fff6e8', 22);
  bigButton(x + w - 310, by, 250, 56, m.yesLabel, () => { modal = null; m.yes(); }, m.danger ? '#ff9fb0' : '#ffe46b', 22);
}

// ============================================================
//  遊戲時間限制：戰鬥累計玩幾分鐘後，強制休息幾分鐘（休息完才能繼續玩）
//  和《星帽小法師：守護糖霜城》共用同一份設定（兩款遊戲在同一個網站底下），
//  所以換一款遊戲玩，時間也會接著算；家長密碼、秘技開關也是共用的
// ============================================================
const REST_KEY = 'starhat_wizard_rest_v1';
function loadRest() {
  let r;
  try { r = JSON.parse(localStorage.getItem(REST_KEY)); } catch (e) { r = null; }
  if (!r || typeof r !== 'object') r = {};
  r.acc = +r.acc || 0; r.until = +r.until || 0; r.last = +r.last || 0;
  r.cfg = Object.assign({ on: true, play: 10, rest: 5, pw: '98765', cheats: true }, r.cfg);
  return r;
}
let rest = loadRest();
let restSaveT = 0;
function saveRest() { try { localStorage.setItem(REST_KEY, JSON.stringify(rest)); } catch (e) {} }
const resting = () => rest.cfg.on && rest.until > Date.now();
let restDone = resting();                     // 休息畫面還開著（休息中，或休息完還沒按「繼續玩」）
// 另一個分頁（例如《守護糖霜城》）改了設定或開始休息，這裡也跟著更新
window.addEventListener('storage', e => { if (e.key === REST_KEY) { rest = loadRest(); if (resting()) restDone = true; } });
const REST = { get play() { return rest.cfg.play * 60; }, get rest() { return rest.cfg.rest * 60; } };
const PLAY_OPTS = [5, 10, 15, 20, 30, 45, 60], REST_OPTS = [1, 3, 5, 10, 15, 20];
const cheatsOn = () => rest.cfg.cheats !== false;
function tickPlayTime(dt) {
  if (!rest.cfg.on) return;
  const now = Date.now();
  if (now - rest.last > REST.rest * 1000) rest.acc = 0;     // 已經離開超過休息時間，等於休息過了
  const before = rest.acc;
  rest.last = now; rest.acc += dt;
  if (before < REST.play - 60 && rest.acc >= REST.play - 60) say('owl', '再 1 分鐘就要休息囉！這一場加油咕！', 4);
  if (rest.acc >= REST.play) {
    rest.acc = 0; rest.until = now + REST.rest * 1000; restDone = true;
    saveRest();
    return;
  }
  restSaveT -= dt;
  if (restSaveT <= 0) { restSaveT = 5; saveRest(); }
}
// 每一格畫面都會呼叫：計時、休息時讓遊戲停住
function metaTick(dt) {
  if (note) { note.t += dt; if (note.t >= note.dur) note = null; }
  if (resting() || restDone) {
    if (G && state === 'play' && !G.over) G.paused = true;
    hold = null; pointer.down = false;
    return;
  }
  if (!SIM && state === 'play' && G && !G.paused && !G.over && !showHelp) tickPlayTime(dt);
  if (!SIM && !modal) achvTick(dt);
}
function askParent(ok) {
  openPad('請輸入家長密碼', v => { if (v !== rest.cfg.pw) return '密碼不對，請再試一次'; ok(); }, '這裡是給家長用的喔');
}
function drawRest() {
  const left = Math.max(0, Math.ceil((rest.until - Date.now()) / 1000));
  ctx.fillStyle = 'rgba(16,10,34,.86)'; ctx.fillRect(0, 0, W, H);
  hit(0, 0, W, H, () => {});                              // 休息中擋住所有按鈕
  card(340, 90, 600, 540);
  drawOwl(640, 330, T, 0, 2.4);
  if (left > 0) {
    for (let i = 0; i < 3; i++) { const p = (T * 0.5 + i / 3) % 1; ctx.globalAlpha = 1 - p; txt('z', 690 + p * 40 + i * 8, 210 - p * 50, 20 + i * 6, '#7a4fe0'); }
    ctx.globalAlpha = 1;
    txt('休息時間到囉！', 640, 150, 42, '#7a4fe0', 'center', 8, '#fff6e8');
    txt(`已經玩了 ${rest.cfg.play} 分鐘，讓眼睛休息一下吧`, 640, 372, 22, OUT);
    txt(`${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`, 640, 446, 72, '#e8484f');
    txt('看看遠方、喝口水、站起來伸展一下', 640, 518, 20, '#7a6a8a');
    txt('時間到了才能繼續玩', 640, 552, 18, '#9a8fae');
    bigButton(800, 572, 120, 40, '家長解鎖', () => { SFX.click(); askParent(() => { rest.until = 0; rest.acc = 0; saveRest(); notice('已結束休息'); }); }, '#e8e0f0', 15);
  } else {
    txt('休息結束！', 640, 150, 42, '#3f9a45', 'center', 8, '#fff6e8');
    txt('眼睛休息好了，繼續加油吧！', 640, 400, 24, OUT);
    bigButton(490, 480, 300, 76, '繼續玩', () => {
      SFX.click(); restDone = false;
      if (state === 'play' && G && !G.over) G.paused = false;
    }, '#7be38a', 30);
  }
}

// ---------- 家長設定畫面 ----------
function goParent() { state = 'parent'; aim = null; info = null; hold = null; showHelp = false; G = null; setMusic('title'); }
function drawParent() {
  menuBg();
  menuTitle('家長設定', goTitle);
  card(170, 98, 940, 580);
  const c = rest.cfg;
  const row = (y, label, hint) => {
    rrect(200, y, 880, 60, 18); fillStroke('#ffffff', 3);
    txt(label, 228, y + 31, 22, OUT, 'left');
    if (hint) { ctx.font = `900 22px ${FONT}`; txt(hint, 244 + ctx.measureText(label).width, y + 32, 15, '#9a8fae', 'left'); }
  };
  const toggle = (y, on, act) => bigButton(870, y + 7, 180, 46, on ? '開啟中' : '已關閉', () => { SFX.click(); act(); saveRest(); }, on ? '#7be38a' : '#d9d0e4', 20);
  const step = (opts, key, d) => { const i = opts.indexOf(c[key]); c[key] = opts[Math.max(0, Math.min(opts.length - 1, (i < 0 ? 1 : i) + d))]; saveRest(); SFX.click(); };
  const stepper = (y, opts, key) => {
    bigButton(780, y + 7, 56, 46, '－', () => step(opts, key, -1), '#ffffff', 26);
    txt(c[key] + ' 分鐘', 912, y + 31, 24, '#e8484f');
    bigButton(994, y + 7, 56, 46, '＋', () => step(opts, key, 1), '#ffffff', 26);
  };
  const [r1, r2, r3, r4, r5] = [118, 190, 262, 334, 406];
  row(r1, '遊戲時間限制', '戰鬥累計玩一段時間後，要休息才能繼續');
  toggle(r1, c.on, () => { c.on = !c.on; if (!c.on) { rest.until = 0; restDone = false; } });
  row(r2, '每次可以玩');
  stepper(r2, PLAY_OPTS, 'play');
  row(r3, '休息時間');
  stepper(r3, REST_OPTS, 'rest');
  row(r4, '目前狀態');
  const left = Math.max(0, Math.ceil((rest.until - Date.now()) / 1000));
  const fresh = Date.now() - rest.last > REST.rest * 1000, played = fresh ? 0 : Math.floor(rest.acc);
  txt(!c.on ? '沒有限制' : left > 0 ? `休息中，還剩 ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : `這一輪已玩 ${Math.floor(played / 60)} 分 ${played % 60} 秒`, 380, r4 + 31, 20, '#7a6a8a', 'left');
  bigButton(870, r4 + 7, 180, 46, left > 0 ? '結束休息' : '重新計時', () => {
    rest.until = 0; rest.acc = 0; restDone = false; saveRest(); SFX.click(); notice(left > 0 ? '已結束休息' : '已重新計時');
  }, '#ffd27a', 20);
  row(r5, '秘技', '戰鬥中的隱藏按鈕');
  bigButton(700, r5 + 7, 150, 46, '有哪些？', () => { SFX.click(); openInfo('秘技（每個都要連點 3 下）', CHEAT_LIST); }, '#e8e0f0', 18);
  toggle(r5, cheatsOn(), () => { c.cheats = !cheatsOn(); notice(c.cheats ? '秘技已開啟' : '秘技已關閉'); });
  bigButton(470, 490, 340, 58, '更改家長密碼', () => { SFX.click(); changePassword(); }, '#c9a8ff', 22);
  txt('這些設定和《星帽小法師：守護糖霜城》共用：兩款遊戲的時間會一起算，密碼也一樣。', 640, 584, 16, '#7a6a8a');
  txt('設定存在這台裝置的瀏覽器裡。忘記密碼可以清除瀏覽器的網站資料（遊戲進度要先存成檔案）。', 640, 614, 16, '#9a8fae');
  txt('只計算戰鬥中的時間；選單、劇情、暫停都不算。', 640, 644, 16, '#9a8fae');
}
function changePassword() {
  openPad('輸入新密碼', a => {
    if (!/^\d{4,8}$/.test(a)) return '密碼要是 4～8 位數字';
    openPad('再輸入一次新密碼', b => {
      if (a !== b) { notice('兩次輸入的密碼不一樣，請重新設定'); return; }
      rest.cfg.pw = a; saveRest(); SFX.star(); notice('密碼已更改');
    });
  }, '4～8 位數字');
}

// ============================================================
//  秘技：戰鬥畫面裡的隱藏按鈕，都要在同一個地方連點 3 下（每下間隔 0.6 秒內），
//  避免孩子不小心點到。家長設定可以全部關掉。畫面上不顯示。
// ============================================================
const CHEAT_LIST = [
  '點左上角的時鐘：時間倒轉 10 分鐘',
  '點上方的糖晶數字：糖晶 +200',
  '點上方的魔力條：魔力回滿，魔法冷卻歸零',
  '點營地的星星旗子：免費派出一隻薑餅巨人（不用等解鎖）',
  '點維維：再放一次星辰隕落（不佔用每場一次的 R）',
  '在咕咕雜貨鋪點左上角的星塵：星塵 +1000',
  '用秘技過關一樣會記錄星星。',
];
const TAP_N = 3, TAP_GAP = 600;
let tapRun = { id: '', n: 0, t: 0 };
function tripleTap(id, fn) {
  return () => {
    const now = performance.now();
    tapRun = tapRun.id === id && now - tapRun.t < TAP_GAP ? { id, n: tapRun.n + 1, t: now } : { id, n: 1, t: now };
    if (tapRun.n >= TAP_N) { tapRun = { id: '', n: 0, t: 0 }; if (G && !G.over && !G.paused) fn(); }
  };
}
function drawCheats() {
  if (!cheatsOn() || !G || G.over || G.paused || showHelp) return;
  hit(12, 10, 150, 52, tripleTap('clock', cheatRewind));
  hit(176, 10, 162, 52, tripleTap('gold', () => {
    G.gold += 200; G.incomePulse = 0.6;
    addText(250, 160, '+200 糖晶', '#ffe46b', 22); SFX.coin();
  }));
  hit(342, 10, 164, 52, tripleTap('mp', () => {
    G.mp = G.mpMax; for (const k in G.cd) G.cd[k] = 0;
    addText(420, 160, '魔力回滿！', '#7ad7ff', 22); SFX.heal();
  }));
  if (aim) return;                                      // 正在瞄準魔法時，點營地要能施法
  hit(146, VIVI.y - 94, 62, 96, tripleTap('flag', () => {
    G.queue.unshift('giant');
    addText(178, VIVI.y - 110, '薑餅巨人來助陣！', '#ffd27a', 20);
    burst(178, VIVI.y - 74, 14, '#ffd84d', 160, 5, 'star'); SFX.send();
  }));
  hit(72, VIVI.y - 96, 66, 100, tripleTap('vivi', () => {
    const had = G.ult;
    G.ult = 1; castSpell('ult'); G.ult = had;
  }));
}
// 時鐘秘技：換維維倒轉時間（已經過去的事件不會再發生，已經解鎖的夥伴也不會鎖回去）
function cheatRewind() {
  G.peak = Math.max(G.peak || 0, G.min);
  G.t = Math.max(0, G.t - 10 * MIN_SEC); G.min = G.t / MIN_SEC;
  addText(130, 160, '時間倒轉 10 分鐘！', '#d9b8ff', 22);
  for (let i = 0; i < 3; i++) ring(42, 36, 40 + i * 30, '#c9a8ff', 0.6, 0.2);
  say('vivi', '時間倒轉！這次換我用鐘錶匠的招數！', 2.5);
  SFX.rewind();
}

// ============================================================
//  存檔檔案：把進度存成 .json，或從檔案讀回來（和《守護糖霜城》的做法一樣）
// ============================================================
const SAVE_FILE_ID = 'starhat-offense';
function starsOf(s) { let n = 0; for (const L of LEVELS) for (const k of DIFF_KEYS) n += (s.best[L.id] && s.best[L.id][k]) || 0; return n; }
function saveFileName() {
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  return `午夜前的反攻存檔_${starsOf(save)}星_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}.json`;
}
// 檢查檔案內容，整理成乾淨的存檔；不對就回傳 null
function parseSaveFile(text) {
  let o;
  try { o = JSON.parse(text); } catch (e) { return null; }
  if (!o || o.game !== SAVE_FILE_ID || !o.save || typeof o.save !== 'object') return null;
  const s = o.save, isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  if (!isObj(s.best) || !Number.isInteger(s.unlocked) || s.unlocked < 1) return null;
  const best = {};
  for (const L of LEVELS) {
    const b = s.best[L.id];
    if (!isObj(b)) continue;
    best[L.id] = {};
    for (const k of DIFF_KEYS) { const v = b[k] | 0; if (v > 0) best[L.id][k] = Math.min(3, v); }
  }
  const seen = {};
  if (isObj(s.seen)) for (const L of LEVELS) if (s.seen[L.id]) seen[L.id] = true;
  const clean = Object.assign(freshSave(), {
    best, seen, unlocked: s.unlocked, sel: s.sel | 0, diff: s.diff,
    seenIntro: !!s.seenIntro, seenEnd: !!s.seenEnd, seenIntro10: !!s.seenIntro10, seenEnd10: !!s.seenEnd10,
    dust: s.dust, dustInit: !!s.dustInit, up: s.up, items: s.items, use: s.use, spells: s.spells,   // 交給 fixShopSave 整理
    gear: s.gear, owned: s.owned, achv: s.achv, achvNote: s.achvNote,                             // 交給 fixStyleSave 整理
  });
  if (isObj(s.rec)) Object.assign(clean.rec, s.rec);
  return { s: clean, savedAt: +o.savedAt || 0 };
}
function progressLine(s) {
  const i = Math.max(0, Math.min(LEVELS.length, s.unlocked) - 1);
  return `星星 ${starsOf(s)} / ${LEVELS.length * 9}　開放到 第${LEVELS[i].ch === 9 ? '九' : '十'}章${lvTitle(i)}`;
}
async function exportSaveFile() {
  const filename = saveFileName(), data = JSON.stringify({ game: SAVE_FILE_ID, version: SAVE_VER, savedAt: Date.now(), save }, null, 2);
  // 在 claude.ai 開啟時要透過平台存檔（會先問玩家）；其他地方直接下載
  const dl = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (dl) {
    try { await dl.save({ filename, data }); notice('存檔檔案已儲存'); }
    catch (e) { notice(e && e.code === 'declined' ? '已取消存檔' : e && e.code === 'rate_limited' ? '請稍等一下再試' : '這裡無法儲存檔案'); }
    return;
  }
  const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  notice('存檔檔案已下載');
}
const fileInput = document.createElement('input');
fileInput.type = 'file'; fileInput.accept = '.json,application/json'; fileInput.style.display = 'none';
document.body.appendChild(fileInput);
fileInput.addEventListener('change', () => {
  const f = fileInput.files && fileInput.files[0];
  fileInput.value = '';
  if (!f) return;
  const bad = () => { notice('這不是《午夜前的反攻》的存檔檔案'); SFX.fizzle(); };
  if (f.size > 1024 * 1024) { bad(); return; }
  const r = new FileReader();
  r.onerror = bad;
  r.onload = () => {
    const p = parseSaveFile(String(r.result));
    if (!p) { bad(); return; }
    const when = p.savedAt ? new Date(p.savedAt) : null;
    openConfirm('要讀取這個存檔嗎？', [
      '檔案：' + (f.name.length > 30 ? f.name.slice(0, 29) + '…' : f.name),
      when ? `存檔時間：${when.getFullYear()}/${when.getMonth() + 1}/${when.getDate()} ${when.getHours()}:${String(when.getMinutes()).padStart(2, '0')}` : '存檔時間：不知道',
      progressLine(p.s),
      '讀取後，目前這台裝置上的進度會被取代。',
    ], '讀取', () => applySave(p.s));
  };
  r.readAsText(f);
});
// 換成另一份存檔（音樂、音效開關是這台裝置的設定，不跟著換）
function applySave(s) {
  const { muted, musicOff } = save;
  save = s; save.muted = muted; save.musicOff = musicOff;
  fixSave(); writeSave();
  SFX.star(); notice('已讀取存檔');
}
function resetProgress() {
  applySave(freshSave());
  notice('已重置進度');
}
function goSaveFile() { state = 'savefile'; aim = null; info = null; hold = null; showHelp = false; G = null; setMusic('title'); }
function drawSaveFile() {
  menuBg();
  menuTitle('存檔／讀取', goLevels);
  card(170, 98, 940, 580);
  // 目前的進度
  rrect(200, 120, 880, 196, 20); fillStroke('#ffffff', 3);
  drawOwl(268, 292, T, 0, 1.15);
  drawWizard(352, 300, 1.05, T, 0, '#ffd84d');
  txt('目前的進度', 450, 156, 24, '#7a4fe0', 'left');
  txt(progressLine(save), 450, 198, 20, OUT, 'left');
  const r = save.rec;
  txt(`過關 ${r.wins} 次・派出夥伴 ${r.sent} 隻・打中核心 ${r.breach} 點`, 450, 236, 18, '#7a6a8a', 'left');
  txt('遊戲會自動存在這台裝置的瀏覽器裡。', 450, 274, 16, '#9a8fae', 'left');
  bigButton(230, 346, 400, 78, '存成檔案', () => { SFX.click(); exportSaveFile(); }, '#ffe46b', 28);
  bigButton(650, 346, 400, 78, '讀取檔案', () => { SFX.click(); fileInput.click(); }, '#bfe8ff', 28);
  txt('存成檔案可以備份，也可以帶到別台電腦、手機繼續玩。檔案可以存很多份。', 640, 466, 17, '#5a4a6a');
  txt('讀取檔案時會先讓你確認，確認後目前的進度才會被取代。', 640, 496, 17, '#5a4a6a');
  txt('清除瀏覽器資料或換一台裝置，自動存檔就不會跟著走，記得先存成檔案。', 640, 526, 17, '#5a4a6a');
  bigButton(860, 580, 200, 54, '重置進度', () => {
    SFX.click();
    openConfirm('要重置進度嗎？', ['所有星星、關卡進度和看過的劇情都會消失，而且不能復原。', '建議先按「存成檔案」備份一份。'],
      '確定重置', resetProgress, { danger: true });
  }, '#ffc2cc', 20);
}

// ---------- 畫在最上層：提示、休息畫面、彈出視窗 ----------
function drawMeta() {
  if (state === 'play') drawCheats();
  if (resting() || restDone) drawRest();
  if (modal) drawModal();
  drawNotice();
}
// 鍵盤：彈出視窗、休息畫面優先處理；回傳 true 表示已經處理掉
function metaKey(e) {
  if (modal) {
    if (modal.kind === 'pad') {
      if (/^[0-9]$/.test(e.key)) padKey(e.key);
      else if (e.key === 'Backspace') padKey('del');
      else if (e.key === 'Enter') padKey('ok');
    }
    if (e.key === 'Escape') modal = null;
    e.preventDefault();
    return true;
  }
  if (resting() || restDone) return true;
  if (e.key === 'Escape' && state === 'parent') { goTitle(); return true; }
  if (e.key === 'Escape' && ['savefile', 'shop', 'book', 'achv'].includes(state)) { goLevels(); return true; }
  return false;
}
