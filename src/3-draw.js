
// ============================================================
//  背景：每一層樓有自己的主題（快取成一張圖）
// ============================================================
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// 法杖印記：魔法落點先放大再慢慢淡掉
function drawStamp(s) {
  const k = s.t / s.dur, pop = Math.min(1, s.t / 0.12), a = (1 - k) * 0.85, sc = 0.7 + 0.3 * pop + k * 0.15;
  ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.scale(sc, sc); ctx.globalAlpha = a;
  if (s.kind === 'rainbow') {
    ['#ff6a8a', '#ffb03d', '#ffe46b', '#7be38a', '#7ad7ff', '#a98bff'].forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 14, 50 - i * 5, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); });
  } else if (s.kind === 'gear') {
    drawGear(0, 0, 30, 10, s.t * 3, 'rgba(255,216,77,.85)', 3); circ(0, 0, 9); fillStroke('rgba(255,246,232,.9)', 2.5);
  } else if (s.kind === 'crystal') {
    for (let i = 0; i < 6; i++) { ctx.save(); ctx.rotate(i * Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(6, -18); ctx.lineTo(0, -38); ctx.lineTo(-6, -18); ctx.closePath(); fillStroke('rgba(200,240,255,.9)', 2); ctx.restore(); }
  } else if (s.kind === 'paw') {
    ell(0, 10, 17, 14); fillStroke('#ff9fc8', 3, '#ffffff');
    for (const [x, y] of [[-19, -10], [-7, -22], [7, -22], [19, -10]]) { ell(x, y, 7, 8); fillStroke('#ff9fc8', 3, '#ffffff'); }
  } else if (s.kind === 'comet') {
    drawGlow(0, 0, 50, '#ff8a3d', 0.7);
    for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4, r1 = 14 + k * 30; ctx.strokeStyle = i % 2 ? '#ffd84d' : '#ff8a3d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r1, Math.sin(an) * r1); ctx.lineTo(Math.cos(an) * (r1 + 14), Math.sin(an) * (r1 + 14)); ctx.stroke(); }
    drawStar(0, 0, 14, '#fff0a0', OUT, 2.5);
  } else if (s.kind === 'moon') {
    drawGlow(0, 0, 44, '#fff4b0', 0.5); crescentPath(0, 0, 28); fillStroke('rgba(255,244,176,.9)', 3);
  } else if (s.kind === 'star') {
    drawGlow(0, 0, 50, '#ffe46b', 0.6); drawStar(0, 0, 30, 'rgba(255,228,107,.9)', OUT, 3); drawStar(0, 0, 12, '#ffffff', OUT, 0);
  }
  ctx.restore();
}
// 章節服裝的粒子
function drawSuitPart(p) {
  const r = p.size * (p.shape === 'paw' ? 1.4 : 1);
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
  if (p.shape === 'gear') drawGear(0, 0, r * 1.2, 6, 0, p.color, 1.5);
  else if (p.shape === 'feather') {
    ctx.beginPath(); ctx.moveTo(0, -r * 2); ctx.quadraticCurveTo(r * 1.1, 0, 0, r * 2); ctx.quadraticCurveTo(-r * 1.1, 0, 0, -r * 2); ctx.closePath();
    ctx.fillStyle = p.color; ctx.fill(); ctx.strokeStyle = '#7af0e0'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -r * 2); ctx.lineTo(0, r * 2.4); ctx.stroke();
  } else if (p.shape === 'candy') {
    ctx.fillStyle = p.color; circ(0, 0, r); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(-r * 2, -r * 0.8); ctx.lineTo(-r * 2, r * 0.8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(r, 0); ctx.lineTo(r * 2, -r * 0.8); ctx.lineTo(r * 2, r * 0.8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.7); ctx.lineTo(r * 0.5, r * 0.7); ctx.stroke();
  } else if (p.shape === 'spark') {
    drawGlow(0, 0, r * 3, p.color, 0.5); ctx.fillStyle = p.color; ctx.beginPath(); ctx.moveTo(0, -r * 1.8); ctx.lineTo(r * 0.5, 0); ctx.lineTo(0, r * 1.8); ctx.lineTo(-r * 0.5, 0); ctx.closePath(); ctx.fill();
  } else if (p.shape === 'snow') snowflake(0, 0, r * 1.3, p.color);
  else if (p.shape === 'orb') { ctx.fillStyle = p.color; circ(0, 0, r * 0.9); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; circ(-r * 0.3, -r * 0.3, r * 0.3); ctx.fill(); }
  else if (p.shape === 'shard') { ctx.beginPath(); ctx.moveTo(0, -r * 1.8); ctx.lineTo(r * 0.6, 0); ctx.lineTo(0, r * 1.8); ctx.lineTo(-r * 0.6, 0); ctx.closePath(); ctx.fillStyle = p.color; ctx.fill(); ctx.strokeStyle = 'rgba(90,140,200,.6)'; ctx.lineWidth = 1; ctx.stroke(); }
  else if (p.shape === 'moon') { crescentPath(0, 0, r * 1.2); ctx.fillStyle = p.color; ctx.fill(); }
  else if (p.shape === 'page') {
    rrect(-r, -r * 1.3, r * 2, r * 2.6, 1.5); ctx.fillStyle = p.color; ctx.fill(); ctx.strokeStyle = 'rgba(58,42,74,.5)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); for (let k = -1; k <= 1; k++) { ctx.moveTo(-r * 0.6, k * r * 0.6); ctx.lineTo(r * 0.6, k * r * 0.6); } ctx.stroke();
  } else if (p.shape === 'paw') {
    ctx.fillStyle = p.color; ell(0, r * 0.4, r * 0.9, r * 0.75); ctx.fill();
    for (const [x, y] of [[-r * 0.9, -r * 0.5], [-r * 0.3, -r * 1.05], [r * 0.3, -r * 1.05], [r * 0.9, -r * 0.5]]) { circ(x, y, r * 0.35); ctx.fill(); }
  } else drawStar(0, 0, r * 1.3, p.color, OUT, 0);
  ctx.restore();
}
function gGear(g, x, y, r, n, rot, color) {
  g.save(); g.translate(x, y); g.rotate(rot); g.beginPath();
  for (let i = 0; i < n * 2; i++) g.arc(0, 0, i % 2 ? r : r * 1.22, i * Math.PI / n, (i + 1) * Math.PI / n);
  g.closePath(); g.fillStyle = color; g.fill();
  g.globalCompositeOperation = 'destination-out'; circ(0, 0, r * 0.4, g); g.fill();
  g.restore();
}
const THEME = {
  yard:  { bg: '#2b2150', glow: 'rgba(140,110,230,.30)', road: ['#c9a46a', '#f3e2b8'], cob: ['#e6d0a0', '#ead8ae'] },
  hall:  { bg: '#211a3f', glow: 'rgba(110,140,230,.26)', road: ['#8a7ab8', '#ddd2f2'], cob: ['#c9bce8', '#d2c6ec'] },
  sand:  { bg: '#35243f', glow: 'rgba(240,170,110,.24)', road: ['#c98f4a', '#f6dca0'], cob: ['#ecc888', '#f1d294'] },
  works: { bg: '#1e2238', glow: 'rgba(110,200,230,.20)', road: ['#6a7090', '#c9ccdc'], cob: ['#b2b6cc', '#bcc0d4'] },
  top:   { bg: '#141032', glow: 'rgba(160,130,255,.30)', road: ['#c9a46a', '#f3e2b8'], cob: ['#e6d0a0', '#ead8ae'] },
  // 第十章：夢之彼岸
  shore:  { bg: '#283460', glow: 'rgba(130,200,255,.22)', road: ['#c9a46a', '#f6e6c0'], cob: ['#e8d4a8', '#efdcb4'] },
  pier:   { bg: '#10264a', glow: 'rgba(120,180,255,.24)', road: ['#7a4a2e', '#c98f5a'], plank: true },
  forest: { bg: '#1c2c36', glow: 'rgba(140,230,190,.16)', road: ['#8a7a5a', '#dccca4'], cob: ['#c9b890', '#d4c49c'] },
  ferry:  { bg: '#16203e', glow: 'rgba(160,150,255,.24)', road: ['#7a4a2e', '#c98f5a'], plank: true },
  // 第十一章：夢魘之心
  candy:  { bg: '#341a44', glow: 'rgba(255,130,200,.26)', road: ['#c86a9e', '#ffd6ea'], cob: ['#f7b8d6', '#fbc6e0'] },
  mirror: { bg: '#1c1c42', glow: 'rgba(170,190,255,.26)', road: ['#6a76b8', '#d6dcff'], cob: ['#bcc6f0', '#c8d0f6'] },
  cloud:  { bg: '#1a2142', glow: 'rgba(210,180,255,.24)', road: ['#a898d8', '#f4f0ff'], cob: ['#e2dcf8', '#ebe6ff'] },
  heart:  { bg: '#1a0d2c', glow: 'rgba(255,80,170,.26)', road: ['#7a3a8a', '#d8a4e2'], cob: ['#c890d4', '#d09ad8'] },
  // 第十二章：虛空裂縫
  rift:   { bg: '#10142e', glow: 'rgba(122,240,255,.18)', road: ['#4a5a8a', '#b8c8ec'], cob: ['#9aaad8', '#a8b8e0'] },
  abyss:  { bg: '#0c0e26', glow: 'rgba(120,140,255,.20)', road: ['#3a4a7a', '#a8b4e0'], cob: ['#8a98cc', '#96a4d4'] },
  vortex: { bg: '#130c2e', glow: 'rgba(160,110,255,.24)', road: ['#5a4a8a', '#c4b8ec'], cob: ['#a898d8', '#b4a6e0'] },
  gate:   { bg: '#080818', glow: 'rgba(122,90,255,.26)', road: ['#3a3a6a', '#9a9ad0'], cob: ['#7a7ab8', '#8686c2'] },
  // 第十三章：流星之巔
  slope:  { bg: '#1c1a3c', glow: 'rgba(255,190,120,.18)', road: ['#8a6a5a', '#ecd6bc'], cob: ['#d8bca0', '#e2c8aa'] },
  shadow: { bg: '#111a2a', glow: 'rgba(150,120,255,.20)', road: ['#4a5a6a', '#bcc8d4'], cob: ['#9eacbc', '#a8b6c4'] },
  forge:  { bg: '#231a30', glow: 'rgba(255,150,90,.22)', road: ['#6a5a6a', '#d6c6cc'], cob: ['#b8a6b0', '#c2b2ba'] },
  throne: { bg: '#0e0a20', glow: 'rgba(169,139,255,.26)', road: ['#3e3466', '#aa9cda'], cob: ['#8a7cc0', '#9688ca'] },
  // 第十四章：霜雪之國
  snow:   { bg: '#24345a', glow: 'rgba(200,235,255,.26)', road: ['#7a90b8', '#f4f9ff'], cob: ['#dce8f6', '#e8f0fa'] },
  lake:   { bg: '#1c2e56', glow: 'rgba(170,220,255,.24)', road: ['#7a90b8', '#f4f9ff'], cob: ['#d6e4f4', '#e2ecf8'] },
  cave:   { bg: '#16203c', glow: 'rgba(130,210,255,.22)', road: ['#5a6a90', '#d4e2f2'], cob: ['#b4c6dc', '#c0d0e4'] },
  palace: { bg: '#1a2c52', glow: 'rgba(190,240,255,.30)', road: ['#6a86b8', '#eef6ff'], cob: ['#cfe0f4', '#dae8f8'] },
  // 第十五章：月蝕之夜
  roof:      { bg: '#161634', glow: 'rgba(255,240,184,.16)', road: ['#6a4e6a', '#e2c8d8'], cob: ['#c8a8bc', '#d2b4c6'] },
  yarnland:  { bg: '#2a1a40', glow: 'rgba(255,160,210,.20)', road: ['#8a5a8a', '#f2d4ea'], cob: ['#dcb4d0', '#e4c0da'] },
  milky:     { bg: '#0e1030', glow: 'rgba(230,230,255,.20)', road: ['#5a5a8a', '#dcdcf4'], cob: ['#b8b8dc', '#c4c4e4'] },
  moonplate: { bg: '#100c28', glow: 'rgba(255,240,184,.24)', road: ['#4a3e6a', '#d0c4e8'], cob: ['#a898cc', '#b4a6d4'] },
};
// 積雪的松樹
function snowPine(g, x, y, sc) {
  g.fillStyle = 'rgba(0,10,40,.3)'; ell(x + 6 * sc, y + 2, 26 * sc, 8 * sc, g); g.fill();
  g.fillStyle = '#4a3a3a'; g.fillRect(x - 4 * sc, y - 16 * sc, 8 * sc, 16 * sc);
  for (const [w, top, bot] of [[30, 70, 12], [24, 92, 40], [17, 112, 66]]) {
    g.beginPath(); g.moveTo(x, y - top * sc); g.lineTo(x + w * sc, y - bot * sc); g.lineTo(x - w * sc, y - bot * sc); g.closePath(); fillStroke('#2e5a5a', 3, OUT, g);
    g.beginPath(); g.moveTo(x, y - top * sc); g.lineTo(x + w * 0.45 * sc, y - (top - (top - bot) * 0.45) * sc); g.lineTo(x - w * 0.45 * sc, y - (top - (top - bot) * 0.45) * sc); g.closePath(); g.fillStyle = '#f4f9ff'; g.fill();
  }
}
// 雪堆
function drift(g, x, y, r) { g.fillStyle = 'rgba(0,10,40,.25)'; ell(x, y + 4, r * 1.1, r * 0.3, g); g.fill(); g.beginPath(); g.moveTo(x - r, y); g.quadraticCurveTo(x - r * 0.4, y - r * 0.6, x, y - r * 0.35); g.quadraticCurveTo(x + r * 0.5, y - r * 0.7, x + r, y); g.closePath(); fillStroke('#eef6ff', 2.5, OUT, g); }
// 屋頂上的煙囪
function chimney(g, x, y) { rrect(x - 14, y - 40, 28, 42, 4, g); fillStroke('#7a4a4a', 3, OUT, g); rrect(x - 18, y - 46, 36, 10, 3, g); fillStroke('#9a5a5a', 3, OUT, g); }
// 毛線球（地上的裝飾）
function yarnBall(g, x, y, r, c) {
  circ(x, y, r, g); fillStroke(c, 3, OUT, g);
  g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2;
  for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(x, y, r * 0.85, r * 0.35, 0.6 + k * 0.35, 0, Math.PI * 2); g.stroke(); }
}
// 掉在地上的小星星碎片
function shard(g, x, y, r, c) {
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.7); }
  g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 2; g.strokeStyle = OUT; g.stroke();
}
// 遠方的山（背景上緣）
function farPeaks(g, color, seed) {
  g.beginPath(); g.moveTo(0, HUD_H + 120);
  for (let x = 0; x <= W; x += 80) g.lineTo(x, HUD_H + 40 + rnd(x + seed) * 70);
  g.lineTo(W, HUD_H + 120); g.closePath(); g.fillStyle = color; g.fill();
}
// 虛空的星空地板：小星星＋發青光的裂縫
function voidFloor(g, seed, crack) {
  for (let i = 0; i < 110; i++) {
    g.fillStyle = `rgba(${i % 3 ? '200,220,255' : '122,240,255'},${0.15 + rnd(i + seed) * 0.45})`;
    circ(rnd(i + seed + 11) * W, HUD_H + rnd(i + seed + 37) * (BAR_Y - HUD_H + 40), 0.8 + rnd(i + seed + 5) * 1.6, g); g.fill();
  }
  g.lineCap = 'round';
  for (let i = 0; i < crack; i++) {
    let x = 160 + rnd(i + seed + 70) * 1000, y = 150 + rnd(i + seed + 90) * 440;
    g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rnd(i * 7 + k + seed) - 0.5) * 60; y += (rnd(i * 5 + k + seed + 3) - 0.3) * 30; g.lineTo(x, y); }
    g.lineWidth = 6; g.strokeStyle = 'rgba(122,240,255,.08)'; g.stroke();
    g.lineWidth = 2; g.strokeStyle = 'rgba(160,245,255,.35)'; g.stroke();
  }
}
// 漂浮的碎石塊（上面長著水晶）
function voidRock(g, x, y, r, crystal) {
  g.fillStyle = 'rgba(0,0,10,.35)'; ell(x, y + r * 0.9, r * 1.1, r * 0.3, g); g.fill();
  g.beginPath(); g.moveTo(x - r, y - r * 0.2); g.lineTo(x - r * 0.5, y - r * 0.6); g.lineTo(x + r * 0.6, y - r * 0.55); g.lineTo(x + r, y - r * 0.1); g.lineTo(x + r * 0.3, y + r * 0.6); g.lineTo(x - r * 0.4, y + r * 0.5); g.closePath();
  fillStroke('#2a2c58', 3, OUT, g);
  g.beginPath(); g.moveTo(x - r, y - r * 0.2); g.lineTo(x - r * 0.5, y - r * 0.6); g.lineTo(x + r * 0.6, y - r * 0.55); g.lineTo(x + r, y - r * 0.1); g.closePath(); g.fillStyle = '#4a4e8a'; g.fill();
  if (crystal) {
    g.beginPath(); g.moveTo(x - 6, y - r * 0.4); g.lineTo(x - 2, y - r * 0.4 - crystal); g.lineTo(x + 4, y - r * 0.4); g.closePath(); fillStroke('#7af0ff', 2, OUT, g);
    g.beginPath(); g.moveTo(x + 4, y - r * 0.45); g.lineTo(x + 10, y - r * 0.45 - crystal * 0.6); g.lineTo(x + 14, y - r * 0.4); g.closePath(); fillStroke('#c9a0ff', 2, OUT, g);
  }
}
const LAKE = { x: 694, y: 318, rx: 232, ry: 128 };      // 渡鴉渡口中央的湖
// 小小的海浪線
function waveLine(g, x0, x1, y, amp, len, phase) {
  g.beginPath();
  for (let x = x0; x <= x1; x += 6) g.lineTo(x, y + Math.sin((x + phase) / len * Math.PI * 2) * amp);
  g.stroke();
}
// 地上的大鐘面（前庭的拱門地板、頂樓的整片鐘面都用它）
function floorClock(g, cx, cy, rx, ry, color, hands) {
  g.save(); g.translate(cx, cy); g.scale(1, ry / rx);
  circ(0, 0, rx, g); g.fillStyle = color; g.fill();
  g.lineWidth = rx * 0.06; g.strokeStyle = 'rgba(201,164,106,.55)'; g.stroke();
  circ(0, 0, rx * 0.8, g); g.lineWidth = 2; g.stroke();
  g.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    g.lineWidth = i % 3 ? rx * 0.03 : rx * 0.06;
    g.beginPath(); g.moveTo(Math.cos(a) * rx * 0.86, Math.sin(a) * rx * 0.86); g.lineTo(Math.cos(a) * rx * 0.95, Math.sin(a) * rx * 0.95); g.stroke();
  }
  if (hands) {
    g.strokeStyle = 'rgba(201,164,106,.6)';
    const ha = (11 + 55 / 60) / 12 * Math.PI * 2 - Math.PI / 2, ma = 55 / 60 * Math.PI * 2 - Math.PI / 2;
    g.lineWidth = rx * 0.09; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ha) * rx * 0.45, Math.sin(ha) * rx * 0.45); g.stroke();
    g.lineWidth = rx * 0.05; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ma) * rx * 0.7, Math.sin(ma) * rx * 0.7); g.stroke();
    circ(0, 0, rx * 0.09, g); g.fillStyle = 'rgba(201,164,106,.7)'; g.fill();
  }
  g.restore();
}
function paintBg(g) {
  const th = LV.theme, P = THEME[th];
  g.fillStyle = P.bg; g.fillRect(0, 0, W, H);
  const lg = g.createRadialGradient(620, 380, 80, 620, 380, 760);
  lg.addColorStop(0, P.glow); lg.addColorStop(1, 'rgba(10,6,30,0)');
  g.fillStyle = lg; g.fillRect(0, 0, W, H);
  if (th === 'yard') {
    // 菱形地磚、苔蘚、嵌在地上的齒輪、拱門裡的大鐘地板（指針停在 11 點 55 分）
    g.strokeStyle = 'rgba(255,255,255,.045)'; g.lineWidth = 2;
    for (let i = -H; i < W + H; i += 56) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + H, H); g.moveTo(i, H); g.lineTo(i + H, 0); g.stroke(); }
    for (let i = 0; i < 34; i++) {
      const x = rnd(i) * W, y = HUD_H + rnd(i + 50) * (BAR_Y - HUD_H);
      g.fillStyle = i % 3 ? 'rgba(70,58,130,.55)' : 'rgba(60,96,130,.35)';
      ell(x, y, 26 + rnd(i + 9) * 40, 12 + rnd(i + 3) * 16, g); g.fill();
    }
    for (const [x, y, r, n, c] of [[128, 170, 34, 10, 'rgba(201,164,106,.22)'], [760, 116, 26, 9, 'rgba(201,164,106,.18)'], [990, 574, 30, 10, 'rgba(201,164,106,.2)'],
      [380, 560, 22, 8, 'rgba(201,164,106,.18)'], [1230, 520, 40, 11, 'rgba(201,164,106,.16)'], [680, 640, 26, 9, 'rgba(201,164,106,.15)']]) gGear(g, x, y, r, n, x * 0.01, c);
    floorClock(g, 462, 338, 98, 98, '#35296a', true);
  } else if (th === 'hall') {
    // 室內迴廊：方磚地板、上方一排柱子
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 2;
    for (let x = 0; x < W; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 14; y < H; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(90,70,160,.35)'; ell(rnd(i + 7) * W, HUD_H + rnd(i + 70) * (BAR_Y - HUD_H), 30 + rnd(i) * 40, 10 + rnd(i + 2) * 10, g); g.fill(); }
    for (let x = 40; x < W; x += 150) {
      g.fillStyle = 'rgba(60,46,110,.9)'; g.fillRect(x - 16, 70, 32, 64);
      g.fillStyle = 'rgba(110,90,180,.8)'; g.fillRect(x - 22, 126, 44, 12);
      g.fillStyle = 'rgba(201,164,106,.35)'; g.fillRect(x - 16, 92, 32, 4);
    }
    g.fillStyle = 'rgba(120,40,90,.28)'; rrect(470, 300, 420, 120, 40, g); g.fill();
  } else if (th === 'sand') {
    // 沙漏大廳：一堆一堆的沙丘、地上的沙漏圖案
    for (let i = 0; i < 40; i++) {
      const x = rnd(i + 31) * W, y = HUD_H + rnd(i + 91) * (BAR_Y - HUD_H);
      g.fillStyle = i % 2 ? 'rgba(200,140,90,.16)' : 'rgba(150,100,140,.22)';
      ell(x, y, 40 + rnd(i + 5) * 60, 10 + rnd(i + 8) * 14, g); g.fill();
    }
    g.strokeStyle = 'rgba(255,220,160,.07)'; g.lineWidth = 2;
    for (let y = 90; y < H; y += 26) { g.beginPath(); for (let x = 0; x <= W; x += 20) g.lineTo(x, y + Math.sin(x * 0.02 + y) * 5); g.stroke(); }
    for (const [x, y, sc] of [[470, 380, 1.4], [1180, 190, 0.8], [130, 200, 0.9]]) {
      g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha = 0.3;
      g.beginPath(); g.moveTo(-36, -60); g.lineTo(36, -60); g.lineTo(0, 0); g.lineTo(36, 60); g.lineTo(-36, 60); g.lineTo(0, 0); g.closePath();
      g.fillStyle = '#f6dca0'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#c98f4a'; g.stroke();
      g.globalAlpha = 1; g.restore();
    }
  } else if (th === 'works') {
    // 發條工坊：鐵板地、鉚釘、管線
    g.strokeStyle = 'rgba(180,200,240,.07)'; g.lineWidth = 2;
    for (let x = 0; x < W; x += 96) for (let y = 70; y < H; y += 72) {
      g.strokeRect(x + 3, y + 3, 90, 66);
      g.fillStyle = 'rgba(180,200,240,.12)';
      for (const [dx, dy] of [[10, 10], [84, 10], [10, 62], [84, 62]]) { circ(x + dx, y + dy, 2.5, g); g.fill(); }
    }
    g.lineCap = 'round';
    for (const [pts, c] of [[[[0, 120], [180, 120], [180, 70]], 'rgba(201,164,106,.4)'], [[[1280, 600], [1120, 600], [1120, 640]], 'rgba(122,215,255,.25)'], [[[960, 70], [960, 120], [1280, 120]], 'rgba(255,140,140,.25)']]) {
      g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.lineWidth = 14; g.strokeStyle = c; g.stroke();
    }
    for (const [x, y, r] of [[640, 640, 34], [80, 210, 26], [1230, 250, 30]]) gGear(g, x, y, r, 9, x, 'rgba(201,164,106,.2)');
  } else if (th === 'top') {
    // 鐘面頂樓：夜空、月亮、整片地板就是一個大鐘面
    for (let i = 0; i < 90; i++) { const x = rnd(i + 400) * W, y = rnd(i + 500) * H; g.fillStyle = `rgba(255,255,255,${0.2 + rnd(i + 600) * 0.5})`; circ(x, y, 0.8 + rnd(i + 700) * 1.4, g); g.fill(); }
    const mg = g.createRadialGradient(150, 160, 10, 150, 160, 120); mg.addColorStop(0, 'rgba(255,240,190,.35)'); mg.addColorStop(1, 'rgba(255,240,190,0)');
    g.fillStyle = mg; g.fillRect(0, 0, 400, 400);
    g.beginPath(); g.arc(150, 160, 44, 0.5 * Math.PI, 1.5 * Math.PI); g.arc(166, 160, 38, 1.5 * Math.PI, 0.5 * Math.PI, true); g.closePath(); g.fillStyle = '#fff0b8'; g.fill();
    const S = LV.spiral;
    floorClock(g, S.cx, S.cy + 6, S.rx + 64, S.ry + 50, '#2c2160', false);
  } else if (th === 'shore') {
    // 迷霧海岸：上面是夜晚的海，下面是沙灘，散著貝殼和海星
    const sea = g.createLinearGradient(0, 60, 0, 190);
    sea.addColorStop(0, '#0e1d42'); sea.addColorStop(1, '#1e3f74');
    g.fillStyle = sea;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 150);
    for (let x = W; x >= 0; x -= 20) g.lineTo(x, 150 + Math.sin(x * 0.012) * 18 + Math.sin(x * 0.031) * 8);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(190,230,255,.18)'; g.lineWidth = 2;
    for (let y = 84; y < 150; y += 16) waveLine(g, 0, W, y, 3, 60, y * 7);
    for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,240,190,.35)'; g.fillRect(1100 + Math.sin(i) * 20 - 10, 74 + i * 6, 20 + rnd(i) * 30, 2); }
    for (let i = 0; i < 46; i++) {
      const x = rnd(i + 11) * W, y = 180 + rnd(i + 61) * (BAR_Y - 180);
      g.fillStyle = i % 2 ? 'rgba(255,230,200,.08)' : 'rgba(90,110,180,.22)';
      ell(x, y, 30 + rnd(i + 3) * 50, 8 + rnd(i + 5) * 10, g); g.fill();
    }
    for (let i = 0; i < 16; i++) {
      const x = 260 + rnd(i + 201) * 980, y = 190 + rnd(i + 301) * 390;
      if (i % 2) { g.save(); g.translate(x, y); g.rotate(rnd(i) * 3); g.fillStyle = 'rgba(255,170,150,.45)'; g.beginPath();
        for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, r = k % 2 ? 3 : 8; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.restore(); }
      else { g.fillStyle = 'rgba(255,240,230,.4)'; g.beginPath(); g.arc(x, y, 7, Math.PI, 0); g.closePath(); g.fill(); }
    }
  } else if (th === 'pier' || th === 'ferry') {
    // 水面：月光的漣漪、睡蓮；渡口的中央有一座湖
    if (th === 'pier') {
      g.strokeStyle = 'rgba(160,200,255,.10)'; g.lineWidth = 2;
      for (let y = 80; y < H; y += 22) waveLine(g, 0, W, y, 3, 80, y * 13);
      for (let i = 0; i < 22; i++) { g.fillStyle = 'rgba(255,240,190,.25)'; g.fillRect(640 + Math.sin(i * 1.7) * 40 - 20, 120 + i * 18, 26 + rnd(i) * 40, 2.5); }
      for (let i = 0; i < 9; i++) {
        const x = 180 + rnd(i + 77) * 1040, y = 150 + rnd(i + 88) * 420;
        g.fillStyle = 'rgba(90,170,120,.55)'; g.beginPath(); g.arc(x, y, 12, 0.2, Math.PI * 1.9); g.lineTo(x, y); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,190,220,.7)'; circ(x + 3, y - 3, 4, g); g.fill();
      }
    } else {
      for (let i = 0; i < 40; i++) {
        const x = rnd(i + 401) * W, y = HUD_H + rnd(i + 451) * (BAR_Y - HUD_H);
        g.fillStyle = i % 3 ? 'rgba(70,80,140,.35)' : 'rgba(60,120,110,.25)';
        ell(x, y, 26 + rnd(i + 9) * 44, 9 + rnd(i + 2) * 12, g); g.fill();
      }
      ell(LAKE.x, LAKE.y + 6, LAKE.rx + 10, LAKE.ry + 10, g); g.fillStyle = 'rgba(10,6,30,.4)'; g.fill();
      const lg2 = g.createRadialGradient(LAKE.x, LAKE.y - 30, 20, LAKE.x, LAKE.y, LAKE.rx);
      lg2.addColorStop(0, '#2a4a86'); lg2.addColorStop(1, '#14284e');
      ell(LAKE.x, LAKE.y, LAKE.rx, LAKE.ry, g); g.fillStyle = lg2; g.fill(); g.lineWidth = 4; g.strokeStyle = OUT; g.stroke();
      g.save(); ell(LAKE.x, LAKE.y, LAKE.rx - 4, LAKE.ry - 4, g); g.clip();
      g.strokeStyle = 'rgba(170,210,255,.14)'; g.lineWidth = 2;
      for (let y = LAKE.y - LAKE.ry; y < LAKE.y + LAKE.ry; y += 18) waveLine(g, LAKE.x - LAKE.rx, LAKE.x + LAKE.rx, y, 2.5, 70, y * 9);
      for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(255,240,190,.3)'; g.fillRect(LAKE.x - 14 + Math.sin(i * 2) * 26, LAKE.y - 110 + i * 14, 24 + rnd(i + 5) * 26, 2.5); }
      g.restore();
      // 湖裡的小石島（空地）
      for (const sl of SLOTS) {
        const dx = (sl.x - LAKE.x) / LAKE.rx, dy = (sl.y - LAKE.y) / LAKE.ry;
        if (dx * dx + dy * dy > 1.05) continue;
        ell(sl.x, sl.y + 2, 44, 18, g); g.fillStyle = '#4a4a6e'; g.fill(); g.lineWidth = 3; g.strokeStyle = OUT; g.stroke();
        ell(sl.x, sl.y - 1, 36, 12, g); g.fillStyle = '#5e5e86'; g.fill();
      }
    }
  } else if (th === 'forest') {
    // 沉睡森林：苔蘚地、發光的蘑菇、四周的大樹
    for (let i = 0; i < 50; i++) {
      const x = rnd(i + 501) * W, y = HUD_H + rnd(i + 551) * (BAR_Y - HUD_H);
      g.fillStyle = i % 3 ? 'rgba(60,110,90,.30)' : 'rgba(90,70,140,.25)';
      ell(x, y, 26 + rnd(i + 5) * 46, 9 + rnd(i + 7) * 12, g); g.fill();
    }
    for (let i = 0; i < 26; i++) {
      const x = 240 + rnd(i + 601) * 1000, y = 160 + rnd(i + 651) * 420;
      g.strokeStyle = 'rgba(120,200,140,.35)'; g.lineWidth = 2.5; g.lineCap = 'round';
      for (const a of [-0.5, 0, 0.5]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * 9, y - Math.cos(a) * 12); g.stroke(); }
    }
    for (const [x, y, r] of [[150, 120, 70], [320, 96, 56], [860, 92, 64], [1010, 110, 50], [1240, 150, 70], [1220, 560, 60], [60, 250, 54], [1250, 380, 46]]) {
      g.fillStyle = 'rgba(10,6,30,.35)'; ell(x, y + r * 0.7, r * 0.9, r * 0.3, g); g.fill();
      g.fillStyle = '#3a2a2a'; g.fillRect(x - 7, y, 14, r * 0.7);
      for (const [dx, dy, k] of [[-r * 0.4, 0, 0.6], [r * 0.4, -4, 0.62], [0, -r * 0.35, 0.7]]) {
        circ(x + dx, y + dy, r * k, g); g.fillStyle = '#26483e'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(58,42,74,.8)'; g.stroke();
      }
    }
    for (let i = 0; i < 10; i++) {
      const x = 240 + rnd(i + 701) * 1000, y = 170 + rnd(i + 751) * 400;
      const gr = g.createRadialGradient(x, y - 4, 1, x, y - 4, 20); gr.addColorStop(0, 'rgba(160,255,220,.35)'); gr.addColorStop(1, 'rgba(160,255,220,0)');
      g.fillStyle = gr; g.fillRect(x - 20, y - 24, 40, 40);
      g.fillStyle = '#e8f0ff'; g.fillRect(x - 1.5, y - 6, 3, 7);
      g.beginPath(); g.arc(x, y - 6, 6, Math.PI, 0); g.closePath(); g.fillStyle = '#7af0d0'; g.fill();
    }
  }
  else if (th === 'candy') {
    // 糖果惡夢：融化的拐杖糖、棒棒糖、軟糖，地上灑滿彩色糖粒（有些糖已經被惡夢染黑了）
    for (let i = 0; i < 140; i++) {
      const x = rnd(i + 801) * W, y = HUD_H + rnd(i + 851) * (BAR_Y - HUD_H);
      g.fillStyle = ['rgba(255,160,210,.5)', 'rgba(160,220,255,.45)', 'rgba(255,230,140,.45)', 'rgba(120,60,150,.5)'][i % 4];
      g.save(); g.translate(x, y); g.rotate(rnd(i) * 3); g.fillRect(-4, -1.5, 8, 3); g.restore();
    }
    for (const [x, y, r, c] of [[300, 210, 26, '#ff8fb8'], [880, 150, 22, '#8fd4ff'], [1110, 560, 24, '#ffe46b'], [620, 560, 20, '#b98bff'], [230, 330, 18, '#7be3a8'], [1000, 230, 20, '#ff8fb8']]) {
      g.fillStyle = 'rgba(10,6,30,.35)'; ell(x, y + 8, r * 1.2, r * 0.4, g); g.fill();
      g.beginPath(); g.moveTo(x - r, y + 4); g.quadraticCurveTo(x - r, y - r * 1.3, x, y - r * 1.3); g.quadraticCurveTo(x + r, y - r * 1.3, x + r, y + 4); g.closePath();
      fillStroke(c, 3, OUT, g); g.fillStyle = 'rgba(255,255,255,.45)'; ell(x - r * 0.4, y - r * 0.8, r * 0.25, r * 0.15, g); g.fill();
    }
    // 拐杖糖（有的歪掉了）
    for (const [x, y, a] of [[330, 140, -0.2], [790, 590, 0.3], [1150, 150, 0.15], [610, 120, -0.35]]) {
      g.save(); g.translate(x, y); g.rotate(a); g.lineCap = 'round';
      g.beginPath(); g.moveTo(0, 50); g.lineTo(0, -10); g.arc(14, -10, 14, Math.PI, 0); g.lineWidth = 14; g.strokeStyle = OUT; g.stroke();
      g.lineWidth = 9; g.strokeStyle = '#fff6e8'; g.stroke();
      g.setLineDash([6, 6]); g.strokeStyle = '#ff5a8a'; g.stroke(); g.setLineDash([]);
      g.restore();
    }
    // 棒棒糖
    for (const [x, y, c] of [[200, 160, '#ff8fb8'], [960, 600, '#9fd8ff'], [1230, 420, '#c9a0ff'], [480, 600, '#ffd84d']]) {
      g.fillStyle = '#fff6e8'; g.fillRect(x - 2, y, 4, 40);
      circ(x, y, 20, g); fillStroke(c, 3, OUT, g);
      g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3; g.beginPath();
      for (let a = 0; a < 12; a += 0.3) g.lineTo(x + Math.cos(a) * a * 1.5, y + Math.sin(a) * a * 1.5); g.stroke();
    }
    // 惡夢的黑色糖漿
    for (const [x, y] of [[560, 300], [820, 250], [1060, 520]]) {
      g.fillStyle = 'rgba(40,10,60,.55)'; ell(x, y, 46, 16, g); g.fill();
      g.fillStyle = 'rgba(255,90,180,.35)'; ell(x - 12, y - 4, 8, 3, g); g.fill();
    }
  } else if (th === 'mirror') {
    // 鏡子迷宮：六角形的鏡面地板、四周立著大鏡子
    g.strokeStyle = 'rgba(190,200,255,.12)'; g.lineWidth = 2;
    for (let y = HUD_H, r = 0; y < BAR_Y + 30; y += 34, r++) for (let x = (r % 2) * 30 - 30; x < W + 30; x += 60) {
      g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.lineTo(x + Math.cos(a) * 22, y + Math.sin(a) * 15); } g.closePath(); g.stroke();
    }
    for (const [x, y, s2] of [[200, 210, 1], [700, 400, 0.9], [1110, 180, 0.9], [1150, 560, 1], [610, 140, 0.7], [860, 360, 0.75]]) {
      g.save(); g.translate(x, y); g.scale(s2, s2);
      g.fillStyle = 'rgba(10,6,30,.35)'; ell(0, 4, 40, 10, g); g.fill();
      ell(0, -56, 32, 56, g); fillStroke('#c9a46a', 5, OUT, g);
      ell(0, -56, 25, 48, g); const mg = g.createLinearGradient(-25, -100, 25, -10); mg.addColorStop(0, '#e8f0ff'); mg.addColorStop(0.5, '#8a9ae0'); mg.addColorStop(1, '#d0d8ff'); g.fillStyle = mg; g.fill();
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-12, -80); g.lineTo(6, -96); g.moveTo(-14, -64); g.lineTo(12, -86); g.stroke();
      g.fillStyle = 'rgba(200,60,180,.35)'; ell(4, -40, 8, 12, g); g.fill();               // 鏡子裡的影子
      g.restore();
    }
    for (let i = 0; i < 18; i++) {
      const x = 200 + rnd(i + 901) * 980, y = 150 + rnd(i + 951) * 430;
      g.beginPath(); g.moveTo(x, y - 12); g.lineTo(x + 6, y); g.lineTo(x, y + 4); g.lineTo(x - 6, y); g.closePath(); g.fillStyle = 'rgba(200,215,255,.55)'; g.fill();
    }
  } else if (th === 'cloud') {
    // 瞌睡雲梯：一朵一朵的雲、彎彎的月亮、星星
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + rnd(i + 3) * 0.4})`; circ(rnd(i + 1001) * W, HUD_H + rnd(i + 1051) * 520, 1 + rnd(i) * 1.6, g); g.fill(); }
    const cloud = (x, y, k, a) => {
      g.fillStyle = `rgba(230,224,255,${a})`;
      for (const [dx, dy, r] of [[-38, 0, 22], [-12, -14, 28], [20, -8, 24], [44, 2, 18], [0, 6, 24]]) { circ(x + dx * k, y + dy * k, r * k, g); g.fill(); }
    };
    for (let i = 0; i < 22; i++) cloud(rnd(i + 1101) * W, HUD_H + 20 + rnd(i + 1151) * 500, 0.8 + rnd(i + 7) * 1.2, 0.08 + rnd(i + 9) * 0.1);
    for (const [x, y] of [[230, 150], [820, 600], [1100, 560], [600, 120]]) cloud(x, y, 1.3, 0.22);
    g.save(); g.translate(1120, 130); circ(0, 0, 34, g); g.fillStyle = '#fff0b8'; g.fill();
    g.globalCompositeOperation = 'destination-out'; circ(14, -8, 30, g); g.fill(); g.restore();
    g.font = `900 26px ${FONT}`; g.textAlign = 'center'; g.fillStyle = 'rgba(220,210,255,.25)';
    for (const [x, y] of [[300, 420], [900, 120], [1010, 600]]) { g.fillText('Z', x, y); g.font = `900 18px ${FONT}`; g.fillText('z', x + 18, y - 18); g.font = `900 26px ${FONT}`; }
  } else if (th === 'heart') {
    // 夢魘之心：黑色的荊棘、一跳一跳的紫色血管，中央是夢魘的王座
    const hg = g.createRadialGradient(CORE.x, CORE.y - 60, 40, CORE.x, CORE.y - 60, 360);
    hg.addColorStop(0, 'rgba(255,60,160,.22)'); hg.addColorStop(1, 'rgba(255,60,160,0)');
    g.fillStyle = hg; g.fillRect(0, 0, W, H);
    g.lineCap = 'round';
    for (let i = 0; i < 16; i++) {
      const a = rnd(i + 1201) * Math.PI * 2, r0 = 160 + rnd(i + 1251) * 60, r1 = 520;
      g.beginPath(); g.moveTo(CORE.x + Math.cos(a) * r0, CORE.y - 40 + Math.sin(a) * r0 * 0.6);
      g.quadraticCurveTo(CORE.x + Math.cos(a + 0.4) * 340, CORE.y - 40 + Math.sin(a + 0.4) * 210, CORE.x + Math.cos(a) * r1, CORE.y - 40 + Math.sin(a) * r1 * 0.6);
      g.lineWidth = 5; g.strokeStyle = 'rgba(200,70,190,.22)'; g.stroke();
    }
    for (const [x, y, a] of [[180, 180, 0.3], [1120, 150, -0.4], [1180, 560, 0.2], [240, 600, -0.2], [880, 620, 0.1], [520, 110, 0.5]]) {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(-70, 10); g.quadraticCurveTo(0, -40, 70, 0); g.lineWidth = 9; g.strokeStyle = OUT; g.stroke(); g.lineWidth = 5; g.strokeStyle = '#3a2050'; g.stroke();
      for (let k = -2; k <= 2; k++) { const px = k * 26, py = -14 - (2 - Math.abs(k)) * 5; g.beginPath(); g.moveTo(px - 6, py); g.lineTo(px, py - 14); g.lineTo(px + 6, py); g.closePath(); g.fillStyle = '#2a1640'; g.fill(); }
      g.restore();
    }
  }
  else if (th === 'rift') {
    // 星屑廢墟：倒下的星星石柱、漂浮的碎石、地上發青光的裂縫
    voidFloor(g, 1300, 9);
    for (const [x, y, a] of [[220, 200, -0.2], [700, 110, 0.15], [1130, 560, -0.1], [460, 600, 0.2], [990, 110, -0.3]]) {
      g.save(); g.translate(x, y); g.rotate(a);
      g.fillStyle = 'rgba(0,0,10,.35)'; ell(0, 18, 70, 12, g); g.fill();
      rrect(-64, -14, 128, 28, 8, g); fillStroke('#3a3e74', 3, OUT, g);
      for (const cx of [-40, -10, 20, 48]) { g.fillStyle = 'rgba(160,170,230,.35)'; g.fillRect(cx, -14, 3, 28); }
      g.restore();
    }
    for (const [x, y, r, c] of [[1180, 210, 22, 18], [330, 120, 16, 0], [880, 600, 20, 14], [1240, 600, 14, 0], [560, 590, 14, 10]]) voidRock(g, x, y, r, c);
    // 碎掉的大星星
    g.save(); g.translate(170, 610); g.rotate(0.3); g.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 16 : 38; g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.6); }
    g.closePath(); fillStroke('#6a6a9a', 3, OUT, g); g.beginPath(); g.moveTo(-6, -20); g.lineTo(4, -4); g.lineTo(-4, 10); g.lineWidth = 2.5; g.strokeStyle = OUT; g.stroke(); g.restore();
  } else if (th === 'abyss') {
    // 倒影深淵：兩條路中間是看不到底的深淵，裡面倒映著星空
    voidFloor(g, 1400, 6);
    g.save(); g.translate(660, 380); g.scale(1, 0.42);
    const ag = g.createRadialGradient(0, 0, 20, 0, 0, 190); ag.addColorStop(0, '#000008'); ag.addColorStop(0.75, '#0a0a24'); ag.addColorStop(1, '#2a2e60');
    circ(0, 0, 190, g); g.fillStyle = ag; g.fill(); g.lineWidth = 8; g.strokeStyle = OUT; g.stroke(); g.lineWidth = 3; g.strokeStyle = 'rgba(122,240,255,.45)'; g.stroke();
    for (let i = 0; i < 40; i++) { const a = rnd(i + 1450) * Math.PI * 2, r = Math.sqrt(rnd(i + 1480)) * 170; g.fillStyle = `rgba(200,230,255,${0.3 + rnd(i) * 0.5})`; circ(Math.cos(a) * r, Math.sin(a) * r, 1.4 + rnd(i + 3) * 1.6, g); g.fill(); }
    g.restore();
    for (const [x, y, r, c] of [[1180, 560, 20, 16], [210, 210, 18, 12], [960, 150, 16, 0], [470, 150, 14, 10], [1240, 200, 14, 0]]) voidRock(g, x, y, r, c);
  } else if (th === 'vortex') {
    // 吸魔漩渦：地上一大圈螺旋，魔力被捲進中間
    voidFloor(g, 1500, 4);
    g.save(); g.translate(690, 360); g.scale(1, 0.55); g.lineCap = 'round';
    for (let arm = 0; arm < 4; arm++) {
      g.beginPath();
      for (let k = 0; k < 120; k++) { const r = 20 + k * 3.4, a = arm * Math.PI / 2 + k * 0.06; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.lineWidth = 10; g.strokeStyle = 'rgba(150,100,255,.10)'; g.stroke(); g.lineWidth = 2.5; g.strokeStyle = 'rgba(190,160,255,.28)'; g.stroke();
    }
    const vg2 = g.createRadialGradient(0, 0, 4, 0, 0, 70); vg2.addColorStop(0, 'rgba(0,0,10,.9)'); vg2.addColorStop(1, 'rgba(0,0,10,0)');
    circ(0, 0, 70, g); g.fillStyle = vg2; g.fill();
    g.restore();
    for (const [x, y, r, c] of [[210, 180, 18, 14], [1170, 580, 20, 0], [930, 600, 14, 10], [1220, 160, 16, 12], [330, 610, 14, 0]]) voidRock(g, x, y, r, c);
  } else if (th === 'gate') {
    // 虛空之門：四面八方的星光被拉進中央的大門
    const hg = g.createRadialGradient(CORE.x, CORE.y - 80, 40, CORE.x, CORE.y - 80, 420);
    hg.addColorStop(0, 'rgba(122,90,255,.28)'); hg.addColorStop(1, 'rgba(122,90,255,0)');
    g.fillStyle = hg; g.fillRect(0, 0, W, H);
    voidFloor(g, 1600, 0);
    g.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const a = i / 26 * Math.PI * 2 + rnd(i + 1650) * 0.2, r0 = 170 + rnd(i + 1670) * 40, r1 = 700;
      g.beginPath(); g.moveTo(CORE.x + Math.cos(a) * r0, CORE.y - 60 + Math.sin(a) * r0 * 0.6); g.lineTo(CORE.x + Math.cos(a) * r1, CORE.y - 60 + Math.sin(a) * r1 * 0.6);
      g.lineWidth = 2; g.strokeStyle = `rgba(160,200,255,${0.08 + rnd(i) * 0.12})`; g.stroke();
    }
    // 碎掉的星環
    for (const [x, y, r, a] of [[200, 180, 46, 0.3], [1140, 170, 54, -0.3], [1170, 580, 40, 0.2], [250, 610, 36, -0.2]]) {
      g.save(); g.translate(x, y); g.rotate(a); g.scale(1, 0.4);
      g.beginPath(); g.arc(0, 0, r, 0.3, Math.PI * 1.6); g.lineWidth = 9; g.strokeStyle = OUT; g.stroke(); g.lineWidth = 5; g.strokeStyle = '#5a5aa0'; g.stroke();
      g.restore();
    }
    for (const [x, y, r, c] of [[880, 620, 16, 12], [470, 120, 14, 0], [1000, 110, 18, 14]]) voidRock(g, x, y, r, c);
  } else if (th === 'slope') {
    // 流星山道：遠山、岩石坡、到處都是發光的隕石坑
    farPeaks(g, 'rgba(60,50,110,.6)', 1700); farPeaks(g, 'rgba(40,34,80,.7)', 1750);
    for (let i = 0; i < 30; i++) { g.fillStyle = i % 2 ? 'rgba(90,70,110,.35)' : 'rgba(120,90,100,.25)'; ell(rnd(i + 1710) * W, 200 + rnd(i + 1720) * 400, 30 + rnd(i) * 50, 10 + rnd(i + 2) * 14, g); g.fill(); }
    for (const [x, y, r] of [[300, 180, 30], [860, 140, 24], [1160, 560, 34], [620, 610, 26], [190, 610, 22], [1240, 420, 20], [560, 390, 18]]) {
      g.fillStyle = 'rgba(0,0,10,.35)'; ell(x, y, r * 1.25, r * 0.5, g); g.fill();
      ell(x, y, r, r * 0.4, g); g.fillStyle = '#2a2034'; g.fill(); g.lineWidth = 3; g.strokeStyle = OUT; g.stroke();
      ell(x, y - 1, r * 0.9, r * 0.32, g); g.lineWidth = 2; g.strokeStyle = 'rgba(255,170,100,.6)'; g.stroke();
      shard(g, x + r * 0.2, y - 4, 6, '#ffd08a');
    }
    for (const [x, y, r] of [[1110, 120, 22], [140, 250, 18], [980, 600, 16]]) { g.beginPath(); g.moveTo(x - r, y + r * 0.4); g.lineTo(x - r * 0.4, y - r); g.lineTo(x + r * 0.6, y - r * 0.6); g.lineTo(x + r, y + r * 0.4); g.closePath(); fillStroke('#4a3e64', 3, OUT, g); }
  } else if (th === 'shadow') {
    // 影子森林：樹的影子都往奇怪的方向長，影子上還有小小的眼睛
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(40,70,80,.35)'; ell(rnd(i + 1810) * W, 120 + rnd(i + 1820) * 480, 40 + rnd(i) * 50, 12 + rnd(i + 3) * 12, g); g.fill(); }
    for (const [x, y, sc] of [[640, 400, 1.2], [760, 390, 0.9], [540, 410, 0.8], [180, 220, 1], [1150, 180, 1.1], [1200, 600, 0.9], [880, 130, 0.8], [400, 140, 0.9], [980, 610, 0.8]]) {
      // 長長的影子
      g.save(); g.translate(x, y); g.rotate(-0.5 + rnd(x) * 1); g.fillStyle = 'rgba(10,6,30,.55)'; ell(46 * sc, 0, 60 * sc, 13 * sc, g); g.fill();
      g.fillStyle = 'rgba(255,240,120,.7)'; circ(70 * sc, -2, 2.2, g); g.fill(); circ(80 * sc, -2, 2.2, g); g.fill(); g.restore();
      // 樹
      g.fillStyle = '#2a2030'; g.fillRect(x - 5 * sc, y - 30 * sc, 10 * sc, 30 * sc);
      g.beginPath(); g.moveTo(x, y - 100 * sc); g.lineTo(x + 30 * sc, y - 26 * sc); g.lineTo(x - 30 * sc, y - 26 * sc); g.closePath(); fillStroke('#1e3a44', 3, OUT, g);
      g.beginPath(); g.moveTo(x, y - 120 * sc); g.lineTo(x + 22 * sc, y - 64 * sc); g.lineTo(x - 22 * sc, y - 64 * sc); g.closePath(); fillStroke('#28505a', 3, OUT, g);
    }
  } else if (th === 'forge') {
    // 彗星工坊：金屬地板、畫在地上的彗星設計圖、望遠鏡和熔爐
    g.strokeStyle = 'rgba(255,220,200,.05)'; g.lineWidth = 2;
    for (let x = 0; x < W; x += 72) { g.beginPath(); g.moveTo(x, HUD_H); g.lineTo(x, H); g.stroke(); }
    for (let y = HUD_H; y < H; y += 54) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.strokeStyle = 'rgba(255,180,120,.14)'; g.lineWidth = 2;
    for (const [x, y, r] of [[700, 420, 90], [300, 300, 60]]) {
      circ(x, y, r, g); g.stroke(); circ(x, y, r * 0.55, g); g.stroke();
      g.beginPath(); g.moveTo(x - r * 1.3, y); g.lineTo(x + r * 1.3, y); g.moveTo(x, y - r * 1.3); g.lineTo(x, y + r * 1.3); g.stroke();
    }
    for (const [x, y, a] of [[1130, 130, -0.7], [180, 190, -0.5], [1000, 600, -0.9]]) {
      g.save(); g.translate(x, y);
      g.beginPath(); g.moveTo(-14, 20); g.lineTo(0, 0); g.lineTo(14, 20); g.lineWidth = 4; g.strokeStyle = OUT; g.stroke();
      g.rotate(a); rrect(-30, -9, 60, 18, 6, g); fillStroke('#c9a046', 3, OUT, g); rrect(26, -11, 10, 22, 3, g); fillStroke('#8a6a2a', 3, OUT, g); g.restore();
    }
    // 熔爐
    rrect(150, 560, 90, 70, 14, g); fillStroke('#4a3a48', 4, OUT, g); rrect(170, 584, 50, 30, 10, g); g.fillStyle = '#ff8a3d'; g.fill(); g.lineWidth = 3; g.strokeStyle = OUT; g.stroke();
    for (const [x, y] of [[1220, 560], [880, 120], [420, 610]]) shard(g, x, y, 8, '#ffb070');
  } else if (th === 'throne') {
    // 影之王座：放射狀的地磚、黑影柱子，天上一道一道的流星
    const hg = g.createRadialGradient(CORE.x, CORE.y - 80, 40, CORE.x, CORE.y - 80, 460);
    hg.addColorStop(0, 'rgba(169,139,255,.26)'); hg.addColorStop(1, 'rgba(169,139,255,0)');
    g.fillStyle = hg; g.fillRect(0, 0, W, H);
    g.lineWidth = 2;
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.beginPath(); g.moveTo(CORE.x, CORE.y - 40); g.lineTo(CORE.x + Math.cos(a) * 900, CORE.y - 40 + Math.sin(a) * 540); g.strokeStyle = 'rgba(169,139,255,.07)'; g.stroke(); }
    for (const r of [200, 320, 440]) { g.save(); g.translate(CORE.x, CORE.y - 40); g.scale(1, 0.6); circ(0, 0, r, g); g.strokeStyle = 'rgba(169,139,255,.1)'; g.stroke(); g.restore(); }
    for (const [x, y] of [[180, 200], [1160, 190], [1180, 600], [230, 620], [880, 640], [470, 110]]) {
      g.fillStyle = 'rgba(0,0,10,.4)'; ell(x, y + 4, 26, 9, g); g.fill();
      rrect(x - 14, y - 70, 28, 74, 6, g); fillStroke('#22183e', 3, OUT, g);
      { const gg = g.createRadialGradient(x, y - 80, 2, x, y - 80, 26); gg.addColorStop(0, 'rgba(169,139,255,.6)'); gg.addColorStop(1, 'rgba(169,139,255,0)'); g.fillStyle = gg; circ(x, y - 80, 26, g); g.fill(); }
      g.beginPath(); g.arc(x, y - 82, 8, 0.5 * Math.PI, 1.5 * Math.PI); g.arc(x + 3, y - 82, 7, 1.5 * Math.PI, 0.5 * Math.PI, true); g.closePath(); g.fillStyle = '#fff0b8'; g.fill();
    }
  }
  if (th === 'snow' || th === 'lake' || th === 'cave' || th === 'palace') {
    // 雪地：白白的雪堆、腳印
    for (let i = 0; i < 40; i++) { g.fillStyle = i % 3 ? 'rgba(230,242,255,.10)' : 'rgba(255,255,255,.16)'; ell(rnd(i + 2210) * W, HUD_H + rnd(i + 2220) * (H - HUD_H), 30 + rnd(i) * 60, 10 + rnd(i + 2) * 16, g); g.fill(); }
  }
  if (th === 'snow') {
    farPeaks(g, 'rgba(200,225,255,.25)', 2300); farPeaks(g, 'rgba(160,190,235,.3)', 2340);
    for (const [x, y, sc] of [[160, 220, 0.9], [250, 170, 0.7], [720, 120, 0.8], [1110, 130, 0.9], [1230, 560, 1], [700, 600, 0.8], [480, 470, 0.7], [1000, 590, 0.8], [760, 330, 0.7]]) snowPine(g, x, y, sc);
    for (const [x, y, r] of [[300, 600, 40], [880, 620, 34], [1190, 220, 30], [560, 110, 26]]) drift(g, x, y, r);
  } else if (th === 'lake') {
    // 冰湖：中間一大片結冰的湖，有裂痕和倒影
    g.save(); g.translate(690, 380); g.scale(1, 0.62);
    circ(0, 0, 150, g); const lg2 = g.createRadialGradient(-40, -40, 20, 0, 0, 160); lg2.addColorStop(0, '#cfeeff'); lg2.addColorStop(1, '#6aa8d8'); g.fillStyle = lg2; g.fill(); g.lineWidth = 6; g.strokeStyle = '#f4f9ff'; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2;
    for (const [a, b, c, d] of [[-80, -30, -20, 10], [-20, 10, 40, -20], [40, -20, 100, 30], [-20, 10, 0, 80], [10, -90, -10, -40]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
    g.restore();
    for (const [x, y, sc] of [[150, 200, 0.8], [1120, 120, 0.9], [1230, 580, 0.9], [560, 120, 0.7], [880, 380, 0.6]]) snowPine(g, x, y, sc);
    for (const [x, y, r] of [[530, 400, 30], [860, 300, 26], [300, 620, 36]]) drift(g, x, y, r);
  } else if (th === 'cave') {
    // 冰柱洞窟：上方垂下來的冰柱、發光的冰晶
    for (let x = 0; x < W; x += 46) { const h = 30 + rnd(x + 2400) * 60; g.beginPath(); g.moveTo(x, HUD_H); g.lineTo(x + 23, HUD_H + h); g.lineTo(x + 46, HUD_H); g.closePath(); fillStroke('#a8d8f4', 2.5, OUT, g); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 18, HUD_H + 4, 4, h * 0.5); }
    for (const [x, y, sc] of [[180, 230, 1], [1110, 610, 1.2], [620, 620, 0.9], [860, 140, 0.8], [1230, 420, 0.9], [300, 620, 0.8]]) {
      const gg = g.createRadialGradient(x, y - 20, 2, x, y - 20, 50 * sc); gg.addColorStop(0, 'rgba(160,230,255,.45)'); gg.addColorStop(1, 'rgba(160,230,255,0)'); g.fillStyle = gg; circ(x, y - 20, 50 * sc, g); g.fill();
      for (const [dx, h, a] of [[-12, 40, -0.3], [0, 56, 0], [12, 36, 0.3]]) { g.save(); g.translate(x + dx * sc, y); g.rotate(a); g.beginPath(); g.moveTo(-7 * sc, 0); g.lineTo(0, -h * sc); g.lineTo(7 * sc, 0); g.closePath(); fillStroke('#bfeaff', 2.5, OUT, g); g.restore(); }
    }
  } else if (th === 'palace') {
    // 冰晶宮：放射狀的冰磚地板、冰柱子
    g.lineWidth = 2;
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.beginPath(); g.moveTo(CORE.x, CORE.y - 40); g.lineTo(CORE.x + Math.cos(a) * 900, CORE.y - 40 + Math.sin(a) * 540); g.strokeStyle = 'rgba(255,255,255,.08)'; g.stroke(); }
    for (const r of [200, 320, 440]) { g.save(); g.translate(CORE.x, CORE.y - 40); g.scale(1, 0.6); circ(0, 0, r, g); g.strokeStyle = 'rgba(191,232,255,.14)'; g.stroke(); g.restore(); }
    for (const [x, y] of [[180, 200], [1160, 190], [1180, 600], [230, 620], [880, 640], [470, 110]]) {
      g.fillStyle = 'rgba(0,10,40,.35)'; ell(x, y + 4, 26, 9, g); g.fill();
      g.beginPath(); g.moveTo(x - 14, y + 2); g.lineTo(x - 10, y - 70); g.lineTo(x, y - 90); g.lineTo(x + 10, y - 70); g.lineTo(x + 14, y + 2); g.closePath(); fillStroke('#bfe8ff', 3, OUT, g);
      g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x - 4, y - 66, 3, 56);
    }
  } else if (th === 'roof' || th === 'moonplate') {
    if (th === 'roof') {
      // 月光屋頂：一排一排的屋瓦、煙囪、晾衣繩
      for (let y = HUD_H + 20; y < H; y += 36) { g.strokeStyle = 'rgba(255,220,240,.06)'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= W; x += 30) g.arc(x + 15, y, 15, Math.PI, 0); g.stroke(); }
      for (const [x, y] of [[180, 210], [1130, 140], [660, 600], [1000, 610], [420, 130]]) chimney(g, x, y);
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(860, 560); g.quadraticCurveTo(940, 590, 1020, 560); g.stroke();
      for (const [x, c] of [[890, '#ff9fc8'], [930, '#9fe6ff'], [975, '#ffe46b']]) { rrect(x - 8, 572, 16, 20, 3, g); fillStroke(c, 2, OUT, g); }
    } else {
      // 月亮奶盤：一圈一圈的牛奶紋、灑在地上的餅乾屑
      const hg = g.createRadialGradient(CORE.x, CORE.y - 60, 40, CORE.x, CORE.y - 60, 480);
      hg.addColorStop(0, 'rgba(255,240,184,.22)'); hg.addColorStop(1, 'rgba(255,240,184,0)'); g.fillStyle = hg; g.fillRect(0, 0, W, H);
      for (const r of [180, 300, 420, 540]) { g.save(); g.translate(CORE.x, CORE.y - 30); g.scale(1, 0.6); circ(0, 0, r, g); g.lineWidth = 3; g.strokeStyle = 'rgba(255,250,235,.08)'; g.stroke(); g.restore(); }
      for (let i = 0; i < 16; i++) { const x = rnd(i + 2600) * W, y = HUD_H + 30 + rnd(i + 2610) * 500; g.fillStyle = 'rgba(210,160,100,.35)'; circ(x, y, 3 + rnd(i) * 4, g); g.fill(); }
    }
  } else if (th === 'yarnland') {
    // 毛線迷宮：滿地的毛線球和亂七八糟的毛線
    g.lineWidth = 3;
    for (let i = 0; i < 14; i++) { g.strokeStyle = ['rgba(255,150,200,.25)', 'rgba(160,220,255,.22)', 'rgba(255,220,120,.22)'][i % 3]; g.beginPath(); g.moveTo(rnd(i + 2700) * W, HUD_H + rnd(i + 2710) * 520); g.bezierCurveTo(rnd(i + 2720) * W, HUD_H + rnd(i + 2730) * 520, rnd(i + 2740) * W, HUD_H + rnd(i + 2750) * 520, rnd(i + 2760) * W, HUD_H + rnd(i + 2770) * 520); g.stroke(); }
    for (const [x, y, r, c] of [[160, 220, 26, '#ff9fc8'], [700, 130, 22, '#9fe6ff'], [1180, 560, 30, '#ffe46b'], [560, 380, 20, '#b8a0ff'], [880, 360, 24, '#ff9fc8'], [1240, 190, 18, '#7be38a'], [420, 620, 22, '#9fe6ff']]) yarnBall(g, x, y, r, c);
  } else if (th === 'milky') {
    // 銀河牛奶河：天上流下來的星星牛奶
    g.save(); g.globalAlpha = 0.5;
    for (let i = 0; i < 120; i++) { g.fillStyle = i % 4 ? 'rgba(255,255,255,.5)' : 'rgba(255,240,184,.8)'; circ(rnd(i + 2800) * W, HUD_H + rnd(i + 2810) * (H - HUD_H), 0.8 + rnd(i) * 1.6, g); g.fill(); }
    g.restore();
    for (const [x, y] of [[180, 210], [1150, 150], [1180, 600], [880, 620], [420, 130]]) { circ(x, y, 18, g); fillStroke('#d8a060', 3, OUT, g); g.fillStyle = '#7a4a2a'; for (const [dx, dy] of [[-6, -4], [5, -6], [2, 6]]) { circ(x + dx, y + dy, 2.5, g); g.fill(); } }
  }
  // 營地平台
  ell(VIVI.x - 26, VIVI.y + 2, 76, 21, g); g.fillStyle = '#ffe9f3'; g.fill(); g.lineWidth = 4; g.strokeStyle = OUT; g.stroke();
  ell(VIVI.x - 26, VIVI.y + 2, 60, 14, g); g.lineWidth = 2; g.strokeStyle = '#ffb8dc'; g.stroke();
  // 核心底下的廣場（第十章是礁石）
  if (!LV.boss) {
    ell(CORE.x, CORE.y + 4, 104, 30, g); g.fillStyle = LV.ch === 10 ? '#3c4a70' : LV.ch === 11 ? '#3a2458' : LV.ch === 12 ? '#1e2448' : '#463a7c'; g.fill();
    g.lineWidth = 3; g.strokeStyle = LV.ch === 10 ? 'rgba(122,240,224,.5)' : LV.ch === 11 ? 'rgba(255,130,210,.6)' : LV.ch === 12 ? 'rgba(122,240,255,.6)' : 'rgba(201,164,106,.8)'; g.stroke();
  } else if (LV.boss === 'nox') {
    ell(CORE.x, CORE.y + 4, 130, 36, g); g.fillStyle = '#14163a'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(122,240,255,.7)'; g.stroke();
    ell(CORE.x, CORE.y + 4, 104, 26, g); g.lineWidth = 2; g.strokeStyle = 'rgba(190,160,255,.45)'; g.stroke();
  } else if (LV.boss === 'night') {
    ell(CORE.x, CORE.y + 4, 130, 36, g); g.fillStyle = '#2a1640'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,110,200,.7)'; g.stroke();
    ell(CORE.x, CORE.y + 4, 104, 26, g); g.lineWidth = 2; g.strokeStyle = 'rgba(255,170,230,.4)'; g.stroke();
  }
  // 石板路：先畫所有路線的外框，再畫路面，交會的地方才會接得漂亮
  g.lineCap = 'round'; g.lineJoin = 'round';
  const trace = (R, ox = 0, oy = 0) => { g.beginPath(); g.moveTo(R.pts[0].x - 80 + ox, R.pts[0].y + oy); for (const p of R.pts) g.lineTo(p.x + ox, p.y + oy); };
  for (const R of ROUTES) { trace(R, 0, 8); g.strokeStyle = 'rgba(10,4,30,.35)'; g.lineWidth = 70; g.stroke(); }
  for (const R of ROUTES) { trace(R); g.strokeStyle = OUT; g.lineWidth = 66; g.stroke(); }
  for (const R of ROUTES) { trace(R); g.strokeStyle = P.road[0]; g.lineWidth = 58; g.stroke(); }
  for (const R of ROUTES) { trace(R); g.strokeStyle = P.road[1]; g.lineWidth = 48; g.stroke(); }
  let k = 0;
  if (P.plank) {
    // 木頭棧橋：一片一片的木板，兩邊有木樁
    ROUTES.forEach((R, ri) => {
      for (let d = 6; d < R.len - 6; d += 11) {
        const p = pathAt(d, ri), nx = -p.dy, ny = p.dx;
        if (ri > 0 && nearRoute(p, 0, 30)) continue;
        g.beginPath(); g.moveTo(p.x + nx * 24, p.y + ny * 24); g.lineTo(p.x - nx * 24, p.y - ny * 24);
        g.lineWidth = 1.6; g.strokeStyle = 'rgba(70,40,30,.55)'; g.stroke();
        if (rnd(k++) > 0.85) { g.fillStyle = 'rgba(70,40,30,.35)'; circ(p.x + nx * (rnd(k) - 0.5) * 30, p.y + ny * (rnd(k) - 0.5) * 30, 1.6, g); g.fill(); }
      }
      for (let d = 30; d < R.len - 20; d += 96) {
        const p = pathAt(d, ri), nx = -p.dy, ny = p.dx;
        if (ri > 0 && nearRoute(p, 0, 30)) continue;
        for (const sd of [-31, 31]) { circ(p.x + nx * sd, p.y + ny * sd, 6, g); g.fillStyle = '#5a3a26'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = OUT; g.stroke(); }
      }
    });
  } else
  ROUTES.forEach((R, ri) => {
    for (let d = 4; d < R.len - 10; d += 13) {
      const p = pathAt(d, ri), nx = -p.dy, ny = p.dx;
      if (ri > 0 && nearRoute(p, 0, 30)) continue;          // 共用的路段只鋪一次
      for (const off of [-13, 0, 13]) {
        const j = (rnd(k++) - 0.5) * 5, o = off + ((d / 13 | 0) % 2 ? 6 : -6);
        g.fillStyle = rnd(k + 999) > 0.5 ? P.cob[0] : P.cob[1];
        ell(p.x + nx * o + p.dx * j, p.y + ny * o + p.dy * j, 5, 3.4, g); g.fill();
      }
    }
  });
  // 暗角
  const vg = g.createRadialGradient(W / 2, H / 2, 320, W / 2, H / 2, 820);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(8,4,24,.6)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
function nearRoute(p, ri, dist) {
  for (const q of ROUTES[ri].pts) if ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < dist * dist) return true;
  return false;
}
function drawBg() {
  if (!bgCache) bgCache = makeLayer(paintBg);
  ctx.drawImage(bgCache, 0, 0, W, H);
}
// 漂浮的星光微粒
function drawMotes() {
  for (let i = 0; i < 26; i++) {
    const y = BAR_Y - ((i * 61 + T * 14 * (1 + i % 3)) % (BAR_Y - HUD_H));
    const x = (i * 149 + Math.sin(T * 0.8 + i) * 24) % W;
    const a = 0.3 + 0.5 * Math.abs(Math.sin(T * 1.5 + i));
    drawGlow(x, y, 8, i % 2 ? '#ffd0ec' : '#d0e8ff', a);
  }
}

// ============================================================
//  營地、傳送門、鐘塔核心
// ============================================================
let lastSpellColor = '#ffd84d';
function drawPortal() {
  ctx.save(); ctx.translate(PORTAL.x, PORTAL.y); ctx.scale(1, 0.42);
  drawGlow(0, 0, 70, '#ff9fd8', 0.45 + Math.sin(T * 3) * 0.1);
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,190,230,.9)';
  circ(0, 0, 38); ctx.stroke();
  ctx.setLineDash([10, 8]); ctx.lineDashOffset = -T * 40; circ(0, 0, 28); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 5; i++) { const a = T * 1.2 + i * Math.PI * 0.4; drawStar(Math.cos(a) * 33, Math.sin(a) * 33, 6, '#fff0a8', OUT, 0); }
  ctx.restore();
}
function drawCamp() {
  const w = Math.sin(T * 4) * 4;
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(156, VIVI.y - 2); ctx.lineTo(156, VIVI.y - 86); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(158, VIVI.y - 86); ctx.quadraticCurveTo(176, VIVI.y - 92 + w, 198, VIVI.y - 84 + w);
  ctx.lineTo(198, VIVI.y - 62 + w); ctx.quadraticCurveTo(176, VIVI.y - 70 + w, 158, VIVI.y - 64); ctx.closePath();
  fillStroke('#ffd84d', 3);
  drawStar(178, VIVI.y - 75 + w * 0.6, 7, '#ff8fb8', OUT, 2);
  ctx.restore();
  if (!(G && state === 'play' && G.owl && G.owl.state !== 'home')) drawOwl(OWL.x, OWL.y, T, G && G.cast > 0 ? 1 : 0, 0.8);
  drawWizard(VIVI.x, VIVI.y, VIVI_S, T, G && G.cast > 0 ? 1 : 0, G && G.cast > 0 ? lastSpellColor : '#ffd84d');
  if (G && G.pet) drawBattlePet();
  const M = G && state === 'play' ? G.moen : null;
  if (M) {                                               // 莫恩的召喚秘技
    const a = Math.min(1, M.t * 3, (3.2 - M.t) * 3), p = pathAt(150, G.route), open = Math.min(1, Math.max(0, (M.t - 0.4) * 2)) * Math.min(1, (3.2 - M.t) * 2);
    ctx.save(); ctx.globalAlpha = Math.max(0, a);
    ctx.save(); ctx.translate(MOEN_AT.x, MOEN_AT.y + 2); ctx.scale(1, 0.4); ctx.rotate(T * 2);
    ctx.lineWidth = 4; ctx.strokeStyle = '#7af0ff'; circ(0, 0, 46); ctx.stroke(); ctx.setLineDash([8, 6]); circ(0, 0, 36); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 6; i++) { const r = i * Math.PI / 3; drawStar(Math.cos(r) * 41, Math.sin(r) * 41, 5, '#bff8ff', OUT, 0); }
    ctx.restore();
    drawMoen(MOEN_AT.x, MOEN_AT.y, 0.55, T);
    ctx.beginPath(); ctx.moveTo(MOEN_AT.x - 4, MOEN_AT.y - 100); ctx.lineTo(p.x, p.y - 60); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(122,240,255,${0.6 * open})`; ctx.stroke();
    // 星之門
    if (open > 0) {
      ctx.save(); ctx.translate(p.x, p.y - 50); ctx.scale(open, open);
      drawGlow(0, 0, 80, '#7af0ff', 0.6);
      ell(0, 0, 34, 52); ctx.fillStyle = 'rgba(20,40,90,.85)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#bff8ff'; ctx.stroke();
      for (let i = 0; i < 5; i++) { const r = T * 3 + i * 1.26; drawStar(Math.cos(r) * 18, Math.sin(r) * 30, 4, '#fff6c0', OUT, 0); }
      ctx.restore();
    }
    ctx.restore();
  }
}
function drawCore() {
  const c = G && state === 'play' ? G.core : null, ratio = c ? c.hp / c.max : 1;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = G && G.over === 'win' && state === 'play';
  const tm = G && state === 'play' ? G.min : 0;
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (won) ctx.rotate(Math.min(0.08, G.endT * 0.05));
  drawGear(-58, -128, 20, 9, won ? 0 : T * 0.8, '#c9a46a', 3);
  drawGear(60, -158, 15, 8, won ? 0 : -T * 1.1, '#e0c07a', 3);
  rrect(-64, -66, 128, 66, 10); fillStroke('#8a7ab8', 4);
  ctx.strokeStyle = 'rgba(58,42,74,.35)'; ctx.lineWidth = 2;
  for (let y = -50, r = 0; y < 0; y += 16, r++) {
    ctx.beginPath(); ctx.moveTo(-62, y); ctx.lineTo(62, y); ctx.stroke();
    for (let x = -64 + (r % 2 ? 16 : 32); x < 64; x += 32) { ctx.beginPath(); ctx.moveTo(x, y - 16); ctx.lineTo(x, y); ctx.stroke(); }
  }
  rrect(-48, -212, 96, 150, 8); fillStroke('#5a4a96', 4);
  ctx.strokeStyle = '#7a6ab8'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-34, -112); ctx.lineTo(-34, -70); ctx.moveTo(34, -112); ctx.lineTo(34, -70); ctx.stroke();
  for (const x of [-20, 20]) { rrect(x - 7, -110, 14, 22, 7); fillStroke('#ffe9a8', 3); }
  circ(0, -164, 40); ctx.lineWidth = 6; ctx.strokeStyle = '#e0c07a'; ctx.stroke();
  drawClockFace(0, -164, 35, tm, 4);
  ctx.beginPath(); ctx.moveTo(-62, -210); ctx.lineTo(0, -278); ctx.lineTo(62, -210); ctx.closePath(); fillStroke('#2b1f48', 4);
  ctx.strokeStyle = '#8a5ae0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, -222); ctx.lineTo(40, -222); ctx.stroke();
  drawGlow(0, -290, 30, '#b38bff', 0.6);
  ctx.beginPath(); ctx.arc(0, -290, 11, 0.5 * Math.PI, 1.5 * Math.PI); ctx.arc(4, -290, 9, 1.5 * Math.PI, 0.5 * Math.PI, true); ctx.closePath(); fillStroke('#ffd84d', 2.5);
  // 門（夥伴從這裡衝進去）
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(-24, -32); ctx.arc(0, -32, 24, Math.PI, 0); ctx.lineTo(24, 0); ctx.closePath(); fillStroke('#241a3f', 4);
  drawGlow(0, -22, 30, '#b38bff', 0.45 + Math.sin(T * 4) * 0.1);
  // 裂痕
  ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  if (ratio < 0.7) { ctx.beginPath(); ctx.moveTo(-40, -200); ctx.lineTo(-30, -180); ctx.lineTo(-38, -160); ctx.lineTo(-28, -140); ctx.stroke(); }
  if (ratio < 0.45) { ctx.beginPath(); ctx.moveTo(30, -196); ctx.lineTo(40, -170); ctx.lineTo(30, -150); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-50, -54); ctx.lineTo(-38, -40); ctx.lineTo(-46, -22); ctx.stroke(); }
  if (ratio < 0.2) { ctx.beginPath(); ctx.moveTo(-14, -132); ctx.lineTo(0, -120); ctx.lineTo(-6, -100); ctx.lineTo(10, -80); ctx.stroke(); ctx.beginPath(); ctx.moveTo(44, -60); ctx.lineTo(34, -44); ctx.stroke(); }
  if (c && c.flash > 0) { ctx.globalAlpha = Math.min(1, c.flash * 3); rrect(-64, -212, 128, 212, 10); ctx.fillStyle = 'rgba(255,90,130,.45)'; ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
}

// 頂樓：鐘錶匠本人坐在齒輪王座上，他就是核心
function drawBossCore() {
  const play = G && state === 'play', c = play ? G.core : null, B = play ? G.boss : null;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = play && G.over === 'win', wind = B && B.wind > 0, ratio = c ? c.hp / c.max : 1;
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (wind) drawGlow(0, -70, 120, '#ffb03d', 0.5 + Math.sin(T * 10) * 0.15);
  drawGear(0, -86, 62, 14, won ? 0 : T * (wind ? 1.6 : 0.3), '#c9a46a', 4);
  drawGear(-70, -40, 24, 9, won ? 0 : -T * (wind ? 3 : 0.6), '#e0c07a', 3);
  drawGear(72, -54, 20, 8, won ? 0 : -T * (wind ? 3.4 : 0.7), '#e0c07a', 3);
  ell(0, 0, 84, 24); fillStroke('#463a7c', 4);
  rrect(-58, -30, 116, 30, 12); fillStroke('#5a4a96', 4);
  ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-46, -16); ctx.lineTo(46, -16); ctx.stroke();
  ctx.save(); if (won) { ctx.translate(0, -30); ctx.rotate(Math.sin(T * 2) * 0.08); ctx.translate(0, 30); }
  drawClockmaker(0, -28, 1.3, won ? 0 : T * (wind ? 4 : 1));
  ctx.restore();
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(Math.cos(a) * 30, -170 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  if (ratio < 0.5 && !won) { ctx.fillStyle = '#9fe6ff'; ell(-30, -118 + (T * 30) % 20, 3, 5); ctx.fill(); }
  if (B && B.shield > 0) {
    const k = Math.min(1, B.shield, (B.shieldMax - B.shield) * 4);
    ctx.save(); ctx.globalAlpha = 0.85 * k; ctx.translate(0, -80); ctx.rotate(T * 1.5);
    ctx.setLineDash([16, 10]); circ(0, 0, 98); ctx.lineWidth = 9; ctx.strokeStyle = '#e0c07a'; ctx.stroke(); ctx.setLineDash([]);
    circ(0, 0, 98); ctx.fillStyle = 'rgba(255,224,160,.12)'; ctx.fill();
    ctx.restore();
  }
  if (c && c.flash > 0) { drawGlow(0, -80, 90, '#ff8fb8', Math.min(1, c.flash * 4)); }
  ctx.restore();
}
// 第十章的核心：渡鴉的霧燈（燈罩裡的霧被打散，燈就熄了）
function drawLanternCore() {
  const c = G && state === 'play' ? G.core : null, ratio = c ? c.hp / c.max : 1;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = G && G.over === 'win' && state === 'play';
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // 礁石底座與入口
  ctx.beginPath(); ctx.moveTo(-66, 0); ctx.quadraticCurveTo(-70, -40, -40, -58); ctx.lineTo(40, -58); ctx.quadraticCurveTo(70, -40, 66, 0); ctx.closePath(); fillStroke('#4a5684', 4);
  ctx.strokeStyle = 'rgba(58,42,74,.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-50, -30); ctx.lineTo(-30, -36); ctx.moveTo(30, -40); ctx.lineTo(52, -26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-22, -26); ctx.arc(0, -26, 22, Math.PI, 0); ctx.lineTo(22, 0); ctx.closePath(); fillStroke('#1a2240', 4);
  drawGlow(0, -18, 30, '#7af0e0', won ? 0.1 : 0.45 + Math.sin(T * 4) * 0.1);
  // 燈柱
  rrect(-12, -196, 24, 140, 6); fillStroke('#2e3458', 4);
  ctx.strokeStyle = '#5ad0c0'; ctx.lineWidth = 3;
  for (let y = -180; y < -70; y += 34) { ctx.beginPath(); ctx.moveTo(-10, y); ctx.lineTo(10, y + 10); ctx.stroke(); }
  // 燈籠
  const lit = won ? 0 : 1, flick = 0.8 + Math.sin(T * 7) * 0.1;
  if (lit) drawGlow(0, -232, 90, '#7af0e0', 0.45 * flick * (0.5 + ratio * 0.5));
  ctx.beginPath(); ctx.moveTo(-34, -206); ctx.lineTo(34, -206); ctx.lineTo(28, -262); ctx.lineTo(-28, -262); ctx.closePath(); fillStroke('#3b3a6b', 4);
  rrect(-24, -256, 48, 46, 8); fillStroke(lit ? 'rgba(150,245,230,.9)' : 'rgba(90,100,140,.9)', 3);
  if (lit) {
    ctx.save(); rrect(-22, -254, 44, 42, 7); ctx.clip();
    for (let i = 0; i < 4; i++) { const a = T * 1.6 + i * 1.6; ctx.fillStyle = 'rgba(255,255,255,.55)'; ell(Math.cos(a) * 10, -233 + Math.sin(a * 1.3) * 10, 10, 5); ctx.fill(); }
    ctx.fillStyle = '#e8fffb'; ell(0, -230, 6, 10); ctx.fill();
    ctx.restore();
  }
  ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -256); ctx.lineTo(0, -210); ctx.moveTo(-24, -233); ctx.lineTo(24, -233); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -262); ctx.quadraticCurveTo(0, -300, 40, -262); ctx.closePath(); fillStroke('#2e3458', 4);
  circ(0, -294, 7); fillStroke('#5ad0c0', 3);
  // 停在燈上的小烏鴉
  if (!won) { ctx.save(); ctx.translate(26, -276); ctx.scale(-1, 1); drawCrow(0, 0, 0.7, T * 0.15, 1); ctx.restore(); }
  // 裂痕
  ctx.strokeStyle = OUT; ctx.lineWidth = 2.5;
  if (ratio < 0.7) { ctx.beginPath(); ctx.moveTo(-18, -252); ctx.lineTo(-8, -240); ctx.lineTo(-16, -226); ctx.stroke(); }
  if (ratio < 0.45) { ctx.beginPath(); ctx.moveTo(14, -250); ctx.lineTo(6, -232); ctx.lineTo(16, -218); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-54, -40); ctx.lineTo(-40, -26); ctx.stroke(); }
  if (ratio < 0.2) { ctx.beginPath(); ctx.moveTo(-6, -170); ctx.lineTo(6, -150); ctx.lineTo(-4, -130); ctx.stroke(); }
  if (c && c.flash > 0) drawGlow(0, -232, 70, '#ff8fb8', Math.min(1, c.flash * 4));
  ctx.restore();
}
// 渡口：渡鴉本人站在船上，他就是核心；船尾睡著師父
function drawRavenBoss() {
  const play = G && state === 'play', c = play ? G.core : null, B = play ? G.boss : null;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = play && G.over === 'win', storm = B && B.storm > 0;
  const bob = Math.sin(T * 1.4) * 3;
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y + bob); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (storm) drawGlow(0, -60, 140, '#3b2a6b', 0.75);
  ell(0, 6, 120, 18); ctx.fillStyle = 'rgba(10,6,30,.35)'; ctx.fill();
  ctx.strokeStyle = 'rgba(170,210,255,.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { const k = (T * 0.4 + i / 3) % 1; ell(0, 6, 110 + k * 50, 14 + k * 8); ctx.globalAlpha = 1 - k; ctx.stroke(); }
  ctx.globalAlpha = 1;
  // 船身
  ctx.beginPath(); ctx.moveTo(-118, -34); ctx.quadraticCurveTo(-100, 8, 0, 10); ctx.quadraticCurveTo(100, 8, 122, -38); ctx.quadraticCurveTo(0, -18, -118, -34); ctx.closePath();
  fillStroke('#7a4a2e', 4);
  ctx.strokeStyle = 'rgba(58,42,74,.45)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-96, -16); ctx.quadraticCurveTo(0, -2, 100, -18); ctx.stroke();
  // 船頭的燈
  ctx.beginPath(); ctx.moveTo(-110, -30); ctx.lineTo(-126, -96); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#a8703f'; ctx.stroke();
  if (!won) drawGlow(-128, -84, 34, '#7af0e0', 0.6);
  rrect(-136, -94, 16, 20, 4); fillStroke(won ? '#8a90b0' : 'rgba(160,250,235,.9)', 2.5);
  // 船尾睡著的師父
  ctx.save(); ctx.translate(64, -24);
  ell(0, 0, 34, 12); fillStroke('#5a4fb0', 3);
  circ(-26, -6, 11); fillStroke('#ffe3c8', 2.5);
  ctx.beginPath(); ctx.moveTo(-34, -6); ctx.quadraticCurveTo(-30, 8, -16, 6); ctx.quadraticCurveTo(-22, -2, -34, -6); ctx.closePath(); fillStroke('#fbfbff', 2);
  ctx.beginPath(); ctx.moveTo(-36, -14); ctx.quadraticCurveTo(-30, -30, -10, -36); ctx.quadraticCurveTo(-18, -22, -16, -12); ctx.closePath(); fillStroke('#3d3a8a', 2.5);
  if (!won) { const z = (T * 0.8) % 1; ctx.globalAlpha = 1 - z; txt('Z', -20 + z * 14, -40 - z * 26, 12 + z * 8, '#d9e8ff', 'center', 3); ctx.globalAlpha = 1; }
  ctx.restore();
  // 渡鴉
  ctx.save(); if (won) { ctx.translate(-12, -16); ctx.rotate(Math.sin(T * 2) * 0.1); ctx.translate(12, 16); }
  drawRaven(-12, -16, 1.28, won ? 0 : T * (storm ? 3 : 1), false);
  ctx.restore();
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(-12 + Math.cos(a) * 30, -190 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  // 夜帆護盾
  if (B && B.shield > 0) {
    const k = Math.min(1, B.shield, (B.shieldMax - B.shield) * 4);
    ctx.save(); ctx.globalAlpha = 0.85 * k; ctx.translate(-6, -80); ctx.rotate(-T * 1.2);
    for (let i = 0; i < 10; i++) {
      ctx.save(); ctx.rotate(i * Math.PI / 5); ctx.translate(0, -104);
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.quadraticCurveTo(9, 0, 0, 14); ctx.quadraticCurveTo(-9, 0, 0, -14); ctx.closePath(); fillStroke('#2e2c58', 2.5, '#9fb8e0');
      ctx.restore();
    }
    circ(0, 0, 104); ctx.fillStyle = 'rgba(120,140,220,.12)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(160,190,255,.6)'; ctx.stroke();
    ctx.restore();
  }
  if (c && c.flash > 0) drawGlow(-12, -90, 90, '#ff8fb8', Math.min(1, c.flash * 4));
  ctx.restore();
}
// 第十一章的核心：惡夢水晶（打碎它，惡夢就散開了）
function drawCrystalCore() {
  const c = G && state === 'play' ? G.core : null, ratio = c ? c.hp / c.max : 1;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = G && G.over === 'win' && state === 'play';
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round';
  // 台座與入口
  ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-48, -44); ctx.lineTo(48, -44); ctx.lineTo(60, 0); ctx.closePath(); fillStroke('#4a2a6a', 4);
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-20, -22); ctx.arc(0, -22, 20, Math.PI, 0); ctx.lineTo(20, 0); ctx.closePath(); fillStroke('#1a0d2c', 4);
  drawGlow(0, -16, 28, '#ff6ac8', won ? 0.1 : 0.45 + Math.sin(T * 4) * 0.1);
  // 水晶群
  const pulse = won ? 0 : 0.5 + Math.sin(T * 3) * 0.2;
  if (!won) drawGlow(0, -140, 110, '#c060ff', 0.35 + pulse * 0.3);
  const shard = (x, y, w, h, col, tilt) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
    ctx.beginPath(); ctx.moveTo(-w, 0); ctx.lineTo(-w * 0.9, -h * 0.75); ctx.lineTo(0, -h); ctx.lineTo(w * 0.9, -h * 0.75); ctx.lineTo(w, 0); ctx.closePath(); fillStroke(col, 3.5);
    ctx.beginPath(); ctx.moveTo(-w * 0.3, -4); ctx.lineTo(-w * 0.35, -h * 0.7); ctx.lineTo(0, -h * 0.92); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
    ctx.restore();
  };
  shard(-38, -40, 16, 70, won ? '#8a7aa8' : '#8a4ad0', -0.35);
  shard(40, -40, 14, 60, won ? '#8a7aa8' : '#8a4ad0', 0.4);
  shard(0, -40, 30, 200, won ? '#b0a0c8' : '#b45af0', 0);
  if (!won) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(-30, -40); ctx.lineTo(-27, -190); ctx.lineTo(0, -240); ctx.lineTo(27, -190); ctx.lineTo(30, -40); ctx.closePath(); ctx.clip();
    drawGlow(0, -130, 46, '#ff8ad8', 0.6 + pulse * 0.3);
    ctx.fillStyle = '#ffd0f0'; ell(0, -130, 7, 16); ctx.fill();
    ctx.restore();
  }
  // 裂痕
  ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  if (ratio < 0.7) { ctx.beginPath(); ctx.moveTo(-18, -200); ctx.lineTo(-6, -180); ctx.lineTo(-16, -160); ctx.stroke(); }
  if (ratio < 0.45) { ctx.beginPath(); ctx.moveTo(14, -170); ctx.lineTo(4, -150); ctx.lineTo(16, -126); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-40, -40); ctx.lineTo(-30, -26); ctx.stroke(); }
  if (ratio < 0.2) { ctx.beginPath(); ctx.moveTo(-10, -110); ctx.lineTo(6, -94); ctx.lineTo(-4, -70); ctx.stroke(); }
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(Math.cos(a) * 34, -250 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  if (c && c.flash > 0) drawGlow(0, -130, 90, '#ff8fb8', Math.min(1, c.flash * 4));
  ctx.restore();
}
// 夢魘之心：夢魘本人坐鎮，它就是核心
function drawNightBoss() {
  const play = G && state === 'play', c = play ? G.core : null, B = play ? G.boss : null;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = play && G.over === 'win', seal = play && G.seal > 0;
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (seal) drawGlow(0, -110, 170, '#ff4aa8', 0.35 + Math.sin(T * 8) * 0.1);
  // 王座
  rrect(-74, -56, 148, 56, 14); fillStroke('#3a2050', 4);
  ctx.strokeStyle = 'rgba(255,130,210,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, -30); ctx.lineTo(60, -30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-20, -24); ctx.arc(0, -24, 20, Math.PI, 0); ctx.lineTo(20, 0); ctx.closePath(); fillStroke('#12081e', 4);
  drawGlow(0, -16, 26, '#ff6ac8', won ? 0.1 : 0.5);
  const fl = won ? 0 : Math.sin(T * 1.6) * 6;
  drawNightmare(0, -40 + fl, 0.82, won ? T * 0.3 : T, { sad: won, swing: 0 });
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(Math.cos(a) * 36, -270 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  // 惡夢護盾：一圈荊棘
  if (B && B.shield > 0) {
    const k = Math.min(1, B.shield, (B.shieldMax - B.shield) * 4);
    ctx.save(); ctx.globalAlpha = 0.85 * k; ctx.translate(0, -120); ctx.rotate(T * 0.8);
    circ(0, 0, 130); ctx.fillStyle = 'rgba(200,80,200,.12)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#3a1a50'; ctx.stroke();
    for (let i = 0; i < 16; i++) {
      ctx.save(); ctx.rotate(i * Math.PI / 8); ctx.translate(0, -130);
      ctx.beginPath(); ctx.moveTo(-7, 2); ctx.lineTo(0, -16); ctx.lineTo(7, 2); ctx.closePath(); fillStroke('#ff8ad8', 2);
      ctx.restore();
    }
    ctx.restore();
  }
  if (c && c.flash > 0) drawGlow(0, -150, 100, '#ff8fb8', Math.min(1, c.flash * 4));
  ctx.restore();
}
// 第十二章的核心：虛空之門（打壞它，裂縫就關起來了）
function drawVoidCore() {
  const c = G && state === 'play' ? G.core : null, ratio = c ? c.hp / c.max : 1;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = G && G.over === 'win' && state === 'play';
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round';
  // 兩根石柱和拱頂
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sd * 36, 0); ctx.lineTo(sd * 30, -170); ctx.lineTo(sd * 54, -170); ctx.lineTo(sd * 60, 0); ctx.closePath(); fillStroke('#2a2c58', 4);
    ctx.fillStyle = 'rgba(160,170,230,.3)'; ctx.fillRect(sd * 44 - 2, -160, 4, 150);
  }
  ctx.beginPath(); ctx.moveTo(-58, -168); ctx.quadraticCurveTo(0, -250, 58, -168); ctx.lineTo(44, -160); ctx.quadraticCurveTo(0, -228, -44, -160); ctx.closePath(); fillStroke('#3a3e74', 4);
  for (const [x, y] of [[0, -224], [-30, -200], [30, -200]]) drawStar(x, y, 5, ratio < 0.33 && x !== 0 ? '#6a6a9a' : '#7af0ff', OUT, 1.5);
  // 門裡的虛空漩渦
  ctx.save(); ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-30, -160); ctx.quadraticCurveTo(0, -214, 30, -160); ctx.lineTo(34, 0); ctx.closePath();
  if (won) { ctx.fillStyle = '#c8d0f0'; ctx.fill(); }
  else {
    const vg = ctx.createRadialGradient(0, -96, 4, 0, -96, 110); vg.addColorStop(0, '#000008'); vg.addColorStop(0.6, '#2a1a60'); vg.addColorStop(1, '#7a5cff');
    ctx.fillStyle = vg; ctx.fill(); ctx.clip();
    ctx.translate(0, -96); ctx.rotate(-T * 1.2); ctx.strokeStyle = 'rgba(122,240,255,.6)'; ctx.lineWidth = 2.5;
    for (let arm = 0; arm < 3; arm++) { ctx.beginPath(); for (let k = 0; k < 40; k++) { const r = 4 + k * 2.6, a = arm * 2.09 + k * 0.18; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * 1.5); } ctx.stroke(); }
  }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-30, -160); ctx.quadraticCurveTo(0, -214, 30, -160); ctx.lineTo(34, 0); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke();
  if (!won) drawGlow(0, -96, 90, '#7a5cff', 0.3 + Math.sin(T * 3) * 0.1);
  // 裂痕
  ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  if (ratio < 0.7) { ctx.beginPath(); ctx.moveTo(-50, -150); ctx.lineTo(-40, -120); ctx.lineTo(-52, -96); ctx.stroke(); }
  if (ratio < 0.45) { ctx.beginPath(); ctx.moveTo(46, -110); ctx.lineTo(38, -80); ctx.lineTo(50, -56); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10, -232); ctx.lineTo(4, -214); ctx.stroke(); }
  if (ratio < 0.2) { ctx.beginPath(); ctx.moveTo(40, -190); ctx.lineTo(24, -178); ctx.stroke(); }
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(Math.cos(a) * 34, -260 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  if (c && c.flash > 0) drawGlow(0, -110, 90, '#bfa8ff', Math.min(1, c.flash * 4));
  ctx.restore();
}
// 虛空之門：諾克斯本人守在門前
function drawNoxBoss() {
  const play = G && state === 'play', c = play ? G.core : null, B = play ? G.boss : null;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = play && G.over === 'win';
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // 石台
  rrect(-74, -50, 148, 50, 14); fillStroke('#22244a', 4);
  ctx.strokeStyle = 'rgba(122,240,255,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, -26); ctx.lineTo(60, -26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-20, -24); ctx.arc(0, -24, 20, Math.PI, 0); ctx.lineTo(20, 0); ctx.closePath(); fillStroke('#06061a', 4);
  drawGlow(0, -16, 26, '#7a5cff', won ? 0.1 : 0.5);
  const fl = won ? 0 : Math.sin(T * 1.6) * 6, reach = B && B.hand ? Math.min(1, (HAND_WARN - B.hand.t) * 2) : 0;
  drawNox(0, -40 + fl, 0.82, won ? T * 0.3 : T, { sad: won, shield: B && B.shield > 0 ? Math.min(1, B.shield, (B.shieldMax - B.shield) * 4) : 0, reach });
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(Math.cos(a) * 36, -250 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  if (c && c.flash > 0) drawGlow(0, -150, 100, '#bfa8ff', Math.min(1, c.flash * 4));
  ctx.restore();
}
// 第十三章的核心：影之王座（頭目關時，小影站在王座前）
function drawThroneCore() {
  const play = G && state === 'play', c = play ? G.core : null, ratio = c ? c.hp / c.max : 1, B = play ? G.boss : null;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0;
  const won = play && G.over === 'win', boss = LV.boss === 'shade';
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // 三層台階
  for (let i = 0; i < 3; i++) { rrect(-80 + i * 12, -18 - i * 16, 160 - i * 24, 20, 6); fillStroke(i % 2 ? '#2a2050' : '#3a2e66', 3.5); }
  // 椅背：一彎月亮形狀的黑水晶
  ctx.save(); ctx.translate(0, -66);
  if (!won) drawGlow(0, -70, 90, '#7a5cff', 0.35 + Math.sin(T * 2) * 0.08);
  ctx.beginPath(); ctx.moveTo(-46, 10); ctx.lineTo(-52, -90); ctx.quadraticCurveTo(0, -170, 52, -90); ctx.lineTo(46, 10); ctx.closePath(); fillStroke(won ? '#6a5ab0' : '#1e1840', 4);
  ctx.beginPath(); ctx.arc(0, -96, 30, 0.5 * Math.PI, 1.5 * Math.PI); ctx.arc(10, -96, 25, 1.5 * Math.PI, 0.5 * Math.PI, true); ctx.closePath(); fillStroke(won ? '#ffe46b' : ratio < 0.33 ? '#6a6a9a' : '#c9b0ff', 3);
  for (const [x, y] of [[-34, -40], [34, -40], [0, -150]]) drawStar(x, y, 5, ratio < 0.5 && y > -100 ? '#6a6a9a' : '#ffe46b', OUT, 1.5);
  rrect(-40, -6, 80, 20, 6); fillStroke('#3a2e66', 3.5);
  // 裂痕
  ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  if (ratio < 0.7) { ctx.beginPath(); ctx.moveTo(-40, -60); ctx.lineTo(-30, -36); ctx.lineTo(-42, -16); ctx.stroke(); }
  if (ratio < 0.4) { ctx.beginPath(); ctx.moveTo(38, -80); ctx.lineTo(28, -56); ctx.lineTo(40, -30); ctx.stroke(); }
  if (ratio < 0.2) { ctx.beginPath(); ctx.moveTo(-6, -140); ctx.lineTo(8, -120); ctx.stroke(); }
  ctx.restore();
  if (boss) {
    const fl = won ? 0 : Math.sin(T * 1.6) * 5;
    drawShade(0, -56 + fl, 0.82, won ? T * 0.3 : T, { sad: won, cast: G && G.mimic && G.mimic.cast, shield: B && B.shield > 0 ? Math.min(1, B.shield, (B.shieldMax - B.shield) * 4) : 0 });
  } else if (!won) {
    // 空王座上飄著影子的煙
    for (let i = 0; i < 4; i++) { const k = (T * 0.4 + i / 4) % 1; ctx.globalAlpha = (1 - k) * 0.5; circ(Math.sin(i * 2 + T) * 14, -80 - k * 80, 10 + k * 10); ctx.fillStyle = '#2a1a60'; ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(Math.cos(a) * 36, -250 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  if (c && c.flash > 0) drawGlow(0, -120, 100, '#c9b0ff', Math.min(1, c.flash * 4));
  ctx.restore();
}
// 從天上砸下來的流星（警告圈 + 最後一段掉下來）
function fallingRock(x, y, k, color, big) {
  if (k < 0) return;
  const sx = x + 150, sy = HUD_H - 10, px = sx + (x - sx) * k, py = sy + (y - 30 - sy) * k;
  ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 70, py - 70); ctx.lineWidth = big ? 14 : 10; ctx.strokeStyle = 'rgba(255,200,140,.35)'; ctx.stroke();
  ctx.lineWidth = big ? 6 : 4; ctx.strokeStyle = '#fff0c8'; ctx.stroke();
  drawGlow(px, py, big ? 34 : 26, color, 0.9);
  circ(px, py, big ? 11 : 8); fillStroke(color, 2.5);
  ctx.restore();
}
function warnCircle(x, y, r, k, color, label) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.5);
  circ(0, 0, r); ctx.fillStyle = color.replace('A', String(0.1 + 0.15 * k)); ctx.fill();
  ctx.setLineDash([10, 8]); ctx.lineDashOffset = -T * 30; ctx.lineWidth = 4; ctx.strokeStyle = color.replace('A', '0.85'); ctx.stroke(); ctx.setLineDash([]);
  circ(0, 0, r * k); ctx.lineWidth = 3; ctx.strokeStyle = color.replace('A', '0.6'); ctx.stroke();
  ctx.restore();
  if (label) txt(label, x, y + 4, 16, '#ffffff', 'center', 4);
}
// 第十四章：雪牆（橫在路上的冰磚）
function drawSnowWall(w) {
  const k = 1 - w.rise / 0.9, px = -w.dy, py = w.dx * 0.7;
  ctx.save(); ctx.translate(w.x, w.y);
  if (w.hitT > 0) ctx.translate((Math.random() - 0.5) * 4, 0);
  ctx.fillStyle = 'rgba(0,10,40,.3)'; ell(0, 2, 40, 12); ctx.fill();
  const hpK = w.hp / w.max;
  for (let i = -2; i <= 2; i++) {
    const bx = px * i * 13, by = py * i * 13, h = (i % 2 ? 34 : 42) * k * (hpK < 0.4 && i === 2 ? 0.6 : 1);
    rrect(bx - 10, by - h, 20, h, 5); fillStroke(i % 2 ? '#dff2ff' : '#f4fbff', 2.5);
    ctx.fillStyle = 'rgba(150,200,240,.5)'; ctx.fillRect(bx - 6, by - h + 4, 3, h * 0.6);
  }
  if (k >= 1) {
    ctx.strokeStyle = OUT; ctx.lineWidth = 2;
    if (hpK < 0.66) { ctx.beginPath(); ctx.moveTo(-8, -30); ctx.lineTo(0, -20); ctx.lineTo(-4, -10); ctx.stroke(); }
    if (hpK < 0.33) { ctx.beginPath(); ctx.moveTo(10, -36); ctx.lineTo(4, -24); ctx.lineTo(12, -14); ctx.stroke(); }
    rrect(-24, -62, 48, 7, 3); ctx.fillStyle = 'rgba(20,20,50,.7)'; ctx.fill();
    rrect(-23, -61, 46 * Math.max(0, hpK), 5, 2.5); ctx.fillStyle = '#9fe6ff'; ctx.fill();
  }
  ctx.restore();
}
// 第十四、十五章：暴風雪、冰柱、毛線球、貓掌、朋友來幫忙
function drawWinterFx() {
  const B = G.bliz;
  if (B && (B.on > 0 || B.warned)) {
    const k = B.on > 0 ? Math.min(1, B.on * 2, (BLIZ_T - B.on) * 3) : 0.25;
    ctx.fillStyle = `rgba(220,236,255,${0.16 * k})`; ctx.fillRect(0, HUD_H, W, BAR_Y - HUD_H);
    ctx.strokeStyle = `rgba(255,255,255,${0.8 * k})`; ctx.lineWidth = 2; ctx.lineCap = 'round';
    for (let i = 0; i < (B.on > 0 ? 90 : 25); i++) {
      const q = (T * (0.6 + rnd(i + 3101) * 0.5) + rnd(i + 3111)) % 1, x = (rnd(i + 3121) * (W + 300) - q * 300 + W) % W, y = HUD_H + q * (BAR_Y - HUD_H);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14, y - 6); ctx.stroke();
    }
    if (B.warned && B.on <= 0) txt('暴風雪要來了！' + Math.ceil(B.t), 640, 150, 22, '#e8f6ff', 'center', 5);
    else if (B.on > 0) txt('暴風雪中！夥伴走得好慢…', 640, 150, 18, '#e8f6ff', 'center', 5);
  }
  const E = G.ecl;
  if (E && E.warned && E.on <= 0) txt('月蝕要來了！' + Math.ceil(E.t), 640, 150, 22, '#fff0b8', 'center', 5);
  for (const s of G.shots) {
    if (s.kind === 'icicle' && s.tgt) {
      const k = s.t / s.dur, x = s.tgt.x, y = s.tgt.y - 160 + k * 130;
      ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-6, -20); ctx.lineTo(0, 14); ctx.lineTo(6, -20); ctx.closePath(); fillStroke('#e8faff', 2); ctx.restore();
    } else if (s.kind === 'yarn') {
      ctx.strokeStyle = 'rgba(255,143,184,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s.x, s.y - 14); ctx.lineTo(s.x + Math.sin(s.spin) * 8, s.y - 4); ctx.stroke();
      ctx.save(); ctx.translate(s.x, s.y - 15); ctx.rotate(-s.spin);
      circ(0, 0, 15); fillStroke('#ff8fb8', 3);
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; for (let q = -2; q <= 2; q++) { ctx.beginPath(); ctx.ellipse(0, 0, 12, 5, 0.6 + q * 0.35, 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore();
    }
  }
  const C = G.boss && G.boss.kind === 'cat' ? G.boss : null;
  if (C && C.paw) {
    const P = C.paw, k = 1 - P.t / PAW_WARN;
    warnCircle(P.x, P.y, PAW_R, k, 'rgba(255,140,200,A)', String(Math.ceil(P.t)));
    ctx.save(); ctx.translate(P.x, P.y - 4); ctx.scale(1, 0.5); ctx.globalAlpha = 0.35 + k * 0.4; ctx.fillStyle = '#ff9fd0';
    ell(0, 10, 38, 30); ctx.fill(); for (const [dx, dy] of [[-40, -30], [-14, -50], [14, -50], [40, -30]]) { ell(dx, dy, 13, 16); ctx.fill(); }
    ctx.restore();
    // 從天上壓下來的大貓掌
    const py = P.y - 260 + k * k * 200;
    ctx.save(); ctx.globalAlpha = 0.4 + k * 0.6; ctx.translate(P.x, py);
    ell(0, 0, 46, 38); fillStroke('#2a2244', 4); ctx.fillStyle = '#ffb8d8'; ell(0, 8, 18, 14); ctx.fill(); for (const [dx, dy] of [[-26, -14], [-9, -24], [9, -24], [26, -14]]) { circ(dx, dy, 6); ctx.fill(); }
    ctx.restore();
  }
  if (C && C.fx) { drawGlow(C.fx.x, C.fx.y - 10, 120, '#ff9fd0', C.fx.t / 0.6); }
  if (G.friend) {                                        // 朋友趕來幫忙：上方出現大大的頭像
    const F = G.friend, a = Math.min(1, F.t * 2, (2.5 - F.t) * 4);
    ctx.save(); ctx.globalAlpha = a;
    drawGlow(640, 210, 110, F.who === 'yuki' ? '#bfe8ff' : '#a98bff', 0.6);
    drawPortrait(F.who, 640, 200, 50);
    txt((NAMES[F.who] || '') + '來幫忙了！', 640, 272, 22, '#ffffff', 'center', 5);
    ctx.restore();
  }
}
// 第十四章的核心：冰晶宮（頭目關時，雪姬站在宮殿前）
function drawIceCore() {
  const play = G && state === 'play', c = play ? G.core : null, ratio = c ? c.hp / c.max : 1, B = play ? G.boss : null;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0, won = play && G.over === 'win', boss = LV.boss === 'yuki';
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,10,40,.3)'; ell(0, 4, 84, 22); ctx.fill();
  rrect(-70, -40, 140, 44, 8); fillStroke(won ? '#e8f6ff' : '#bfe0ff', 4);
  for (const [x, h, w] of [[-52, 110, 16], [52, 110, 16], [-26, 140, 18], [26, 140, 18], [0, 180, 22]]) {
    const hh = h * (ratio < 0.33 && Math.abs(x) < 30 && x ? 0.7 : 1);
    ctx.beginPath(); ctx.moveTo(x - w, -38); ctx.lineTo(x - w, -hh + w); ctx.lineTo(x, -hh); ctx.lineTo(x + w, -hh + w); ctx.lineTo(x + w, -38); ctx.closePath(); fillStroke(x ? '#d4eeff' : '#e8f8ff', 3.5);
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x - w * 0.5, -hh + w + 6, 3, hh - w - 50);
  }
  rrect(-16, -34, 32, 34, 14); fillStroke('#7ab8e0', 3);
  if (!won) drawGlow(0, -170, 30, '#9fe6ff', 0.4 + Math.sin(T * 2) * 0.1);
  drawStar(0, -168, 7, won ? '#ffe46b' : '#e8faff', OUT, 1.5);
  ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  if (ratio < 0.7) { ctx.beginPath(); ctx.moveTo(-60, -36); ctx.lineTo(-48, -20); ctx.lineTo(-58, -6); ctx.stroke(); }
  if (ratio < 0.4) { ctx.beginPath(); ctx.moveTo(40, -90); ctx.lineTo(30, -70); ctx.lineTo(40, -50); ctx.stroke(); }
  if (boss) drawYuki(-88, 6 + (won ? 0 : Math.sin(T * 1.6) * 3), 0.72, T, { sad: won, cast: G && (G.bliz && G.bliz.warned), shield: B && B.shield > 0 ? Math.min(1, B.shield, (B.shieldMax - B.shield) * 4) : 0, noGlow: false });
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(Math.cos(a) * 36, -210 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  if (c && c.flash > 0) drawGlow(0, -100, 100, '#bfe8ff', Math.min(1, c.flash * 4));
  ctx.restore();
}
// 第十五章的核心：月亮奶盤（頭目關時，月貓王坐在盤子後面）
function drawMoonCore() {
  const play = G && state === 'play', c = play ? G.core : null, ratio = c ? c.hp / c.max : 1, B = play ? G.boss : null;
  const sh = c && c.shake > 0 ? (Math.random() - 0.5) * c.shake : 0, won = play && G.over === 'win', boss = LV.boss === 'cat';
  ctx.save(); ctx.translate(CORE.x + sh, CORE.y); ctx.lineJoin = 'round';
  if (boss) drawMoonCat(60, -20, 0.62, T, { sad: won, paw: B && !!B.paw, shield: B && B.shield > 0 ? Math.min(1, B.shield, (B.shieldMax - B.shield) * 4) : 0 });
  // 盤子
  ctx.fillStyle = 'rgba(0,0,20,.35)'; ell(0, 6, 86, 22); ctx.fill();
  ell(0, -6, 82, 24); fillStroke('#e8e4ff', 4); ell(0, -10, 62, 16); fillStroke('#fbfaff', 2.5);
  // 月亮（像一塊牛奶餅乾），越被打越亮、越被吃越少
  const bite = (1 - ratio) * 0.8;
  ctx.save(); ctx.translate(0, -70);
  if (!won) drawGlow(0, 0, 90, '#fff0b8', 0.35 + Math.sin(T * 2) * 0.08);
  circ(0, 0, 46); fillStroke('#fff0b8', 4);
  ctx.fillStyle = 'rgba(220,190,120,.5)'; for (const [x, y, r] of [[-16, -10, 8], [14, 12, 10], [18, -18, 5], [-10, 20, 6]]) { circ(x, y, r); ctx.fill(); }
  if (!won && bite > 0.05) { circ(46 - bite * 30, -14, 22 + bite * 26); ctx.fillStyle = THEME[LV.theme].bg; ctx.fill(); }
  if (won) { ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(-14, -4, 5, Math.PI * 1.1, Math.PI * 1.9); ctx.arc(14, -4, 5, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 8, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
  ctx.restore();
  if (won) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; drawStar(Math.cos(a) * 46, -150 + Math.sin(a) * 8, 6, '#ffe46b', OUT, 1.5); }
  if (c && c.flash > 0) drawGlow(0, -70, 100, '#fff0b8', Math.min(1, c.flash * 4));
  ctx.restore();
}
function drawStarFx() {
  // 流星雨
  const M = G.meteor;
  if (M) for (const m of M.list) {
    if (m.boom > 0) { drawGlow(m.x, m.y - 10, 90, '#ffb070', m.boom / 0.6); continue; }
    warnCircle(m.x, m.y, METEOR_R, 1 - m.t / (METEOR_WARN + 0.4), 'rgba(255,110,80,A)', String(Math.ceil(m.t)));
    fallingRock(m.x, m.y, 1 - m.t / 0.7, '#ffb070', true);
  }
  // 彗星砲的紅圈與彗星
  for (const s of G.shots) {
    if (s.kind !== 'comet') continue;
    const k = s.t / s.dur;
    warnCircle(s.x1, s.y1, s.r, k, 'rgba(255,150,90,A)');
    if (k < 0.35) { ctx.globalAlpha = 1 - k / 0.35; drawGlow(s.x0, s.y0, 30, '#ff9a5a', 1); ctx.globalAlpha = 1; }
    fallingRock(s.x1, s.y1, (k - 0.55) / 0.45, '#ff9a5a', false);
  }
  // 維維的流星雨
  for (const m of G.pmet) {
    if (m.boom > 0) { drawGlow(m.x, m.y - 10, 80, '#ffd08a', m.boom / 0.5); continue; }
    const k = 1 - m.t / m.dur;
    warnCircle(m.x, m.y, 46, k, 'rgba(255,210,120,A)');
    fallingRock(m.x, m.y, (k - 0.3) / 0.7, '#ffd08a', false);
  }
  // 被影子魔法罩住的夥伴和塔
  for (const u of G.units) if (u.shadeT > 0) { const D = UNIT[u.type]; drawGlow(u.x, u.y - (isAir(u) ? FLY : 0) - D.h * 0.5, D.h * 0.9, '#5a3cc0', Math.min(0.7, u.shadeT)); }
  for (const t of G.towers) if (t.shadeT > 0 && !t.hidden) {
    drawGlow(t.x, t.y - 50, 50, '#7a5cff', Math.min(0.7, t.shadeT));
    ctx.save(); ctx.translate(t.x, t.y - 4); ctx.scale(1, 0.38); ctx.rotate(T * 2); ctx.setLineDash([10, 8]); circ(0, 0, 40); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(190,160,255,.8)'; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  }
  // 影子魔法：小影施法前的圈圈，中間顯示她現在學到的魔法
  const Mi = G.mimic;
  if (Mi && Mi.cast && Mi.last) {
    const C = Mi.cast, k = 1 - C.t / MIMIC_WARN, [kind, name] = SHADE_FX[Mi.last] || ['freeze', '影子魔法'];
    ctx.save(); ctx.translate(C.x, C.y); ctx.scale(1, 0.5); ctx.rotate(-T * 1.5);
    circ(0, 0, MIMIC_R); ctx.fillStyle = `rgba(60,30,140,${0.15 + k * 0.15})`; ctx.fill();
    ctx.setLineDash([14, 10]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(169,139,255,.9)'; ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; drawStar(Math.cos(a) * MIMIC_R * 0.8, Math.sin(a) * MIMIC_R * 0.8, 6, '#2a1a60', '#a98bff', 2); }
    ctx.restore();
    const iy = C.y - 84;
    circ(C.x, iy, 26); fillStroke('rgba(30,20,70,.9)', 3, '#a98bff');
    ctx.save(); ctx.globalAlpha = 0.85; drawSpellIcon(SPELL[Mi.last].icon, C.x, iy, 0.9); ctx.restore();
    txt(name + ' ' + Math.ceil(C.t), C.x, iy - 40, 17, '#e0d0ff', 'center', 4);
    txt(SHADE_WHAT[kind], C.x, iy + 40, 13, '#c9b0ff', 'center', 3);
  }
  if (Mi && Mi.fx) { const f = Mi.fx, k = 1 - f.t; ctx.save(); ctx.translate(f.x, f.y); ctx.scale(1, 0.5); circ(0, 0, MIMIC_R * (0.6 + k * 0.6)); ctx.globalAlpha = 1 - k; ctx.lineWidth = 8; ctx.strokeStyle = '#a98bff'; ctx.stroke(); ctx.restore(); }
}
// 第十二章：虛空之手的記號、虛空吸魔
function drawVoidFx() {
  const B = G.boss;
  if (B && B.hand) {
    const k = B.hand.t / HAND_WARN;
    for (const id of B.hand.ids) {
      const u = G.units.find(o => o.id === id);
      if (!u || u.dead) continue;
      const D = UNIT[u.type], top = u.y - (isAir(u) ? FLY : 0) - D.h - 26, safe = u.phased || u.mistT > 0 || u.shield > 0 || u.warded;
      ctx.save(); ctx.globalAlpha = safe ? 0.4 : 1;
      ell(u.x, u.y, 26, 9); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(160,120,255,${0.5 + 0.4 * Math.sin(T * 12)})`; ctx.stroke();
      // 從上面伸下來的虛空之手
      ctx.translate(u.x, Math.max(HUD_H + 30, top - k * 30));
      drawGlow(0, 0, 30, '#7af0ff', 0.55 + 0.2 * Math.sin(T * 10));
      for (let f = -1; f <= 1; f++) { ctx.beginPath(); ctx.moveTo(f * 6, 6); ctx.lineTo(f * 9, 20 + (1 - k) * 4); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#a98bff'; ctx.stroke(); }
      ctx.beginPath(); ctx.ellipse(0, 0, 13, 11, 0, 0, Math.PI * 2); fillStroke('#7a5cff', 3);
      ctx.fillStyle = '#d9fbff'; ell(-4, -2, 2.5, 2); ctx.fill(); ell(4, -2, 2.5, 2); ctx.fill();
      txt(Math.ceil(B.hand.t), 0, -24, 17, '#ffffff', 'center', 4);
      ctx.restore();
    }
  }
  const Dr = G.drain;
  if (Dr && (Dr.warned || Dr.fx > 0)) {
    const x = VIVI.x, y = VIVI.y - 70, k = Dr.fx > 0 ? Dr.fx / 1.2 : 1 - Dr.t / DRAIN_WARN;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-T * 4);
    ctx.globalAlpha = Dr.fx > 0 ? k : 0.4 + k * 0.5;
    for (let arm = 0; arm < 3; arm++) { ctx.beginPath(); for (let i = 0; i < 30; i++) { const r = 6 + i * 2.4, a = arm * 2.09 + i * 0.22; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.6); } ctx.lineWidth = 3; ctx.strokeStyle = '#a98bff'; ctx.stroke(); }
    ctx.restore();
    if (Dr.warned && Dr.fx <= 0) txt('虛空吸魔 ' + Math.ceil(Dr.t), x + 10, y - 70, 16, '#d9c8ff');
  }
}
// 第十一章：瞌睡泡泡
function drawBubbles() {
  const S = G.sleepy;
  if (!S) return;
  for (const b of S.list) {
    ctx.save(); ctx.translate(b.x, b.y);
    if (b.pop > 0) {
      const k = 1 - b.pop / 0.5;
      ctx.globalAlpha = 1 - k; ell(0, 0, BUBBLE_R * (1 + k * 0.3), BUBBLE_R * 0.55 * (1 + k * 0.3)); ctx.lineWidth = 6; ctx.strokeStyle = '#e8d0ff'; ctx.stroke();
    } else {
      const k = 1 - b.t / BUBBLE_WARN;
      ell(0, 0, BUBBLE_R, BUBBLE_R * 0.55); ctx.fillStyle = `rgba(180,130,255,${0.12 + k * 0.16})`; ctx.fill();
      ctx.setLineDash([12, 8]); ctx.lineDashOffset = -T * 30; ctx.lineWidth = 3; ctx.strokeStyle = `rgba(230,210,255,${0.5 + k * 0.4})`; ctx.stroke(); ctx.setLineDash([]);
      const br = 14 + k * 46, by = -40 - k * 20;
      circ(0, by, br); ctx.fillStyle = 'rgba(220,200,255,.22)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ell(-br * 0.4, by - br * 0.4, br * 0.22, br * 0.13); ctx.fill();
      txt('Zzz', 0, by + 2, 12 + k * 10, '#6a4ab0', 'center', 3, '#ffffff');
      txt(Math.max(0, b.t).toFixed(1), 0, BUBBLE_R * 0.55 + 14, 14, '#ffffff', 'center', 4);
    }
    ctx.restore();
  }
}
// 發條工坊的輸送帶：往前轉是黃色箭頭，倒轉是紅色
function drawBelts() {
  const b = G.belt;
  if (!b) return;
  for (const B of BELTS) {
    ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let d = B.d0; d <= B.d1; d += 6) { const p = pathAt(d); d === B.d0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); }
    ctx.lineWidth = 50; ctx.strokeStyle = OUT; ctx.stroke();
    ctx.lineWidth = 44; ctx.strokeStyle = LV.ch === 15 ? '#e8e4ff' : '#3c3f5e'; ctx.stroke();
    if (LV.ch === 15) { ctx.setLineDash([2, 16]); ctx.lineDashOffset = -T * 40 * b.dir; ctx.lineWidth = 30; ctx.strokeStyle = 'rgba(255,220,140,.7)'; ctx.stroke(); ctx.setLineDash([]); }
    ctx.setLineDash([4, 10]); ctx.lineDashOffset = -T * 60 * b.dir; ctx.lineWidth = 40; ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.stroke(); ctx.setLineDash([]);
    const warn = b.warned && Math.sin(T * 14) > 0;
    const col = b.dir > 0 ? (warn ? '#ff6a6a' : '#ffd84d') : '#ff6a6a';
    const off = (T * 46 * b.dir) % 34;
    for (let d = B.d0 + 14 + (off + 34) % 34; d < B.d1 - 10; d += 34) {
      const p = pathAt(d), a = Math.atan2(p.dy, p.dx) + (b.dir > 0 ? 0 : Math.PI);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(a);
      ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(6, 0); ctx.lineTo(-6, 12); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke();
      ctx.restore();
    }
    ctx.lineCap = 'round';
    if (b.flip > 0) { const p = pathAt((B.d0 + B.d1) / 2); txt(b.dir > 0 ? '往前轉！' : '倒轉了！', p.x, p.y - 40, 18, col, 'center', 5); }
  }
}
// 齒輪迴廊：叉路口的路牌（點一下可以換路），以及目前選的路線
function drawRouteSign() {
  if (ROUTES.length < 2) return;
  const r = G.route;
  // 選到的路線：分岔那一段亮起來
  const R = ROUTES[r];
  ctx.save(); ctx.setLineDash([14, 14]); ctx.lineDashOffset = -T * 40;
  ctx.beginPath(); let on = false;
  for (const p of R.pts) {
    if (p.uniq) { on ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); on = true; } else on = false;
  }
  ctx.lineWidth = 6; ctx.strokeStyle = `rgba(255,228,107,${0.45 + G.routeFlash * 0.8})`; ctx.stroke();
  ctx.restore();
}
function drawSignpost() {
  if (ROUTES.length < 2) return;
  const x = LV.sign[0], y = LV.sign[1], up = G.route === 0, k = G.routeFlash;
  ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round';
  rrect(-4, -66, 8, 66, 3); fillStroke('#a8703f', 3);
  ctx.save(); ctx.translate(0, -60); ctx.rotate(up ? -0.5 : 0.5); ctx.scale(1 + k * 0.3, 1 + k * 0.3);
  ctx.beginPath(); ctx.moveTo(-6, -14); ctx.lineTo(28, -14); ctx.lineTo(42, 0); ctx.lineTo(28, 14); ctx.lineTo(-6, 14); ctx.closePath(); fillStroke('#ffe46b', 3);
  ctx.restore();
  txt(up ? '上路' : '下路', 0, 14, 14, '#ffffff', 'center', 4);
  ctx.restore();
  if (!G.over) hit(x - 40, y - 96, 96, 120, () => { if (setRoute()) SFX.click(); });
}
// 每一層會動的小裝飾
function drawThemeFx() {
  const th = LV.theme;
  if (th === 'hall') {
    ctx.globalAlpha = 0.5;
    drawGear(570, 366, 42, 11, T * 0.5, '#c9a46a', 3);
    drawGear(664, 352, 26, 8, -T * 0.8, '#e0c07a', 3);
    ctx.globalAlpha = 1;
  } else if (th === 'sand') {
    ctx.fillStyle = 'rgba(246,220,160,.8)';
    for (let i = 0; i < 6; i++) { const y = 380 + ((T * 60 + i * 14) % 80); circ(470 + Math.sin(i * 7) * 2, y, 2); ctx.fill(); }
  } else if (th === 'shore') {
    ctx.strokeStyle = 'rgba(235,248,255,.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) {
      const off = Math.sin(T * 0.9 + k * 2) * 6 + k * 10;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 150 + Math.sin(x * 0.012) * 18 + Math.sin(x * 0.031) * 8 + off);
      ctx.globalAlpha = 0.5 - k * 0.2; ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (th === 'pier' || th === 'ferry') {
    for (let i = 0; i < 7; i++) {
      const k = (T * 0.35 + i / 7) % 1, x = th === 'ferry' ? LAKE.x - 160 + rnd(i + 3) * 320 : 180 + rnd(i + 3) * 1000, y = th === 'ferry' ? LAKE.y - 80 + rnd(i + 9) * 150 : 120 + rnd(i + 9) * 460;
      ctx.globalAlpha = (1 - k) * 0.4; ell(x, y, 8 + k * 30, 3 + k * 10); ctx.lineWidth = 2; ctx.strokeStyle = '#bfe0ff'; ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (th === 'forest') {
    for (let i = 0; i < 16; i++) {
      const x = (rnd(i + 31) * W + Math.sin(T * 0.5 + i) * 40 + W) % W, y = 120 + rnd(i + 37) * 440 + Math.sin(T * 0.8 + i * 2) * 20;
      drawGlow(x, y, 10, '#d8ff9a', 0.35 + 0.35 * Math.sin(T * 3 + i));
    }
  } else if (LV.ch === 14) {
    // 霜雪之國：一直飄著小雪
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < 40; i++) { const k = (T * (0.05 + rnd(i + 2901) * 0.05) + rnd(i + 2911)) % 1, x = (rnd(i + 2921) * W + Math.sin(T + i) * 20 + k * 60) % W, y = HUD_H + k * (BAR_Y - HUD_H); circ(x, y, 1.2 + rnd(i) * 1.6); ctx.fill(); }
  } else if (LV.ch === 15) {
    // 月蝕之夜：螢火蟲一樣的月光粉
    for (let i = 0; i < 14; i++) {
      const x = (rnd(i + 3001) * W + Math.sin(T * 0.4 + i) * 40 + W) % W, y = 120 + rnd(i + 3011) * 440 + Math.sin(T * 0.7 + i * 2) * 20;
      drawGlow(x, y, 9, '#fff0b8', 0.3 + 0.3 * Math.sin(T * 3 + i));
    }
  } else if (LV.ch === 13) {
    // 流星之巔：天上一直劃過流星
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const k = (T * 0.22 + rnd(i + 1901)) % 1; if (k > 0.35) continue;
      const f = k / 0.35, x0 = 200 + rnd(i + 1911 + Math.floor(T * 0.22 + rnd(i + 1901))) * 1000, y0 = HUD_H + 10, x = x0 - f * 260, y = y0 + f * 180;
      ctx.globalAlpha = Math.sin(f * Math.PI) * 0.8;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y - 42); ctx.lineWidth = 3; ctx.strokeStyle = '#fff0c8'; ctx.stroke();
      drawStar(x, y, 4, '#fff6d8', OUT, 0);
    }
    ctx.globalAlpha = 1;
  } else if (LV.ch === 12) {
    // 虛空：星屑一顆一顆被吸向核心
    for (let i = 0; i < 18; i++) {
      const k = (T * 0.12 + rnd(i + 61)) % 1, a = rnd(i + 67) * Math.PI * 2 + k * 2, r = (1 - k) * 520 + 40;
      const x = CORE.x + Math.cos(a) * r, y = CORE.y - 90 + Math.sin(a) * r * 0.55;
      ctx.globalAlpha = Math.min(1, k * 3) * (1 - k) * 0.9; circ(x, y, 1.5 + (1 - k) * 1.5); ctx.fillStyle = i % 2 ? '#7af0ff' : '#c9a0ff'; ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (th === 'works') {
    for (const [x, y] of [[180, 74], [1120, 612]]) for (let i = 0; i < 3; i++) {
      const k = (T * 0.6 + i / 3) % 1;
      ctx.globalAlpha = (1 - k) * 0.35; circ(x + Math.sin(T + i) * 6, y - k * 50 - 10, 8 + k * 16); ctx.fillStyle = '#e8ecff'; ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

// ============================================================
//  第十章：夢霧、咕咕的光、偷糖晶的烏鴉、黑羽風暴
// ============================================================
let fogLayer = null, fogG = null;
function fogPuffs(f, n, seed) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = rnd(seed + i) * Math.PI * 2, k = Math.sqrt(rnd(seed + i + 50)) * 0.5;      // 雲朵留在霧的範圍裡，霧外的塔才不會被蓋到
    out.push({ dx: Math.cos(a) * f.rx * k, dy: Math.sin(a) * f.ry * k, r: Math.min(f.rx, f.ry) * (0.32 + rnd(seed + i + 90) * 0.14), ph: rnd(seed + i + 130) * 6 });
  }
  return out;
}
function drawFog() {
  const O = G.owl, storm = G.boss && G.boss.storm > 0, ecl = G.ecl && G.ecl.on > 0;
  const horns = G.towers.filter(t => t.type === 'horn' && t.build <= 0 && t.jam <= 0);
  if (!FOG.length && !horns.length && !storm && !ecl) return;
  const w = Math.ceil(W * K), h = Math.ceil(H * K);
  if (!fogLayer || fogLayer.width !== w || fogLayer.height !== h) { fogLayer = document.createElement('canvas'); fogLayer.width = w; fogLayer.height = h; fogG = fogLayer.getContext('2d'); }
  const g = fogG;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h);
  g.setTransform(K, 0, 0, K, 0, 0);
  const blob = (x, y, rx, ry, a) => {
    g.save(); g.translate(x, y); g.scale(1, ry / rx);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
    gr.addColorStop(0, `rgba(226,226,248,${a})`); gr.addColorStop(0.78, `rgba(226,226,248,${a})`); gr.addColorStop(1, 'rgba(226,226,248,0)');
    g.fillStyle = gr; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore();
  };
  if (storm) {
    const k = Math.min(1, G.boss.storm, (7 - G.boss.storm) * 3);
    g.fillStyle = `rgba(22,14,50,${0.6 * k})`; g.fillRect(0, 0, W, H);
  }
  if (ecl) {                                              // 月蝕：整片黑下來（只留下路的一點點微光）
    const k = Math.min(1, G.ecl.on * 2, (ECL_T - G.ecl.on) * 3);
    g.fillStyle = `rgba(6,4,24,${0.72 * k})`; g.fillRect(0, HUD_H, W, BAR_Y - HUD_H);
  }
  FOG.forEach((f, fi) => {
    if (!f.puffs) f.puffs = fogPuffs(f, 8, fi * 31 + 7);
    blob(f.x, f.y, f.rx * 1.12, f.ry * 1.12, 0.82);
    for (const p of f.puffs) blob(f.x + p.dx + Math.sin(T * 0.35 + p.ph) * 8, f.y + p.dy + Math.cos(T * 0.3 + p.ph) * 5, p.r, p.r * 0.75, 0.3);
  });
  for (const t of horns) {
    const r = tstat(t).range;
    blob(t.x, t.y - 10, r * 1.08, r * 0.85, 0.6 + Math.sin(T * 2 + t.id) * 0.06);
  }
  // 咕咕照亮的地方：把霧挖掉
  g.globalCompositeOperation = 'destination-out';
  for (const L of [O && O.light, O && O.fade, ...(G.moonlit || [])]) {
    if (!L) continue;
    const a = L.max ? Math.min(1, L.t * 2, (L.max - L.t) * 4 + 0.2) : L.t * 2;
    const gr = g.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.r);
    gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(0.72, `rgba(0,0,0,${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(L.x - L.r, L.y - L.r, L.r * 2, L.r * 2);
  }
  ctx.drawImage(fogLayer, 0, 0, W, H);
}
// 地上的月光（畫在物件下面）
function drawLightGround() {
  for (const m of G.moonlit || []) {                    // 月光術照亮的地方
    const a = Math.min(1, (m.max - m.t) * 3, m.t * 1.5);
    ctx.save(); ctx.globalAlpha = a;
    ell(m.x, m.y, m.r, m.r * 0.92); ctx.fillStyle = 'rgba(255,244,190,.13)'; ctx.fill();
    ctx.setLineDash([10, 10]); ctx.lineDashOffset = T * 18; ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,244,176,.7)'; ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }
  const L = G.owl && G.owl.light;
  if (!L) return;
  const a = Math.min(1, L.t * 2, (L.max - L.t) * 4);
  ctx.save(); ctx.globalAlpha = a;
  ell(L.x, L.y, L.r, L.r * 0.92); ctx.fillStyle = 'rgba(255,243,192,.10)'; ctx.fill();
  ctx.setLineDash([16, 12]); ctx.lineDashOffset = -T * 24; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,243,192,.65)'; ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}
function drawOwlFly() {
  const O = G.owl;
  if (!O || O.state === 'home') return;
  const L = O.light;
  if (L) {
    const a = Math.min(1, L.t * 2, (L.max - L.t) * 4);
    ctx.save(); ctx.globalAlpha = a * 0.5;
    ctx.beginPath(); ctx.moveTo(O.x - 10, O.y - 20); ctx.lineTo(L.x - L.r * 0.7, L.y); ctx.lineTo(L.x + L.r * 0.7, L.y); ctx.lineTo(O.x + 10, O.y - 20); ctx.closePath();
    const gr = ctx.createLinearGradient(0, O.y, 0, L.y); gr.addColorStop(0, 'rgba(255,243,192,.5)'); gr.addColorStop(1, 'rgba(255,243,192,0)');
    ctx.fillStyle = gr; ctx.fill(); ctx.restore();
    if (G.owl.lv >= 3) for (let i = 0; i < 4; i++) { const k = (T * 0.5 + i / 4) % 1; drawStar(L.x + Math.sin(i * 2.3 + T) * L.r * 0.6, L.y - 60 + k * 70, 4, '#fff3c0', OUT, 0); }
  }
  ctx.globalAlpha = 0.3; ctx.fillStyle = '#000'; ell(O.x, O.y + 74, 16, 5); ctx.fill(); ctx.globalAlpha = 1;
  drawGlow(O.x, O.y - 24, 40, '#fff3c0', 0.5);
  ctx.save(); ctx.translate(O.x, O.y); ctx.scale(O.face < 0 ? -1 : 1, 1); drawOwl(0, 0, T, 0, 0.9, O.state !== 'hover' || Math.sin(T * 4) > -0.2); ctx.restore();
}
function drawThief() {
  const R = G.thief;
  if (!R || !R.fly) return;
  const k = R.fly.t / R.fly.dur, mid = 0.45;
  const P0 = { x: 1320, y: 90 }, P1 = { x: VIVI.x + 40, y: VIVI.y - 80 }, P2 = { x: -80, y: 140 };
  let x, y;
  if (k < mid) { const f = k / mid, e = f * f * (3 - 2 * f); x = P0.x + (P1.x - P0.x) * e; y = P0.y + (P1.y - P0.y) * e + Math.sin(f * Math.PI) * 60; }
  else { const f = (k - mid) / (1 - mid); x = P1.x + (P2.x - P1.x) * f; y = P1.y + (P2.y - P1.y) * f - Math.sin(f * Math.PI) * 40; }
  drawCrow(x, y, 1.3, T, k < mid ? 1 : 1);
  if (R.fly.take && k >= mid) drawCrystal(x + 4, y + 18, 1);
  if (!R.fly.take && k >= mid && k < mid + 0.25) txt('嘎……沒東西好偷', x, y - 30, 14, '#c9b8e8', 'center', 4);
}
function drawStorm() {
  const B = G.boss;
  if (!B || !(B.storm > 0)) return;
  const k = Math.min(1, B.storm, (7 - B.storm) * 3);
  ctx.save(); ctx.globalAlpha = k;
  for (let i = 0; i < 26; i++) {
    const x = (rnd(i + 900) * W * 1.3 - T * (120 + rnd(i) * 140)) % (W * 1.3), y = HUD_H + (rnd(i + 950) * (BAR_Y - HUD_H) + T * 40 * (1 + rnd(i + 3))) % (BAR_Y - HUD_H);
    ctx.save(); ctx.translate(x < 0 ? x + W * 1.3 : x, y); ctx.rotate(T * 3 + i);
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(6, 0, 0, 10); ctx.quadraticCurveTo(-6, 0, 0, -10); ctx.closePath(); fillStroke('#2e2c58', 1.5, '#8a8ac8');
    ctx.restore();
  }
  ctx.restore();
}
// 第十章的夜潮（倒轉時間的海浪版）
function drawTide(k) {
  ctx.fillStyle = `rgba(60,140,220,${0.22 * k})`; ctx.fillRect(0, 0, W, H);
  const bx = W + 160 - (1 - k) * (W + 480);
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 2);
  ctx.beginPath(); ctx.moveTo(bx, HUD_H);
  for (let y = HUD_H; y <= BAR_Y; y += 20) ctx.lineTo(bx + Math.sin(y * 0.03 + T * 6) * 22, y);
  ctx.lineTo(bx + 260, BAR_Y); ctx.lineTo(bx + 260, HUD_H); ctx.closePath();
  ctx.fillStyle = 'rgba(90,184,232,.45)'; ctx.fill();
  ctx.beginPath(); for (let y = HUD_H; y <= BAR_Y; y += 20) ctx.lineTo(bx + Math.sin(y * 0.03 + T * 6) * 22, y);
  ctx.lineWidth = 8; ctx.strokeStyle = '#f0fbff'; ctx.stroke();
  ctx.restore();
}

// ============================================================
//  發條防禦塔（原點在底座中央）
// ============================================================
function drawTower(t, info) {
  const building = t.build > 0, newBuild = building && !t.upgrading;
  const active = !building && t.jam <= 0;
  const skin = t.skin || (LV && LV.skin), dream = skin === 'dream', night = skin === 'night', voidS = skin === 'void' || skin === 'star', starS = skin === 'star', iceS = skin === 'ice', moonS = skin === 'moon', baseA = newBuild ? 0.45 : 1;
  ctx.save(); ctx.translate(t.x, t.y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (t.quakeT > 0) ctx.rotate(Math.sin(T * 26 + t.id) * 0.06);          // 大地震：搖搖晃晃
  if (newBuild) ctx.globalAlpha = 0.45;
  rrect(-27, -18, 54, 18, 6); fillStroke(iceS ? '#5a86b8' : moonS ? '#2e2650' : dream ? '#3f5f8a' : night ? '#4a2a64' : voidS ? '#22264e' : '#7a6aa8', 3.5);
  ell(0, -18, 27, 9); fillStroke(iceS ? '#cfeaff' : moonS ? '#4a3e7a' : dream ? '#6a90c0' : night ? '#8a4aa8' : voidS ? '#3a4280' : '#9a8ac8', 3.5);
  if (iceS || moonS) { ctx.strokeStyle = iceS ? 'rgba(255,255,255,.85)' : 'rgba(255,228,140,.7)'; ctx.lineWidth = 2; ell(0, -18, 20, 6); ctx.stroke(); }
  if (night || voidS) { ctx.strokeStyle = starS ? 'rgba(255,216,120,.7)' : voidS ? 'rgba(122,240,255,.65)' : 'rgba(255,140,220,.6)'; ctx.lineWidth = 2; ell(0, -18, 20, 6); ctx.stroke(); }
  for (let i = 0; i < t.lv; i++) drawStar(-(t.lv - 1) * 7 + i * 14, -8, 5, '#ffe46b', OUT, 1.5);
  const spin = active ? t.spin : 0;
  if (COUNTER_T.includes(t.type)) drawCounterTower(t, active);
  else if (t.type === 'hole') drawHoleTower(t, active);
  else if (t.type === 'comet') drawCometTower(t, active);
  else if (t.type === 'icicle') drawIcicleTower(t, active);
  else if (t.type === 'yarn') drawYarnTower(t, active);
  else if (dream || t.type === 'horn') drawDreamTower(t, active, spin, baseA);
  else if (t.type === 'net') {
    // 捕夢網：長柄上掛著一個大圓網，下面垂著羽毛
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, -40); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 4.5; ctx.strokeStyle = '#a8703f'; ctx.stroke();
    const tilt = active ? Math.sin(T * 1.5 + t.id) * 0.12 + (Math.cos(t.aim) > 0 ? 0.12 : -0.12) : 0;
    ctx.save(); ctx.translate(0, -64); ctx.rotate(tilt);
    if (t.fire > 0) drawGlow(0, 0, 40, '#ff9fd8', 0.8);
    for (const fx of [-12, 0, 12]) {
      ctx.beginPath(); ctx.moveTo(fx, 20); ctx.lineTo(fx, 34 + (fx ? 0 : 6)); ctx.lineWidth = 1.5; ctx.strokeStyle = OUT; ctx.stroke();
      ctx.save(); ctx.translate(fx, 40 + (fx ? 0 : 6)); ctx.rotate(Math.sin(T * 3 + fx) * 0.25); ell(0, 0, 4, 9); fillStroke(fx ? '#ff9fd8' : '#9fd8ff', 1.8); ctx.restore();
    }
    circ(0, 0, 23); ctx.fillStyle = 'rgba(255,200,235,.18)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#ff8fc8'; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,240,250,.85)'; ctx.lineWidth = 1.5;
    ctx.save(); ctx.rotate(active ? spin * 0.6 : 0);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 21, Math.sin(a) * 21); ctx.stroke(); }
    ctx.beginPath(); for (let i = 0; i <= 6; i++) { const a = i * Math.PI / 3; ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12); } ctx.stroke();
    ctx.restore();
    drawStar(0, 0, 5, '#ffe46b', OUT, 1.5);
    ctx.restore();
  } else if (t.type === 'eye') {
    // 惡夢之眼：柱子上一顆大眼睛，盯著夥伴看；停擺的時候閉起來
    rrect(-10, -44, 20, 28, 6); fillStroke('#4a2a64', 3);
    drawGlow(0, -64, 40, '#c98bff', active ? 0.4 + Math.sin(T * 3) * 0.1 : 0.1);
    ell(0, -64, 24, 19); fillStroke('#fff6fb', 3.5);
    if (active) {
      let lx = Math.sin(T * 0.9 + t.id) * 7, ly = Math.cos(T * 1.3 + t.id) * 3;
      if (G && state === 'play') {
        let best = null, bd = 1e9;
        for (const u of G.units) { const d2 = dist2(u, t); if (d2 < bd) { bd = d2; best = u; } }
        if (best && bd < 260 * 260) { const a = Math.atan2(best.y - t.y, best.x - t.x); lx = Math.cos(a) * 8; ly = Math.sin(a) * 5; }
      }
      circ(lx, -64 + ly, 11); fillStroke('#a050e0', 2.5);
      circ(lx, -64 + ly, 5); ctx.fillStyle = OUT; ctx.fill();
      ctx.fillStyle = '#ffffff'; circ(lx - 3, -68 + ly, 2.2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(-22, -64); ctx.quadraticCurveTo(0, -52, 22, -64); ctx.lineWidth = 3.5; ctx.strokeStyle = OUT; ctx.stroke();
    }
    ctx.strokeStyle = OUT; ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i++) { const a = -Math.PI / 2 + i * 0.42; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 22, -64 + Math.sin(a) * 17); ctx.lineTo(Math.cos(a) * 31, -64 + Math.sin(a) * 26); ctx.stroke(); }
  }
  else if (t.type === 'gear') {
    drawGear(0, -48, 17, 8, spin * 1.5, '#e0c07a', 3);
    ell(0, -30, 19, 13); fillStroke('#6a5aa8', 3.5);
    ctx.save(); ctx.translate(0, -40); ctx.rotate(t.aim);
    rrect(-(t.fire > 0 ? 4 : 0), -5.5, 28, 11, 4); fillStroke('#4a3d6b', 3);
    ctx.restore();
    circ(0, -40, 11); fillStroke('#8a7ad0', 3);
    drawStar(0, -40, 4.5, '#ffe46b', OUT, 0);
  } else if (t.type === 'pendulum') {
    for (const x of [-19, 19]) { ctx.beginPath(); ctx.moveTo(x, -18); ctx.lineTo(x, -74); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 4.5; ctx.strokeStyle = '#c9a46a'; ctx.stroke(); }
    rrect(-26, -80, 52, 10, 4); fillStroke('#c9a46a', 3);
    const a = t.swing > 0 ? Math.sin((1 - t.swing / 0.45) * Math.PI * 2) * 1.5 : active ? Math.sin(T * 2.2 + t.id) * 0.35 : 0.2;
    ctx.save(); ctx.translate(0, -72); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#e0c07a'; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 34, 15, 0.08 * Math.PI, 0.92 * Math.PI); ctx.arc(0, 27, 13, 0.88 * Math.PI, 0.12 * Math.PI, true); ctx.closePath(); fillStroke('#e8ecff', 2.5);
    circ(0, 36, 5); fillStroke('#ffe46b', 2);
    ctx.restore();
    drawGear(0, -75, 6, 6, spin * 3, '#ffe46b', 2);
  } else if (t.type === 'bomb') {
    const sh = t.fire > 0 ? Math.sin(T * 90) * 2 : 0;
    ctx.translate(sh, 0);
    ctx.strokeStyle = OUT; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-10, -26); ctx.lineTo(-15, -18); ctx.moveTo(10, -26); ctx.lineTo(15, -18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(0, -70); ctx.lineWidth = 3; ctx.stroke();
    circ(0, -71, 3.5); fillStroke('#c9a46a', 2);
    circ(-14, -58, 8); fillStroke('#ffd84d', 3); circ(14, -58, 8); fillStroke('#ffd84d', 3);
    circ(0, -38, 20); fillStroke('#ff6a6a', 3.5);
    drawClockFace(0, -38, 13, active ? t.spin * 90 : 0, 2);
  } else if (t.type === 'sand') {
    drawGlow(0, -50, 34, '#ffd88a', active ? 0.45 : 0.15);
    for (const x of [-18, 18]) { ctx.beginPath(); ctx.moveTo(x, -22); ctx.lineTo(x, -78); ctx.lineWidth = 4; ctx.strokeStyle = '#c9a46a'; ctx.stroke(); }
    const k = active ? (t.spin * 0.12) % 1 : 0.5;
    ctx.beginPath(); ctx.moveTo(-15, -74); ctx.lineTo(15, -74); ctx.lineTo(0, -50); ctx.lineTo(15, -26); ctx.lineTo(-15, -26); ctx.lineTo(0, -50); ctx.closePath();
    ctx.fillStyle = 'rgba(232,246,255,.55)'; ctx.fill();
    ctx.fillStyle = '#ffd88a';
    const tw = 13 * (1 - k);
    ctx.beginPath(); ctx.moveTo(-tw, -50 - 21 * (1 - k)); ctx.lineTo(tw, -50 - 21 * (1 - k)); ctx.lineTo(0, -51); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-13, -28); ctx.lineTo(13, -28); ctx.lineTo(0, -28 - 18 * k); ctx.closePath(); ctx.fill();
    if (active) { ctx.strokeStyle = '#ffd88a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, -29); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-15, -74); ctx.lineTo(15, -74); ctx.lineTo(0, -50); ctx.lineTo(15, -26); ctx.lineTo(-15, -26); ctx.lineTo(0, -50); ctx.closePath();
    ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke();
    rrect(-21, -28, 42, 7, 3); fillStroke('#c9a46a', 3);
    rrect(-21, -81, 42, 7, 3); fillStroke('#c9a46a', 3);
  } else if (t.type === 'bolt') {
    ell(0, -24, 21, 8); fillStroke('#4a3d6b', 3);
    ctx.save(); ctx.translate(-18, -34); ctx.rotate(spin * 3);
    rrect(-2.5, -12, 5, 12, 2); fillStroke('#c9a46a', 2);
    ell(-6, -14, 6, 4.5); fillStroke('#e0c07a', 2); ell(6, -14, 6, 4.5); fillStroke('#e0c07a', 2);
    ctx.restore();
    ctx.save(); ctx.translate(0, -40); ctx.rotate(t.aim);
    rrect(-16, -5, 36, 10, 3); fillStroke('#a8703f', 3);
    ctx.beginPath(); ctx.arc(4, 0, 20, -1.25, 1.25); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#7ad7ff'; ctx.stroke();
    const ex = 4 + Math.cos(1.25) * 20, ey = Math.sin(1.25) * 20, pull = t.cd > 0.3 ? -2 : -10;
    ctx.beginPath(); ctx.moveTo(ex, -ey); ctx.lineTo(pull, 0); ctx.lineTo(ex, ey); ctx.lineWidth = 1.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    if (t.fire <= 0) { ctx.beginPath(); ctx.moveTo(pull, 0); ctx.lineTo(26, 0); ctx.lineWidth = 3; ctx.strokeStyle = '#e8ecff'; ctx.stroke(); }
    ctx.restore();
  } else if (t.type === 'rewinder') {
    // 倒帶鐘：指針倒著轉的紫色鐘，外面一圈逆時針箭頭
    if (t.swing > 0) drawGlow(0, -48, 44, '#b38bff', t.swing * 1.4);
    ctx.strokeStyle = OUT; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-12, -24); ctx.lineTo(-16, -18); ctx.moveTo(12, -24); ctx.lineTo(16, -18); ctx.stroke();
    circ(0, -48, 23); fillStroke('#8a5ae0', 3.5);
    drawClockFace(0, -48, 16, active ? -spin * (t.swing > 0 ? 900 : 60) : 0, 2);
    ctx.save(); ctx.translate(0, -48); ctx.rotate(active ? -spin * 0.8 : 0);
    ctx.beginPath(); ctx.arc(0, 0, 31, -0.2 * Math.PI, 1.15 * Math.PI); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#e0ccff'; ctx.stroke();
    const ax = Math.cos(-0.2 * Math.PI) * 31, ay = Math.sin(-0.2 * Math.PI) * 31;
    ctx.beginPath(); ctx.moveTo(ax - 9, ay - 6); ctx.lineTo(ax + 3, ay - 9); ctx.lineTo(ax + 5, ay + 4); ctx.closePath(); fillStroke('#e0ccff', 2);
    ctx.restore();
    drawGear(0, -76, 6, 6, -spin * 3, '#e0c07a', 2);
  } else if (t.type === 'winder') {
    // 上鍊塔：一個大大的發條鑰匙，旁邊的塔有加速時轉得特別快
    drawGlow(0, -40, 40, '#ffb03d', active ? 0.35 + Math.sin(T * 5) * 0.1 : 0.1);
    rrect(-20, -46, 40, 28, 7); fillStroke('#ffb03d', 3.5);
    rrect(-14, -40, 28, 6, 3); ctx.fillStyle = 'rgba(58,42,74,.35)'; ctx.fill();
    drawStar(0, -27, 5, '#fff2b0', OUT, 1.5);
    rrect(-3.5, -66, 7, 22, 3); fillStroke('#c9a46a', 3);
    const sx = Math.cos(active ? spin * 5 : 0.6);
    ctx.save(); ctx.translate(0, -76); ctx.scale(Math.abs(sx) < 0.12 ? 0.12 : sx, 1);
    ell(-11, -4, 11, 9); fillStroke('#e0c07a', 3); ell(11, -4, 11, 9); fillStroke('#e0c07a', 3);
    circ(-11, -4, 3.5); ctx.fillStyle = OUT; ctx.fill(); circ(11, -4, 3.5); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  if (!building && t.jam <= 0 && (t.boost || (G && G.boss && G.boss.wind > 0 && state === 'play'))) {
    for (let i = 0; i < 2; i++) { const a = T * 6 + i * Math.PI + t.id; drawStar(Math.cos(a) * 24, -60 + Math.sin(a) * 8, 3.5, '#ffb03d', OUT, 1); }
  }
  if (building) {
    ctx.strokeStyle = '#b5733f'; ctx.lineWidth = 3;
    if (newBuild) {
      ctx.beginPath(); ctx.moveTo(-24, -2); ctx.lineTo(-24, -66); ctx.moveTo(24, -2); ctx.lineTo(24, -66); ctx.moveTo(-24, -40); ctx.lineTo(24, -40); ctx.moveTo(-24, -6); ctx.lineTo(24, -38); ctx.stroke();
    }
    const k = 1 - t.build / t.buildMax;
    rrect(-26, -92, 52, 9, 4); fillStroke('#241a3f', 2.5);
    rrect(-24, -90, 48 * k, 5, 2.5); ctx.fillStyle = '#ffe46b'; ctx.fill();
    txt(t.upgrading ? '升級中' : '施工中', 0, -104, 13, '#fff', 'center', 4);
    ctx.save(); ctx.translate(20, -66); ctx.rotate(Math.sin(T * 14) * 0.6);
    rrect(-2, -2, 4, 16, 2); fillStroke('#a8703f', 2); rrect(-7, -6, 14, 7, 2); fillStroke('#c4cbe0', 2);
    ctx.restore();
  } else if (t.jam > 0) {
    if (t.jamKind === 'ice') {
      ctx.globalAlpha = 0.6; rrect(-28, -84, 56, 82, 12); ctx.fillStyle = '#bfefff'; ctx.fill();
      ctx.globalAlpha = 1; ctx.lineWidth = 2.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, -70); ctx.lineTo(-4, -50); ctx.moveTo(10, -76); ctx.lineTo(16, -62); ctx.stroke();
    } else if (t.jamKind === 'fire') {
      for (let i = 0; i < 4; i++) {
        const k = (T * 2 + i / 4) % 1, x = -16 + i * 11;
        ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.moveTo(x - 6, -40 - k * 30); ctx.quadraticCurveTo(x, -62 - k * 40, x + 6, -40 - k * 30); ctx.quadraticCurveTo(x, -34 - k * 30, x - 6, -40 - k * 30);
        ctx.fillStyle = i % 2 ? '#ffd84d' : '#ff7a3d'; ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (t.jamKind === 'bolt') {                  // 落雷：冒電火花
      ctx.strokeStyle = '#fff36b'; ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        const a = T * 9 + i * 2.1, x = Math.cos(a) * 20, y = -56 + Math.sin(a * 1.3) * 18;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6, y + 7); ctx.lineTo(x, y + 9); ctx.lineTo(x + 7, y + 17); ctx.stroke();
      }
      ctx.globalAlpha = 0.5; ctx.fillStyle = '#3a3550'; ell(0, -86, 18, 8); ctx.fill(); ell(-10, -82, 10, 6); ctx.fill(); ctx.globalAlpha = 1;
    } else if (t.jamKind === 'lock') {                  // 星鎖術：發光的鎖鏈纏住
      ctx.lineWidth = 4; ctx.strokeStyle = '#7af0ff';
      for (const a of [-0.5, 0.5]) { ctx.save(); ctx.translate(0, -48); ctx.rotate(a); ctx.setLineDash([7, 4]); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      ctx.save(); ctx.translate(0, -48);
      drawGlow(0, 0, 22, '#7af0ff', 0.4 + Math.sin(T * 5) * 0.15);
      ctx.beginPath(); ctx.arc(0, -8, 7, Math.PI, 0); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#d9fbff'; ctx.stroke();
      rrect(-10, -8, 20, 16, 4); fillStroke('#7af0ff', 2.5); drawStar(0, 0, 4, '#ffffff', OUT, 1);
      ctx.restore();
    } else if (t.jamKind === 'siphon') {                // 虛空吸金：金幣被吸出來
      for (let i = 0; i < 3; i++) { const k = (T * 2 + i / 3) % 1; ctx.globalAlpha = 1 - k; drawNightCoin(Math.sin(i * 2 + T) * 10, -60 - k * 40, 0.5); }
      ctx.globalAlpha = 1;
    } else if (t.jamKind === 'bomb') {                  // 炸到了：冒黑煙
      for (let i = 0; i < 3; i++) { const k = (T * 1.4 + i / 3) % 1; ctx.globalAlpha = (1 - k) * 0.7; ctx.fillStyle = '#5a5070'; circ(-10 + i * 10, -70 - k * 34, 7 + k * 8); ctx.fill(); }
      ctx.globalAlpha = 1;
    } else {
      for (let i = 0; i < 3; i++) { const a = T * 5 + i * 2.1; drawStar(Math.cos(a) * 18, -86 + Math.sin(a) * 5, 5, '#ffe46b', OUT, 1.5); }
    }
    if (t.jamMax < 50) {
      const k = Math.max(0, t.jam / t.jamMax);
      circ(28, -76, 8); fillStroke('#241a3f', 2);
      ctx.beginPath(); ctx.moveTo(28, -76); ctx.arc(28, -76, 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); ctx.closePath(); ctx.fillStyle = t.jamKind === 'ice' || t.jamKind === 'lock' ? '#9fe6ff' : '#ffe46b'; ctx.fill();
    }
  }
  if (info) { ctx.globalAlpha = 0.5 + Math.sin(T * 6) * 0.2; ell(0, -2, 34, 12); ctx.lineWidth = 3; ctx.strokeStyle = '#ffe46b'; ctx.stroke(); ctx.globalAlpha = 1; }
  ctx.restore();
}

// 渡鴉的夢境塔（第十章）：和發條塔一樣的功能，不一樣的長相
// 反制塔：避雷針、破魔鏡、重力錨
// 黑洞塔：石柱上一顆黑色的球，外面繞著發光的星環
// 彗星砲：石座上一門朝天的銅砲，砲口含著一顆發光的彗星
function drawCometTower(t, active) {
  rrect(-16, -40, 32, 24, 6); fillStroke('#4a3e64', 3);
  const fire = t.fire > 0 ? t.fire / 0.5 : 0;
  ctx.save(); ctx.translate(0, -42); ctx.rotate(-0.5 + (active ? Math.sin(T * 1.2 + t.id) * 0.08 : 0.2)); ctx.translate(0, -fire * 4);
  rrect(-11, -46, 22, 46, 8); fillStroke('#c9a046', 3);
  ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 2.5; for (const y of [-12, -26]) { ctx.beginPath(); ctx.moveTo(-11, y); ctx.lineTo(11, y); ctx.stroke(); }
  rrect(-14, -54, 28, 12, 5); fillStroke('#e8c870', 3);
  if (active) { drawGlow(0, -58, fire ? 40 : 22, '#ff9a5a', fire ? 1 : 0.5 + Math.sin(T * 4 + t.id) * 0.15); circ(0, -58, 7); fillStroke('#ffd08a', 2); }
  ctx.restore();
  circ(0, -40, 7); fillStroke('#8a6a2a', 3);
}
// 冰柱塔：冰做的塔身，頂上一朵會轉的大雪花
function drawIcicleTower(t, active) {
  ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(-10, -60); ctx.lineTo(10, -60); ctx.lineTo(14, -18); ctx.closePath(); fillStroke('#bfe8ff', 3);
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-6, -56, 3, 34);
  for (const x of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(x - 4, -60); ctx.lineTo(x, -48 + (x ? 0 : 4)); ctx.lineTo(x + 4, -60); ctx.closePath(); fillStroke('#e8faff', 2); }
  const fire = t.fire > 0 ? t.fire / 0.5 : 0;
  ctx.save(); ctx.translate(0, -78 - fire * 4); ctx.rotate(active ? T * 1.2 + t.id : 0);
  if (active) drawGlow(0, 0, fire ? 40 : 24, '#9fe6ff', fire ? 0.9 : 0.4);
  circ(0, 0, 14); fillStroke(active ? '#e8faff' : '#9ab0c8', 3); snowflake(0, 0, 11, active ? '#3d9fd0' : '#6a7a90');
  ctx.restore();
}
// 毛線球塔：貓抓板上面一顆大毛線球，旁邊吊著逗貓棒
function drawYarnTower(t, active) {
  rrect(-15, -52, 30, 36, 6); fillStroke('#d8a878', 3);
  ctx.strokeStyle = 'rgba(120,70,40,.5)'; ctx.lineWidth = 2; for (let y = -48; y < -18; y += 6) { ctx.beginPath(); ctx.moveTo(-13, y); ctx.lineTo(13, y); ctx.stroke(); }
  const fire = t.fire > 0 ? t.fire / 0.5 : 0;
  ctx.save(); ctx.translate(0, -68);
  if (fire < 0.6) {
    ctx.rotate(active ? Math.sin(T * 2 + t.id) * 0.2 : 0);
    circ(0, 0, 16); fillStroke('#ff8fb8', 3);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(0, 0, 13, 5, 0.6 + k * 0.35, 0, Math.PI * 2); ctx.stroke(); }
  }
  ctx.restore();
  ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(14, -50); ctx.quadraticCurveTo(30, -70, 34, -50); ctx.stroke();
  const sw = active ? Math.sin(T * 3 + t.id) * 6 : 0;
  ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(34, -50); ctx.lineTo(34 + sw, -30); ctx.stroke();
  drawStar(34 + sw, -28, 5, '#ffe46b', OUT, 1.5);
}
function drawHoleTower(t, active) {
  const on = t.holeT > 0;
  ctx.beginPath(); ctx.moveTo(-12, -18); ctx.lineTo(-8, -48); ctx.lineTo(8, -48); ctx.lineTo(12, -18); ctx.closePath(); fillStroke('#2a2c58', 3);
  ctx.fillStyle = 'rgba(122,240,255,.5)'; ctx.fillRect(-1.5, -44, 3, 22);
  ctx.save(); ctx.translate(0, -70);
  drawGlow(0, 0, on ? 48 : 34, '#7a5cff', active ? (on ? 0.8 : 0.45 + Math.sin(T * 3) * 0.1) : 0.1);
  const rot = active ? T * (on ? 5 : 1.5) : 0;
  ctx.save(); ctx.rotate(-0.35); ctx.scale(1, 0.38);
  ctx.beginPath(); ctx.arc(0, 0, 27, Math.PI, Math.PI * 2); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = active ? '#7af0ff' : '#5a6a8a'; ctx.stroke();
  ctx.restore();
  circ(0, 0, on ? 18 : 15); const bg = ctx.createRadialGradient(-4, -4, 2, 0, 0, 18); bg.addColorStop(0, '#2a1a60'); bg.addColorStop(1, '#000008'); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke();
  if (active) for (let i = 0; i < 4; i++) { const a = rot + i * Math.PI / 2, r = 10; ctx.fillStyle = 'rgba(190,160,255,.8)'; circ(Math.cos(a) * r, Math.sin(a) * r * 0.6, 1.6); ctx.fill(); }
  ctx.save(); ctx.rotate(-0.35); ctx.scale(1, 0.38);
  ctx.beginPath(); ctx.arc(0, 0, 27, 0, Math.PI); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = active ? '#c9a0ff' : '#6a6a8a'; ctx.stroke();
  ctx.restore();
  ctx.restore();
}
function drawCounterTower(t, active) {
  if (t.type === 'rod') {
    // 避雷針：細長的鐵桿，頂端一顆銅球，纏著線圈；運作時冒小電花
    rrect(-5, -96, 10, 80, 4); fillStroke('#b8c0d8', 3);
    for (const y of [-40, -54, -68]) { ell(0, y, 12, 4); ctx.lineWidth = 3.5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = '#e0a060'; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, -122); ctx.lineTo(5, -102); ctx.lineTo(-5, -102); ctx.closePath(); fillStroke('#ffe46b', 2.5);
    if (active) drawGlow(0, -102, 26, '#fff36b', 0.45 + Math.sin(T * 5 + t.id) * 0.15);
    circ(0, -100, 8); fillStroke('#e0a060', 3);
    if (active) {
      ctx.strokeStyle = '#fff36b'; ctx.lineWidth = 2;
      for (let i = 0; i < 2; i++) {
        const a = T * 7 + i * Math.PI + t.id, x = Math.cos(a) * 16, y = -100 + Math.sin(a) * 10;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 4, y + 5); ctx.lineTo(x - 1, y + 7); ctx.lineTo(x + 3, y + 12); ctx.stroke();
      }
    }
  } else if (t.type === 'mirror') {
    // 破魔鏡：金框的橢圓大鏡子，閃一下的時候發出白光
    rrect(-5, -46, 10, 30, 4); fillStroke('#c9a046', 3);
    ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(0, -40); ctx.lineTo(14, -18); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = '#e8c870'; ctx.stroke();
    const flash = t.fire > 0 ? t.fire / 0.5 : 0;
    if (flash) drawGlow(0, -72, 70, '#ffffff', flash);
    ell(0, -72, 22, 30); fillStroke('#ffd84d', 4);
    ell(0, -72, 16, 23); ctx.fillStyle = active ? '#d8f4ff' : '#8a9ab8'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#c99a20'; ctx.stroke();
    ctx.save(); ell(0, -72, 16, 23); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.75)'; const k = ((T * 0.5 + t.id * 0.3) % 1) * 60 - 30;
    ctx.beginPath(); ctx.moveTo(k - 10, -100); ctx.lineTo(k, -100); ctx.lineTo(k - 14, -44); ctx.lineTo(k - 24, -44); ctx.closePath(); ctx.fill();
    ctx.restore();
    drawStar(0, -106, 6, '#bfe8ff', OUT, 1.5);
  } else if (t.type === 'anchor') {
    // 重力錨：飄在半空、慢慢上下浮動的紫色船錨，地上有一圈圈的重力波
    if (active) for (let i = 0; i < 2; i++) { const k = (T * 0.7 + i / 2) % 1; ctx.globalAlpha = (1 - k) * 0.7; ell(0, -18, 14 + k * 26, 5 + k * 9); ctx.lineWidth = 2.5; ctx.strokeStyle = '#c9a8ff'; ctx.stroke(); }
    ctx.globalAlpha = 1;
    const by = -70 + (active ? Math.sin(T * 2 + t.id) * 4 : 6);
    ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(0, by + 30); ctx.stroke(); ctx.setLineDash([]);
    if (active) drawGlow(0, by, 34, '#a98bff', 0.5);
    circ(0, by - 30, 7); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#8a6ad8'; ctx.stroke();
    rrect(-4, by - 24, 8, 50, 3); fillStroke('#8a6ad8', 3);
    rrect(-14, by - 16, 28, 7, 3); fillStroke('#8a6ad8', 2.5);
    ctx.beginPath(); ctx.moveTo(-22, by + 8); ctx.quadraticCurveTo(-18, by + 30, 0, by + 30); ctx.quadraticCurveTo(18, by + 30, 22, by + 8);
    ctx.lineWidth = 9; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#8a6ad8'; ctx.stroke();
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 22, by + 2); ctx.lineTo(sx * 28, by + 12); ctx.lineTo(sx * 17, by + 12); ctx.closePath(); fillStroke('#8a6ad8', 2.5); }
    drawStar(0, by - 30, 3.5, '#fff6c0', OUT, 1);
  }
}
function drawDreamTower(t, active, spin, baseA) {
  if (t.type === 'gear') {
    // 泡泡砲：圓圓的藍色砲台，砲口一直冒泡泡
    ell(0, -28, 18, 11); fillStroke('#3f6ea0', 3.5);
    ctx.save(); ctx.translate(0, -42); ctx.rotate(t.aim);
    const k = t.fire > 0 ? 4 : 0;
    rrect(-k, -6, 28, 12, 6); fillStroke('#5a8ac0', 3);
    circ(28 - k, 0, 7); fillStroke('#d9f4ff', 2.5);
    ctx.restore();
    circ(0, -44, 15); fillStroke('#7fd4ff', 3);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ell(-5, -50, 4.5, 3); ctx.fill();
    ctx.fillStyle = OUT; circ(-4, -43, 2); ctx.fill(); circ(5, -43, 2); ctx.fill();
    if (active) for (let i = 0; i < 2; i++) {
      const q = (T * 0.8 + i * 0.5 + t.id * 0.3) % 1;
      ctx.globalAlpha = (1 - q) * baseA; circ(-8 + i * 16, -62 - q * 26, 3 + q * 2); ctx.lineWidth = 1.5; ctx.strokeStyle = '#d9f4ff'; ctx.stroke();
    }
    ctx.globalAlpha = baseA;
  } else if (t.type === 'pendulum') {
    // 海草鞭：三根長長的海草，揮動時一起甩出去
    const a = t.swing > 0 ? Math.sin((1 - t.swing / 0.45) * Math.PI * 2) * 1.2 : active ? Math.sin(T * 2 + t.id) * 0.25 : 0.1;
    for (const [ox, h, c, ph] of [[-12, 62, '#3fae7a', 0], [11, 72, '#4fc48a', 2], [0, 54, '#7be3a4', 4]]) {
      ctx.beginPath(); ctx.moveTo(ox, -18);
      for (let k = 1; k <= 7; k++) ctx.lineTo(ox + Math.sin(k * 1.1 + T * 3 + ph) * 4 + a * k * k * 1.3, -18 - h * k / 7);
      ctx.lineWidth = 12; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 7.5; ctx.strokeStyle = c; ctx.stroke();
    }
    circ(0, -20, 9); fillStroke('#f2c9e0', 2.5);
  } else if (t.type === 'bomb') {
    // 海膽炸彈：貝殼盤子上坐著一顆生氣的海膽
    const sh = t.fire > 0 ? Math.sin(T * 90) * 2 : 0;
    ctx.translate(sh, 0);
    ell(0, -24, 24, 9); fillStroke('#f2c9e0', 3);
    ctx.strokeStyle = 'rgba(200,120,160,.6)'; ctx.lineWidth = 1.5;
    for (const x of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(x * 0.6, -30); ctx.lineTo(x * 1.6, -19); ctx.stroke(); }
    ctx.save(); ctx.translate(0, -46); ctx.rotate(active ? spin * 0.25 : 0);
    ctx.beginPath();
    for (let i = 0; i < 24; i++) { const an = i * Math.PI / 12, r = i % 2 ? 15 : 25; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); }
    ctx.closePath(); fillStroke('#7a4ac0', 2.5);
    ctx.restore();
    circ(0, -46, 15); fillStroke('#c98bff', 2.5);
    ctx.fillStyle = OUT; circ(-5, -45, 2.4); ctx.fill(); circ(5, -45, 2.4); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(-9, -52); ctx.lineTo(-3, -49); ctx.moveTo(9, -52); ctx.lineTo(3, -49); ctx.stroke();
  } else if (t.type === 'sand') {
    // 瞌睡燈籠：暖暖的紙燈籠，閉著眼睛打瞌睡
    drawGlow(0, -54, 40, '#ffd88a', active ? 0.5 : 0.15);
    rrect(-3, -40, 6, 22, 2); fillStroke('#8a5a3a', 2.5);
    ell(0, -56, 18, 21); fillStroke(active ? '#ffcf7a' : '#c9b080', 3);
    ctx.strokeStyle = 'rgba(160,100,50,.5)'; ctx.lineWidth = 1.5;
    for (const dy of [-66, -56, -46]) { ctx.beginPath(); ctx.ellipse(0, dy, 17, 3, 0, 0, Math.PI); ctx.stroke(); }
    rrect(-10, -80, 20, 6, 3); fillStroke('#7a4a2e', 2.5); rrect(-10, -38, 20, 6, 3); fillStroke('#7a4a2e', 2.5);
    ctx.lineWidth = 2; ctx.strokeStyle = OUT;
    ctx.beginPath(); ctx.arc(-6, -56, 3.5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(6, -56, 3.5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    if (active) { const q = (T * 0.6 + t.id * 0.2) % 1; ctx.globalAlpha = (1 - q) * baseA; txt('z', 16 + q * 10, -78 - q * 22, 12 + q * 6, '#fff3c0', 'center', 3); ctx.globalAlpha = baseA; }
  } else if (t.type === 'bolt') {
    // 魚叉砲：大大的發射筒，裝著有倒鉤的魚叉和一捲繩子
    ell(0, -24, 21, 8); fillStroke('#3f5a80', 3);
    circ(-16, -34, 7); fillStroke('#c9a46a', 2.5); circ(-16, -34, 3); ctx.fillStyle = '#8a5a3a'; ctx.fill();
    ctx.save(); ctx.translate(0, -40); ctx.rotate(t.aim);
    rrect(-16, -7, 32, 14, 5); fillStroke('#5a7aa0', 3);
    if (t.fire <= 0) {
      ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(30, 0); ctx.lineWidth = 3.5; ctx.strokeStyle = '#e8ecff'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(38, 0); ctx.lineTo(28, -7); ctx.lineTo(31, 0); ctx.lineTo(28, 7); ctx.closePath(); fillStroke('#bfe8ff', 2);
    }
    ctx.restore();
  } else if (t.type === 'rewinder') {
    // 回流漩渦：水盆上轉個不停的漩渦，發動時轉得飛快
    if (t.swing > 0) drawGlow(0, -48, 46, '#5ab8e8', t.swing * 1.4);
    ell(0, -26, 25, 10); fillStroke('#3f6ea0', 3);
    ctx.save(); ctx.translate(0, -50); ctx.scale(1, 0.6); ctx.rotate(-(active ? spin * (t.swing > 0 ? 8 : 1.4) : 0));
    circ(0, 0, 30); fillStroke('#2a5a90', 3);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(0, 0, 25 - k * 8, k * 2, k * 2 + 4.2); ctx.lineWidth = 4; ctx.strokeStyle = k % 2 ? '#bfe8ff' : '#5ab8e8'; ctx.stroke(); }
    ctx.restore();
    ctx.globalAlpha = 0.6 * baseA; ell(0, -70, 10, 4); ctx.fillStyle = '#d9f4ff'; ctx.fill(); ctx.globalAlpha = baseA;
  } else if (t.type === 'horn') {
    // 霧笛：架在腳架上的大海螺，會一陣一陣吐出霧
    ctx.strokeStyle = OUT; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-10, -20); ctx.lineTo(-4, -40); ctx.moveTo(10, -20); ctx.lineTo(4, -40); ctx.stroke();
    ctx.save(); ctx.translate(2, -52); ctx.rotate(-0.25);
    ctx.beginPath(); ctx.moveTo(-22, -15); ctx.quadraticCurveTo(8, -20, 30, -3); ctx.quadraticCurveTo(8, 17, -22, 15); ctx.closePath(); fillStroke('#ffe2ee', 3);
    ctx.strokeStyle = 'rgba(210,130,170,.75)'; ctx.lineWidth = 2;
    for (const x of [0, 13]) { ctx.beginPath(); ctx.moveTo(x, -14 + x * 0.4); ctx.quadraticCurveTo(x + 5, 0, x, 14 - x * 0.4); ctx.stroke(); }
    ell(-22, 0, 7, 15); fillStroke('#ff9fc8', 3);
    ell(-22, 0, 3.5, 9); ctx.fillStyle = '#c0507a'; ctx.fill();
    ctx.restore();
    if (active) for (let i = 0; i < 3; i++) {
      const q = (T * 0.45 + i / 3 + t.id * 0.1) % 1;
      ctx.globalAlpha = (1 - q) * 0.6 * baseA; circ(-26 - q * 30, -56 - q * 18, 7 + q * 14); ctx.fillStyle = '#eef0ff'; ctx.fill();
    }
    ctx.globalAlpha = baseA;
  }
}

// ============================================================
//  夥伴
// ============================================================
// 過關加入的夥伴（原點在腳底、面向左；呼叫前已經翻好方向）
function drawNewUnit(u, icon) {
  const f = icon ? 1.2 : 1;
  if (u.type === 'windup') { ctx.scale(0.5 * f, 0.5 * f); feet(u.moving ? Math.sin(u.walk * 0.24) : 0); drawWindup(u); }
  else if (u.type === 'imp') { ctx.scale(0.62 * f, 0.62 * f); drawImp(u); }
  else if (u.type === 'bomber') { ctx.scale(0.5 * f, 0.5 * f); feet(u.moving ? Math.sin(u.walk * 0.24) : 0); drawBomber(u); }
  else if (u.type === 'golem') { ctx.scale((icon ? 0.42 : 0.5), (icon ? 0.42 : 0.5)); drawGolem(u); }
  else if (u.type === 'treant') { ctx.scale((icon ? 0.36 : 0.46), (icon ? 0.36 : 0.46)); drawTreant(u); }
  else if (u.type === 'knight') { ctx.scale(0.5 * f, 0.5 * f); feet(u.moving ? Math.sin(u.walk * 0.24) : 0); drawKnight(u); }
  else if (u.type === 'mknight') { ctx.scale(0.5 * f, 0.5 * f); feet(u.moving ? Math.sin(u.walk * 0.24) : 0); drawMirrorKnight(Object.assign(u, { mref: 1 })); }
  else if (u.type === 'moth') { ctx.scale(0.9 * f, 0.9 * f); drawMoth(u); }
  else if (u.type === 'turtle') { ctx.scale(0.62 * f, 0.62 * f); drawTurtle(u); }
  else if (u.type === 'shadow') drawShade(0, 6, icon ? 0.42 : 0.36, u.age || T);
  else if (u.type === 'snowman') { ctx.scale(f, f); drawSnowman(u); }
  else if (u.type === 'penguin') { ctx.scale(f * 1.1, f * 1.1); drawPenguin(u); }
  else if (u.type === 'kitty') { if (u.leapT > 0) ctx.translate(0, -Math.sin((1 - u.leapT / 0.35) * Math.PI) * 20); ctx.scale(f, f); drawKitty(u); }
  else if (u.type === 'catking') { if (u.face > 0) ctx.scale(-1, 1); drawMoonCat(0, 0, icon ? 0.36 : 0.44, u.age || T, { sad: true, noGlow: true, paw: u.swing > 0 }); }
  else if (u.type === 'crystal') { ctx.scale(f, f); drawIceCrystal(u); }
}
function drawUnit(u) {
  const D = UNIT[u.type], lift = D.air ? 1 : u.floatT > 0 ? Math.min(1, ((u.floatMax || 5) - u.floatT) * 3, u.floatT * 3) : 0;
  const fly = lift ? FLY * lift + Math.sin(u.age * 2 + u.id) * 4 * lift : 0;
  ctx.save(); ctx.translate(u.x, u.y - fly); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (u.warmT > 0) drawGlow(0, -D.h * 0.5, D.h * 0.85, '#ffc860', 0.4 + Math.sin(T * 6) * 0.1);
  if (u.back > 0) drawGlow(0, -D.h * 0.5, D.h, '#b38bff', 0.7);
  if (u.hasteT > 0) {                                   // 加速術：腳下的風
    ctx.strokeStyle = 'rgba(255,200,120,.8)'; ctx.lineWidth = 2.5;
    for (let i = 0; i < 3; i++) { const k = (T * 3 + i / 3) % 1, x = (u.face > 0 ? -1 : 1) * (14 + k * 26); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.moveTo(x, -8 - i * 10); ctx.lineTo(x + (u.face > 0 ? -1 : 1) * 14, -8 - i * 10); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  if (u.rallyT > 0) drawGlow(0, -D.h * 0.5, D.h * 0.9, '#ff8fb8', 0.45 + Math.sin(T * 8) * 0.15);
  if (D.ward && G && state === 'play') {               // 鏡盾騎士的守護圈
    const wr = starOn('mknight') ? 130 : D.ward;
    ctx.save(); ctx.scale(1, 0.4); circ(0, 0, wr); ctx.fillStyle = 'rgba(191,232,255,.07)'; ctx.fill();
    ctx.setLineDash([8, 8]); ctx.lineDashOffset = -T * 20; ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(191,232,255,.55)'; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  }
  if (u.dash > 0) drawGlow(0, -D.h * 0.5, D.h, '#ff9fd8', 0.6);
  if (u.shade) { drawGlow(0, -D.h * 0.5, D.h * 0.9, '#6a4ad0', 0.65); ctx.globalAlpha = 0.72; }   // 影子：小影變的、影分身
  if (u.mistT > 0) { drawGlow(0, -D.h * 0.5, D.h, '#bfe8ff', 0.8); ctx.globalAlpha = 0.35; }
  else if (u.phased && UNIT[u.type].phase !== true) ctx.globalAlpha = u.slideT > 0 ? 0.6 : 0.35;
  if (u.rew > 0) { ctx.save(); ctx.translate(0, -D.h - 8); ctx.rotate(T * 10); drawGear(0, 0, 9, 6, 0, '#ffd84d', 2); ctx.restore(); }
  if (u.type === 'giant') {
    if (u.face < 0) ctx.scale(-1, 1);
    drawGingerbread(0, 0, 0.42, u.swing > 0 ? Math.sin((1 - u.swing / 0.4) * Math.PI) : 0, u.hp / u.max);
  } else {
    if (u.face > 0) ctx.scale(-1, 1);
    if (u.type === 'bandit') { ctx.scale(0.5, 0.5); feet(Math.sin(u.walk * 0.24)); drawBandit(u); }
    else if (u.type === 'slime') drawSlime(u, 0.62);
    else if (u.type === 'mini') drawSlime(u, 0.4);
    else if (u.type === 'crab') { ctx.scale(0.6, 0.6); drawCrab(u); }
    else if (u.type === 'dragon') { ctx.scale(0.36, 0.36); ctx.translate(-14, 30); drawDragon(u); }
    else if (u.type === 'wolf') { ctx.scale(0.5, 0.5); drawWolf(u); }
    else if (u.type === 'shield') { ctx.scale(0.5, 0.5); feet(Math.sin(u.walk * 0.24)); drawShieldman(u); }
    else if (u.type === 'bat') { ctx.scale(0.55, 0.55); drawBat(u); }
    else if (u.type === 'ghost') { ctx.scale(0.56, 0.56); drawGhost(u); }
    else if (u.type === 'fairy') drawFairy(0, -14, 1.5, u.age);
    else if (u.type === 'ram') { ctx.scale(0.42, 0.42); ctx.translate(18, 0); drawRam(u); }
    else drawNewUnit(u);
  }
  ctx.restore();
  if (u.type === 'fairy' && u.healing) { circ(u.x, u.y, 90); ctx.fillStyle = 'rgba(159,240,200,.07)'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(159,240,200,.35)'; ctx.stroke(); }
  const cy = u.y - fly - D.h * 0.5;
  if (u.floatT > 0) {                                   // 牛奶泡泡
    const r = D.h * 0.62 + 8;
    circ(u.x, cy, r); ctx.fillStyle = 'rgba(255,220,236,.22)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,240,248,.9)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(u.x, cy, r * 0.72, 1.1 * Math.PI, 1.4 * Math.PI); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke();
  }
  if (u.hit > 0) drawGlow(u.x, cy, D.h * 0.7, '#ffffff', u.hit * 6);
  if (u.shield > 0) {
    circ(u.x, cy, D.h * 0.62 + 6); ctx.fillStyle = 'rgba(201,168,255,.22)'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(232,220,255,.9)'; ctx.stroke();
  }
  if (u.netT > 0) {                                     // 被捕夢網網住
    ctx.save(); ctx.translate(u.x, cy); ctx.rotate(u.age); ctx.globalAlpha = Math.min(1, u.netT);
    ctx.strokeStyle = '#ff9fd8'; ctx.lineWidth = 1.8; circ(0, 0, D.h * 0.45 + 4); ctx.stroke();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * (D.h * 0.45 + 4), Math.sin(a) * (D.h * 0.45 + 4)); ctx.stroke(); }
    ctx.restore();
  }
  if (u.iceT > 0) {                                     // 被冰柱凍住：包在冰塊裡
    const iw = D.r * 1.6, ih = D.h + 10;
    ctx.save(); ctx.globalAlpha = Math.min(1, u.iceT * 3) * 0.75; rrect(u.x - iw / 2, u.y - fly - ih, iw, ih + 4, 6); fillStroke('rgba(200,240,255,.55)', 2.5, '#e8faff');
    ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(u.x - iw / 2 + 5, u.y - fly - ih + 6, 4, ih * 0.5); ctx.restore();
  }
  if (u.sleep > 0 && !(u.shadeT > 0) && !(u.iceT > 0)) { // 睡著了
    for (let i = 0; i < 2; i++) { const z = (T * 0.9 + i * 0.5) % 1; ctx.globalAlpha = 1 - z; txt(i ? 'z' : 'Z', u.x + 10 + z * 12, cy - D.h * 0.5 - 6 - z * 22, 13 + i * -3, '#e0d0ff', 'center', 3); }
    ctx.globalAlpha = 1;
  }
  if (u.slow > 0) { for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1 + u.id; ctx.fillStyle = '#ffd88a'; circ(u.x + Math.cos(a) * 14, u.y - 4 + Math.sin(a) * 4, 2); ctx.fill(); } }
  if (u.hp < u.max || u.shield > 0) {
    const bw = D.big ? 44 : 28, by = u.y - fly - D.h - 10;
    rrect(u.x - bw / 2 - 2, by - 2, bw + 4, 8, 4); ctx.fillStyle = OUT; ctx.fill();
    rrect(u.x - bw / 2, by, bw * Math.max(0, u.hp / u.max), 4, 2); ctx.fillStyle = u.hp / u.max > 0.4 ? '#7be38a' : '#ffb03d'; ctx.fill();
    if (u.shield > 0) { rrect(u.x - bw / 2, by, bw * Math.min(1, u.shield / u.max), 4, 2); ctx.fillStyle = 'rgba(220,200,255,.9)'; ctx.fill(); }
  }
}

// ============================================================
//  子彈、特效
// ============================================================
function drawShots() {
  const dream = LV.skin === 'dream';
  for (const s of G.shots) {
    if (dream && s.kind === 'bomb') {
      const k = s.t / s.dur, x = s.x0 + (s.x1 - s.x0) * k, gy = s.y0 + 10 + (s.y1 - s.y0 - 10) * k, y = gy - Math.sin(k * Math.PI) * 90;
      ctx.globalAlpha = 0.3; ctx.fillStyle = '#000'; ell(x, gy, 9 * (0.6 + k * 0.4), 3.5); ctx.fill(); ctx.globalAlpha = 1;
      ctx.save(); ctx.translate(x, y); ctx.rotate(s.t * 10); ctx.beginPath();
      for (let i = 0; i < 16; i++) { const an = i * Math.PI / 8, r = i % 2 ? 6 : 11; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); }
      ctx.closePath(); fillStroke('#7a4ac0', 2); circ(0, 0, 6); ctx.fillStyle = '#c98bff'; ctx.fill();
      ctx.restore();
    } else if (dream && s.kind === 'bullet') {
      circ(s.x, s.y, 6); ctx.fillStyle = 'rgba(191,232,255,.35)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#e8f8ff'; ctx.stroke();
      ctx.fillStyle = '#ffffff'; circ(s.x - 2, s.y - 2, 1.6); ctx.fill();
    } else if (dream && s.kind === 'arrow') {
      ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.ang || 0);
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(6, 0); ctx.lineWidth = 3; ctx.strokeStyle = '#e8ecff'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(-40, 6, -52, 0); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(232,236,255,.6)'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(3, -6); ctx.lineTo(6, 0); ctx.lineTo(3, 6); ctx.closePath(); fillStroke('#bfe8ff', 1.5);
      ctx.restore();
    } else if (s.kind === 'bomb') {
      const k = s.t / s.dur, x = s.x0 + (s.x1 - s.x0) * k, gy = s.y0 + 10 + (s.y1 - s.y0 - 10) * k, y = gy - Math.sin(k * Math.PI) * 90;
      ctx.globalAlpha = 0.3; ctx.fillStyle = '#000'; ell(x, gy, 9 * (0.6 + k * 0.4), 3.5); ctx.fill(); ctx.globalAlpha = 1;
      ctx.save(); ctx.translate(x, y); ctx.rotate(s.t * 12);
      circ(0, 0, 8); fillStroke('#ff6a6a', 2.5); circ(0, 0, 4.5); ctx.fillStyle = '#fff6e8'; ctx.fill();
      circ(-6, -7, 3); fillStroke('#ffd84d', 1.5); circ(6, -7, 3); fillStroke('#ffd84d', 1.5);
      ctx.restore();
    } else if (s.kind === 'arrow') {
      ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.ang || 0);
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(4, 0); ctx.lineWidth = 3; ctx.strokeStyle = '#e8ecff'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(1, -5); ctx.lineTo(1, 5); ctx.closePath(); fillStroke('#7ad7ff', 1.5);
      ctx.restore();
    } else if (s.kind === 'net') {
      ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(T * 8);
      drawGlow(0, 0, 14, '#ff9fd8', 0.5);
      ctx.strokeStyle = '#ffd0ec'; ctx.lineWidth = 1.8; circ(0, 0, 9); ctx.stroke();
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 9, Math.sin(a) * 9); ctx.lineTo(-Math.cos(a) * 9, -Math.sin(a) * 9); ctx.stroke(); }
      ctx.restore();
    } else {
      drawGlow(s.x, s.y, 10, '#ffe0a0', 0.6);
      circ(s.x, s.y, 4.5); fillStroke('#ffe0a0', 1.5);
    }
  }
}
function drawFx() {
  for (const r of G.rings) {
    const k = r.t / r.dur, rr = r.r * (r.from + (1 - r.from) * k);
    ctx.globalAlpha = (1 - k) * 0.8; circ(r.x, r.y, rr); ctx.lineWidth = 4; ctx.strokeStyle = r.color; ctx.stroke();
    ctx.globalAlpha = (1 - k) * 0.15; ctx.fillStyle = r.color; ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (const b of G.beams) {
    if (b.t < 0) continue;
    const k = b.t / b.dur, hk = Math.min(1, k * 2.2);
    const hx = b.x0 + (b.x1 - b.x0) * hk, hy = b.y0 + (b.y1 - b.y0) * hk;
    if (b.star) { drawGlow(hx, hy, 22, b.color, 1 - k); drawStar(hx, hy, 8, b.color, OUT, 0); continue; }
    ctx.globalAlpha = 1 - k; ctx.lineWidth = 6; ctx.strokeStyle = b.color;
    ctx.beginPath(); ctx.moveTo(b.x0, b.y0); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.globalAlpha = 1; drawGlow(hx, hy, 20, b.color, 1 - k);
  }
  ctx.globalAlpha = 1;
  for (const s of G.stamps || []) drawStamp(s);
  for (const p of G.parts) {
    ctx.globalAlpha = Math.min(1, p.life / p.max * 1.6);
    if (p.shape === 'star') drawStar(p.x, p.y, p.size * 1.3, p.color, OUT, 0);
    else if (p.shape === 'plus') { ctx.fillStyle = p.color; ctx.fillRect(p.x - p.size, p.y - 1.2, p.size * 2, 2.4); ctx.fillRect(p.x - 1.2, p.y - p.size, 2.4, p.size * 2); }
    else if (p.rot != null) drawSuitPart(p);
    else { ctx.fillStyle = p.color; circ(p.x, p.y, p.size); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  for (const x of G.texts) {
    ctx.globalAlpha = Math.min(1, (x.dur - x.t) * 3);
    if (x.kind === 'coin') { drawNightCoin(x.x - 14, x.y, 0.8); txt(x.s, x.x + 2, x.y, x.size, x.color, 'left', 4); }
    else txt(x.s, x.x, x.y, x.size, x.color, 'center', 4);
  }
  ctx.globalAlpha = 1;
}

// ============================================================
//  戰場
// ============================================================
function drawField() {
  drawBg();
  drawThemeFx();
  drawBelts();
  drawRouteSign();
  drawLightGround();
  drawBubbles();
  // 惡夢之眼盯著的範圍、反制塔罩住的範圍
  const ZONE = { eye: ['rgba(200,140,255,.06)', 'rgba(220,170,255,.4)'], rod: ['rgba(255,243,107,.05)', 'rgba(255,243,107,.4)'],
                 mirror: ['rgba(191,232,255,.05)', 'rgba(191,232,255,.4)'], anchor: ['rgba(169,139,255,.09)', 'rgba(190,160,255,.55)'],
                 hole: ['rgba(80,50,160,.07)', 'rgba(150,110,255,.45)'] };
  for (const t of G.towers) {
    const z = ZONE[t.type];
    if (!z || t.build > 0 || t.hidden || t.jam > 0) continue;
    circ(t.x, t.y, tstat(t).range); ctx.fillStyle = z[0]; ctx.fill();
    ctx.setLineDash([4, 10]); ctx.lineDashOffset = t.type === 'anchor' ? T * 12 : 0; ctx.lineWidth = 2; ctx.strokeStyle = z[1]; ctx.stroke(); ctx.setLineDash([]);
  }
  // 黑洞：張開的時候，路中間出現吸人的漩渦
  for (const t of G.towers) {
    if (!(t.holeT > 0) || !t.holeD || t.hidden) continue;
    const k = Math.min(1, t.holeT * 3);
    for (const c of t.holeD) if (c) {
      ctx.save(); ctx.translate(c.x, c.y); ctx.scale(1, 0.55); ctx.globalAlpha = k;
      const vg = ctx.createRadialGradient(0, 0, 4, 0, 0, 80); vg.addColorStop(0, 'rgba(0,0,10,.9)'); vg.addColorStop(0.5, 'rgba(60,30,140,.45)'); vg.addColorStop(1, 'rgba(60,30,140,0)');
      circ(0, 0, 80); ctx.fillStyle = vg; ctx.fill();
      ctx.rotate(-T * 6); ctx.lineWidth = 3;
      for (let arm = 0; arm < 4; arm++) { ctx.beginPath(); for (let i = 0; i < 26; i++) { const r = 6 + i * 3, a = arm * Math.PI / 2 + i * 0.22; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.strokeStyle = arm % 2 ? 'rgba(122,240,255,.6)' : 'rgba(190,160,255,.6)'; ctx.stroke(); }
      ctx.restore();
    }
  }
  // 沙漏塔的減速範圍
  for (const t of G.towers) {
    if (t.type !== 'sand' || t.build > 0 || t.hidden) continue;
    const st = tstat(t);
    ctx.globalAlpha = t.jam > 0 ? 0.25 : 1;
    circ(t.x, t.y, st.range); ctx.fillStyle = 'rgba(255,216,138,.07)'; ctx.fill();
    ctx.setLineDash([10, 10]); ctx.lineDashOffset = -T * 20; ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,216,138,.45)'; ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }
  // 空地
  for (let i = 0; i < SLOTS.length; i++) {
    if (G.towers.some(t => t.slot === i)) continue;
    const s = SLOTS[i];
    if ((FOG.length && fogAt(s) || G.boss && G.boss.storm > 0) && !litAt(s)) continue;   // 霧裡（或風暴中）的空地也看不見
    ell(s.x, s.y - 4, 26, 9); ctx.fillStyle = 'rgba(201,164,106,.18)'; ctx.fill();
    ctx.setLineDash([6, 6]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(224,192,122,.55)'; ctx.stroke(); ctx.setLineDash([]);
  }
  drawPortal();
  const sel = infoTower();
  if (sel && !sel.hidden) {
    const st = tstat(sel);
    circ(sel.x, sel.y, st.range); ctx.fillStyle = 'rgba(255,228,107,.08)'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,228,107,.7)'; ctx.stroke();
  }
  // 影子
  ctx.fillStyle = 'rgba(10,4,30,.35)';
  for (const t of G.towers) { if (t.hidden) continue; ell(t.x, t.y + 2, 32, 11); ctx.fill(); }
  for (const u of G.units) { const D = UNIT[u.type]; ell(u.x, u.y + 1, D.r * (D.air ? 0.8 : 1), D.r * 0.36); ctx.fill(); }
  // 依照 y 排序的地面物件
  const list = [];
  for (const t of G.towers) if (!t.hidden) list.push({ y: t.y, f: () => drawTower(t, t === sel) });
  for (const u of G.units) if (!isAir(u)) list.push({ y: u.y, f: () => drawUnit(u) });
  list.push({ y: VIVI.y, f: drawCamp });
  list.push({ y: CORE.y, f: LV.boss === 'clock' ? drawBossCore : LV.boss === 'raven' ? drawRavenBoss : LV.boss === 'night' ? drawNightBoss : LV.boss === 'nox' ? drawNoxBoss
    : LV.boss === 'shade' || LV.ch === 13 ? drawThroneCore
    : LV.ch === 14 ? drawIceCore : LV.ch === 15 ? drawMoonCore
    : LV.ch === 10 ? drawLanternCore : LV.ch === 11 ? drawCrystalCore : LV.ch === 12 ? drawVoidCore : drawCore });
  if (LV.sign) list.push({ y: LV.sign[1], f: drawSignpost });
  if (G.walls) for (const w of G.walls.list) list.push({ y: w.y, f: () => drawSnowWall(w) });
  list.sort((a, b) => a.y - b.y);
  for (const o of list) o.f();
  for (const u of G.units) if (isAir(u)) drawUnit(u);
  drawShots();
  drawFx();
  drawVoidFx();
  drawStarFx();
  drawWinterFx();
  drawFog();
  drawStorm();
  drawOwlFly();
  drawThief();
  drawMotes();
  if (G.rewind.wave > 0 && CH.n === 10) drawTide(G.rewind.wave / 1.2);
  else if (G.rewind.wave > 0) {
    const k = G.rewind.wave / 1.2;
    ctx.fillStyle = `rgba(150,90,230,${0.28 * k})`; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, H / 2); ctx.rotate(-(1 - k) * 6);
    circ(0, 0, 160 + (1 - k) * 200); ctx.lineWidth = 8; ctx.strokeStyle = '#e0ccff'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -120); ctx.moveTo(0, 0); ctx.lineTo(80, 0); ctx.lineWidth = 10; ctx.stroke();
    ctx.restore();
  }
  drawBolts();
  if (G.flashAll > 0) { ctx.fillStyle = `rgba(255,240,180,${G.flashAll * 0.5})`; ctx.fillRect(0, 0, W, H); }
}
// 落雷：從天上劈下來的閃電
function drawBolts() {
  for (const b of G.bolts) {
    const k = b.t / 0.5;
    ctx.save(); ctx.globalAlpha = 1 - k; ctx.lineJoin = 'round';
    let x = b.x + 10, y = HUD_H;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let i = 1; i <= 7; i++) { y = HUD_H + (b.y - 50 - HUD_H) * i / 7; x = b.x + (i < 7 ? (rnd(i + b.x) - 0.5) * 40 : 0); ctx.lineTo(x, y); }
    ctx.lineWidth = 10; ctx.strokeStyle = '#fff36b'; ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    drawGlow(b.x, b.y - 50, 70, '#fff8a0', 1 - k);
    ctx.restore();
  }
}

// 戰場上的寵物：飄在維維旁邊，放技能時跳一下並射出光
function drawBattlePet() {
  const p = G.pet, x = PET_POS.x, y = PET_POS.y + Math.sin(T * 2.2) * 3;
  if (p.beam) {
    const a = 1 - p.beam.t / 0.4;
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = p.beam.color; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - 20);
    if (p.beam.zap) { const n = 6; for (let i = 1; i <= n; i++) { const k = i / n; ctx.lineTo(x + (p.beam.x - x) * k + (i < n ? (Math.random() - 0.5) * 16 : 0), y - 20 + (p.beam.y - y + 20) * k + (i < n ? (Math.random() - 0.5) * 16 : 0)); } }
    else ctx.quadraticCurveTo((x + p.beam.x) / 2, Math.min(y, p.beam.y) - 60, p.beam.x, p.beam.y);
    ctx.stroke(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  if (petUltReady()) {                                   // 合體技準備好了：發光並提示
    drawGlow(x, y - 10, 46 + Math.sin(T * 5) * 6, '#ffe46b', 0.75);
    ctx.save(); ctx.translate(x + 2, y - 76 + Math.sin(T * 4) * 2);
    rrect(-40, -13, 80, 26, 13); fillStroke('#ffe46b', 2.5); txt('合體技 P', 0, 1, 13, OUT); ctx.beginPath(); ctx.moveTo(-6, 12); ctx.lineTo(0, 20); ctx.lineTo(6, 12); ctx.fillStyle = '#ffe46b'; ctx.fill();
    ctx.restore();
  }
  ell(x, PET_POS.y + 24, 12, 4); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  drawPet(p.id, petStage(p.lv), x, y + 20, 0.8, T, p.act);
  const P = petDef(p.id), k = 1 - Math.max(0, p.cd) / P.cd(p.lv);
  if (petUltReady()) return;
  ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y - 52, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = P.color; ctx.beginPath(); ctx.arc(x, y - 52, 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); ctx.stroke();
}
// 合體技發動：大大的寵物飛過畫面＋招式名稱
function drawPetUltFx() {
  const p = G && G.pet;
  if (!p || p.ultFx == null) return;
  const t = p.ultFx, a = t < 0.2 ? t / 0.2 : t > 1.2 ? Math.max(0, (1.6 - t) / 0.4) : 1, U = PET_ULT[p.id];
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(20,10,40,.82)'; ctx.fillRect(0, 240, W, 220);
  const g = ctx.createLinearGradient(0, 250, 0, 450); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, petDef(p.id).color + '88'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 250, W, 200);
  const px = 240 + Math.min(1, t / 0.35) * 160;
  drawGlow(px, 330, 120, petDef(p.id).color, 0.6);
  drawPet(p.id, 2, px, 420, 2.6, T, 0.5);
  drawWizard(px + 170, 430, 0.9, T, 1, '#ffe46b');
  txt('合體技', 880, 304, 24, '#ffffff', 'center', 6);
  txt(U.name + '！', 880, 358, 58, '#ffe46b', 'center', 10);
  txt(U.desc, 880, 412, 17, '#ffffff', 'center', 5);
  ctx.restore();
}
