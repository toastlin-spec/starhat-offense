
// ============================================================
//  我方夥伴（送出去的兵）
//  eco：每派一隻，之後每 6 秒的糖晶收入就多這麼多
//  breach：走到鐘塔核心時造成的傷害
// ============================================================
const UNIT = {
  bandit:  { name: '強盜小弟',   from: '巴頓的小弟',   cost: 15,  hp: 80,  speed: 70, eco: 1.2, breach: 1,  gap: 0.12, unlock: 0,  r: 15, h: 40,
             desc: '便宜又跑得快，最適合拿來衝收入。' },
  slime:   { name: '軟糖史萊姆', from: '咕咕撿來的',   cost: 35,  hp: 210,  speed: 52, eco: 1.6, breach: 2,  gap: 0.16, unlock: 0,  r: 15, h: 28, split: 2,
             desc: '倒下時會分裂成 2 隻小史萊姆繼續前進。' },
  crab:    { name: '鉗子蟹',     from: '克拉肯派來的', cost: 55,  hp: 320, speed: 42, eco: 2,   breach: 3,  gap: 0.22, unlock: 30, r: 18, h: 32, armor: true,
             desc: () => `硬殼：${tname('gear')}和${tname('pendulum')}只打得出一半傷害。` },
  giant:   { name: '薑餅巨人',   from: '維維召喚的',   cost: 130, hp: 1500, speed: 26, eco: 2.5, breach: 8,  gap: 0.5, unlock: 60, r: 24, h: 66, big: true, punch: true,
             desc: '血超厚，經過塔旁邊時會一拳把塔打到停擺。' },
  dragon:  { name: '飛龍',       from: '維維救回來的', cost: 160, hp: 600, speed: 44, eco: 1,   breach: 10, gap: 0.6, unlock: 90, r: 22, h: 60, air: true, big: true, breath: true,
             desc: () => `飛在天上，只有${tname('bolt')}打得到；飛過塔的時候會噴火，讓塔停擺 1.6 秒。` },
  // ---- 在星星小舖買得到的夥伴（原作的敵人，改過自新來幫忙）----
  wolf:    { name: '狼騎兵',     from: '巴頓的斥候',   cost: 40,  hp: 150, speed: 100, eco: 1.3, breach: 2, gap: 0.14, unlock: 10, r: 16, h: 40, swift: true, shop: 40,
             desc: () => `跑得超快，${tname('sand')}的減速對牠只剩一半。`, th: { swarm: 1.2 } },
  shield:  { name: '盾牌兵',     from: '城門的守衛',   cost: 60,  hp: 360, speed: 42, eco: 1.8, breach: 2,  gap: 0.2, unlock: 20, r: 17, h: 46, guard: true, shop: 60,
             desc: '舉著大盾牌：身邊的夥伴受到的傷害少 30%。', th: { armor: 0.7, swarm: 0.5 } },
  fairy:   { name: '治療小精靈', from: '森林的朋友',   cost: 70,  hp: 150, speed: 46, eco: 1.5, breach: 1,  gap: 0.2, unlock: 40, r: 12, h: 26, air: true, heal: 14, shop: 80,
             desc: () => `飛在天上，幫身邊的夥伴每秒回 14 點血；只有${tname('bolt')}打得到。`, th: { air: 0.6, heal: 1 } },
  bats:    { name: '蝙蝠群',     from: '火山洞窟來的', cost: 60,  hp: 70,  speed: 82, eco: 1.6, breach: 1,  gap: 0.3, unlock: 45, r: 12, h: 26, air: true, group: 3, kid: 'bat', shop: 80,
             desc: () => `一次派出 3 隻會飛的蝙蝠，只有${tname('bolt')}打得到。`, th: { air: 1 } },
  ghost:   { name: '糖晶幽靈',   from: '聖殿的幽靈',   cost: 75,  hp: 230, speed: 52, eco: 2,   breach: 3,  gap: 0.24, unlock: 50, r: 15, h: 40, phase: true, shop: 100,
             desc: '每 4.5 秒會變透明 1.8 秒，這時候塔打不到它。', th: { swarm: 1, phase: 1 } },
  ram:     { name: '攻城槌',     from: '強盜團的寶貝', cost: 120, hp: 1000, speed: 28, eco: 2.2, breach: 16, gap: 0.5, unlock: 75, r: 26, h: 40, armor: true, big: true, shop: 120,
             desc: () => `硬殼又耐打，撞到核心一次 -16！${tname('gear')}和${tname('pendulum')}只打得出一半傷害。`, th: { armor: 1, big: 0.6 } },
  // ---- 過關就會加入的夥伴（原作的角色）----
  windup:  { name: '發條兵',     from: '鐘錶匠的玩具', cost: 30,  hp: 110, speed: 60, eco: 1.4, breach: 2,  gap: 0.14, unlock: 0,  r: 15, h: 56, revive: true,
             desc: '倒下以後會自己上緊發條，用一半的血再站起來一次。', th: { swarm: 1 } },
  imp:     { name: '小惡魔',     from: '火山的搗蛋鬼', cost: 45,  hp: 120, speed: 74, eco: 1.4, breach: 1,  gap: 0.2, unlock: 20, r: 13, h: 36, air: true, steal: 20,
             desc: () => `會飛，只有${tname('bolt')}打得到；鑽進核心偷走 20 金幣、帶回 15 糖晶。`, th: { air: 0.8 } },
  bomber:  { name: '炸彈哥布林', from: '強盜團的爆破手', cost: 50, hp: 170, speed: 56, eco: 1.5, breach: 2, gap: 0.2, unlock: 30, r: 15, h: 50, blast: true,
             desc: '被打倒時炸彈會爆炸，讓附近的塔停擺 2.5 秒。', th: { swarm: 0.6 } },
  golem:   { name: '石頭魔像',   from: '遺跡的守護者', cost: 110, hp: 1300, speed: 27, eco: 2.2, breach: 6, gap: 0.5, unlock: 50, r: 24, h: 70, big: true, taunt: true,
             desc: '嘲諷：射程裡有魔像的塔，只能先打魔像，後面的夥伴就安全了。', th: { big: 1 } },
  treant:  { name: '樹人',       from: '沉睡森林的老樹', cost: 90, hp: 750, speed: 32, eco: 2,   breach: 4, gap: 0.4, unlock: 40, r: 22, h: 80, big: true, regen: 0.04,
             desc: '每秒自己回復 4% 的血，越打越打不倒。', th: { big: 0.7, heal: 0.6 } },
  knight:  { name: '水晶騎士',   from: '鏡子迷宮的騎士', cost: 85, hp: 420, speed: 46, eco: 1.8, breach: 5, gap: 0.3, unlock: 40, r: 17, h: 60, charge: true,
             desc: '每 7 秒衝鋒 2 秒：速度變 2.4 倍、不會被減速、受到的傷害減半。', th: { swarm: 0.8, armor: 0.5 } },
  mknight: { name: '鏡盾騎士',   from: '倒影深淵的騎士', cost: 80, hp: 380, speed: 42, eco: 1.7, breach: 3, gap: 0.3, unlock: 30, r: 17, h: 60, ward: 90,
             desc: () => `鏡盾護住身邊的夥伴：不怕${tname('mirror')}、${tname('anchor')}、黑洞塔和虛空之手。`, th: { swarm: 0.6, armor: 0.4 } },
  moth:    { name: '星光飛蛾',   from: '吸魔漩渦的飛蛾', cost: 40, hp: 90, speed: 64, eco: 1.3, breach: 1, gap: 0.2, unlock: 15, r: 12, h: 30, air: true, mana: 0.6,
             desc: () => `會飛；在場上時維維每秒多回 0.6 魔力，撞到核心再 +12 魔力。`, th: { air: 0.6 } },
  turtle:  { name: '星殼龜',     from: '流星山的老烏龜', cost: 65, hp: 520, speed: 34, eco: 1.8, breach: 4, gap: 0.3, unlock: 30, r: 20, h: 40, armor: true, starproof: true,
             desc: () => `背著流星碎片做的殼：流星雨和${tname('comet')}只打得出兩成傷害；${tname('gear')}和${tname('pendulum')}也只打得出一半。`, th: { armor: 0.8 } },
  shadow:  { name: '小影',       from: '維維的影子',   cost: 70, hp: 100, speed: 50, eco: 1.5, breach: 2, gap: 0.3, unlock: 40, r: 15, h: 56, copy: true,
             desc: '變成你「上一次派出的夥伴」的影子，用 6 成的血再衝一次（先派出強壯的夥伴，再派小影最划算）。', th: { swarm: 0.5 } },
  snowman: { name: '雪人',       from: '雪姬堆的雪人', cost: 55, hp: 460, speed: 38, eco: 1.6, breach: 3, gap: 0.26, unlock: 25, r: 18, h: 58, snowy: true,
             desc: () => `不怕冷：暴風雪減不了它的速度、${tname('icicle')}凍不住它；敲雪牆的力氣是別人的 3 倍。`, th: { armor: 0.5, swarm: 0.3 } },
  penguin: { name: '企鵝',       from: '冰湖的企鵝',   cost: 40, hp: 130, speed: 56, eco: 1.3, breach: 2, gap: 0.18, unlock: 15, r: 13, h: 36, slide: true,
             desc: '每 5 秒趴下來肚子滑行 1.4 秒：跑 3 倍快、不會被減速，而且塔打不到。', th: { swarm: 1 } },
  kitty:   { name: '毛線貓',     from: '月貓王的小貓', cost: 50, hp: 220, speed: 60, eco: 1.5, breach: 2, gap: 0.2, unlock: 20, r: 14, h: 40, steady: true, pounce: true,
             desc: () => `四隻腳站得超穩：${tname('yarn')}、${tname('rewinder')}和貓掌都推不回去；每 4 秒往前飛撲一大步。`, th: { swarm: 0.8 } },
  catking: { name: '月貓王',     from: '改過自新的貓王', cost: 100, hp: 1100, speed: 30, eco: 2.2, breach: 7, gap: 0.5, unlock: 50, r: 24, h: 76, big: true, steady: true, swipe: true,
             desc: '什麼都推不回去；每 5 秒用貓掌把最近的塔拍到停擺 2.5 秒，黑暗裡躲起來的塔也看得見。', th: { big: 1 } },
  crystal: { name: '冰晶誘餌', hp: 500, speed: 0, breach: 0, r: 16, h: 54, child: true, taunt: true, decoy: true, steady: true },
  mini:    { name: '小史萊姆', hp: 75, speed: 66, breach: 1, r: 10, h: 18, child: true },
  bat:     { name: '蝙蝠', hp: 70, speed: 82, breach: 1, r: 12, h: 26, air: true, child: true },
};
const BASE_UNITS = ['bandit', 'slime', 'crab', 'giant', 'dragon'];
const SHOP_UNITS = ['wolf', 'shield', 'fairy', 'bats', 'ghost', 'ram'];
const REWARD_UNITS = ['windup', 'imp', 'bomber', 'golem', 'treant', 'knight', 'mknight', 'moth', 'turtle', 'shadow', 'snowman', 'penguin', 'kitty', 'catking'];
const ALL_UNITS = [...BASE_UNITS, ...SHOP_UNITS, ...REWARD_UNITS], TEAM_MAX = 6;
// 每過一關，輪流加入一位新夥伴或學會一種新魔法（第一次過關就算，哪個難度都可以）
const REWARDS = [
  { at: '9-1', spell: 'haste' },  { at: '9-2', unit: 'windup' },  { at: '9-3', spell: 'thunder' }, { at: '9-4', unit: 'imp' },
  { at: '9-5', spell: 'portal' }, { at: '10-1', unit: 'bomber' }, { at: '10-2', spell: 'quake' },  { at: '10-3', unit: 'golem' },
  { at: '10-4', spell: 'mist' },  { at: '11-1', unit: 'treant' }, { at: '11-2', spell: 'rally' },  { at: '11-3', unit: 'knight' },
  { at: '12-1', unit: 'mknight' }, { at: '12-2', spell: 'starlock' }, { at: '12-3', unit: 'moth' }, { at: '12-4', spell: 'siphon' },
  { at: '13-1', unit: 'turtle' }, { at: '13-2', spell: 'clone' }, { at: '13-3', spell: 'meteor' }, { at: '13-4', unit: 'shadow' },
  { at: '14-1', unit: 'snowman' }, { at: '14-2', spell: 'thaw' },  { at: '14-3', unit: 'penguin' }, { at: '14-4', spell: 'decoy' },
  { at: '15-1', spell: 'moon' },   { at: '15-2', unit: 'kitty' },  { at: '15-3', spell: 'bubble' }, { at: '15-4', unit: 'catking' },
];
function clearedLevel(id) { return Object.values(save.best[id] || {}).some(v => v > 0); }
function rewardOf(kind, id) { return REWARDS.find(r => r[kind] === id); }
// 出戰隊伍（最多 6 隻，依序對應鍵盤 1～6）
function TEAM() { return save.team; }
function udesc(type) { const d = UNIT[type].desc; return typeof d === 'function' ? d() : d; }
// ---------- 夥伴升級：用星幣升到 Lv3，Lv3 會學會「星級特技」 ----------
const ULV_HP = [1, 1.1, 1.2];                       // 各等級的血量倍率
const STAR_SKILL = {
  bandit:  { name: '溜得快',   desc: '被打倒時，對手只拿到一半的金幣。' },
  slime:   { name: '大分裂',   desc: '倒下時分裂成 3 隻小史萊姆。' },
  crab:    { name: '鐵甲殼',   desc: () => `${tname('bomb')}和${tname('bolt')}打牠也少 25% 傷害。` },
  giant:   { name: '超級重拳', desc: '一拳讓塔停擺 3.5 秒，出拳也更快。' },
  dragon:  { name: '烈焰',     desc: '一次噴到 2 座塔，停擺 2.4 秒。' },
  wolf:    { name: '疾風',     desc: '完全不會被減速。' },
  shield:  { name: '大盾陣',   desc: '身邊的夥伴少受 40% 傷害，保護範圍更大。' },
  fairy:   { name: '森林之歌', desc: '每秒幫身邊的夥伴回 22 點血。' },
  bats:    { name: '疾飛',     desc: '蝙蝠飛得快 30%，更快飛過塔的射程。' },
  ghost:   { name: '隱身術',   desc: '透明的時間變成 2.6 秒。' },
  ram:     { name: '破城',     desc: '撞到核心一次 -22！' },
  windup:  { name: '永動發條', desc: '站起來的時候血是全滿的。' },
  imp:     { name: '大盜',     desc: '偷走 35 金幣、帶回 25 糖晶。' },
  bomber:  { name: '超級炸彈', desc: '爆炸範圍更大，讓塔停擺 3.5 秒。' },
  golem:   { name: '水晶核心', desc: '受到的傷害少 20%。' },
  treant:  { name: '森林之心', desc: '身邊的夥伴也每秒回復 2% 的血。' },
  mknight: { name: '鏡之結界', desc: '守護的範圍變大（90 → 130）。' },
  moth:    { name: '月光鱗粉', desc: '每秒多回 1 魔力，撞到核心 +20 魔力。' },
  knight:  { name: '流星衝鋒', desc: '每次衝鋒變成 3 秒。' },
  turtle:  { name: '星殼守護', desc: '身邊的夥伴被流星雨和彗星砲打到，也只受一半傷害。' },
  shadow:  { name: '真影',     desc: '影子的血變成 85%。' },
  snowman: { name: '冰雪之軀', desc: () => `身邊的夥伴也不怕暴風雪、不會被${tname('icicle')}凍住。` },
  penguin: { name: '冰上芭蕾', desc: '每 3 秒就滑行一次。' },
  kitty:   { name: '飛撲高手', desc: '每 2.5 秒就飛撲一次，而且撲得更遠。' },
  catking: { name: '月之爪',   desc: '一次拍 2 座塔，停擺 3.5 秒。' },
};
const KID_OF = { mini: 'slime', bat: 'bats' };
function sdesc(type) { const d = STAR_SKILL[type].desc; return typeof d === 'function' ? d() : d; }
// 夥伴等級（商店強化關掉時一律當 Lv1）；小史萊姆、蝙蝠跟著主人的等級
function ulv(type) { type = KID_OF[type] || type; return save.useShop === false ? 1 : Math.max(1, Math.min(3, save.ulv[type] | 0)); }
function starOn(type) { return ulv(type) >= 3; }
function ulvCost(type, lv = Math.max(1, save.ulv[type] | 0)) {
  if (lv >= 3) return 0;
  const c = UNIT[type].cost;
  return Math.round((lv === 1 ? 20 + c * 0.3 : 45 + c * 0.6) / 5) * 5;
}
function upgradeUnit(type) {
  const lv = Math.max(1, save.ulv[type] | 0), cost = ulvCost(type, lv);
  if (!save.units.includes(type) || lv >= 3 || save.coins < cost) return false;
  save.coins -= cost; save.ulv[type] = lv + 1; writeSave();
  return true;
}
// 平衡參數集中在這裡（模擬測試時可以直接改）
const BAL = {
  income: 26,      // 我方基本收入（每 6 秒）
  mpRegen: 3.2,    // 魔力回復（每秒）
  bounty: 0.35,    // 夥伴被打倒時，夢魘拿到的金幣比例
  spawnIv: 1,      // 出兵間隔倍率（各兵種的 gap × 這個數）
  aiBase: 15,      // 夢魘每 6 秒的收入：(aiBase + aiGrow × 第幾次) × 難度
  aiGrow: 0.6,
  aiGold: 100,     // 夢魘開場金幣
  pHp: 0.04, pGold: 15, pMana: 0.06, pOwlCd: 0.5, pOwlUp: 0.15,   // 商店強化每一級的效果
  ambush: 1.3, scoutThreat: 0.4,     // 霧裡沒被照到的塔：傷害倍率（偷襲）
};

// ============================================================
//  夢魘的發條防禦塔
// ============================================================
const TOWER = {
  gear:     { name: '齒輪砲塔', cost: 60,  range: 140, dmg: 8, rate: 0.6,
              desc: '便宜的單體砲塔，射得很快。', hits: '只打地面', shell: '硬殼只吃一半', color: '#8a7ad0' },
  pendulum: { name: '鐘擺刀',   cost: 80,  range: 100, dmg: 11, rate: 1.1, aoe: true, hit: 4,
              desc: '揮動鐘擺，一次掃到身邊好幾個地面的兵。', hits: '只打地面', shell: '硬殼只吃一半', color: '#c4cbe0' },
  bomb:     { name: '鬧鐘炸彈', cost: 110, range: 160, dmg: 18, rate: 1.8, splash: 62, pierce: true, hit: 5,
              desc: '丟出會爆炸的鬧鐘，打中一整群。', hits: '只打地面', shell: '打得穿硬殼', color: '#ff6a6a' },
  sand:     { name: '沙漏塔',   cost: 70,  range: 105, slow: 0.4, air: true,
              desc: '讓範圍內的兵變慢，天上的也逃不掉。', hits: '地面和空中（只減速）', shell: '沒有傷害', color: '#ffd88a' },
  bolt:     { name: '發條弩炮', cost: 120, range: 180, dmg: 11, rate: 1.3, air: true, pierce: true, bigMul: 4,
              desc: '對空中和巨型的兵造成四倍傷害。', hits: '地面和空中', shell: '打得穿硬殼', color: '#7ad7ff' },
  rewinder: { name: '倒帶鐘',   cost: 100, range: 115, rate: 3.2, push: 70, hit: 4, air: true,
              desc: '每隔幾秒，把附近的夥伴往回推一段路。', hits: '地面和空中（只推回去）', shell: '沒有傷害', color: '#b38bff' },
  winder:   { name: '上鍊塔',   cost: 90,  range: 135, aura: true,
              desc: '旁邊的塔射得更快，被凍住也會更快醒來。', hits: '不會攻擊', shell: '幫附近的塔加速', color: '#ffb03d' },
  horn:     { name: '霧笛',     cost: 90,  range: 130, aura: true,
              desc: '嗚——吹出濃霧，把旁邊的塔藏起來。藏在霧裡的塔會偷襲。', hits: '不會攻擊', shell: '把附近的塔藏進霧裡', color: '#9fb8e0' },
  // ---- 第十二章：諾克斯的黑洞塔 ----
  hole:     { name: '黑洞塔',   cost: 100, range: 140, rate: 7, air: true, hold: 1.5,
              desc: '每 7 秒張開黑洞，把範圍內的夥伴吸到路中間擠成一團，吸住的時候走不動。', hits: '地面和空中（只吸不打）', shell: '沒有傷害', color: '#7a5cff' },
  // ---- 第十三章：小影的彗星砲（先畫紅圈，再砸下彗星） ----
  comet:    { name: '彗星砲',   cost: 110, range: 230, dmg: 25, rate: 4, air: true, pierce: true, splash: 72, hit: 6, delay: 1.4,
              desc: '先在地上畫一個紅圈，1.4 秒後彗星砸下來；地上和天上的夥伴都躲不掉。', hits: '地面和空中', shell: '打得穿硬殼', color: '#ff9a5a' },
  // ---- 第十四章：雪姬的冰柱塔；第十五章：月貓王的毛線球塔 ----
  icicle:   { name: '冰柱塔',   cost: 90,  range: 140, dmg: 16, rate: 3, pierce: true, freeze: 1.3,
              desc: '每 3 秒從天上掉下冰柱，凍住跑最前面的一個地面夥伴 1.3 秒（巨大的夥伴只凍一半）。', hits: '只打地面', shell: '打得穿硬殼', color: '#9fe6ff' },
  yarn:     { name: '毛線球塔', cost: 95,  range: 160, dmg: 20, rate: 5, pierce: true, push: 90, hit: 5,
              desc: '每 5 秒把大毛線球往回滾：一路撞到的地面夥伴都被撞回去一段路。', hits: '只打地面（撞回去）', shell: '打得穿硬殼', color: '#ff8fb8' },
  // ---- 第十一章：夢魘專門用來對付新夥伴的塔 ----
  net:      { name: '捕夢網',   cost: 100, range: 165, dmg: 15, rate: 1.5, air: true, airOnly: true, pierce: true, splash: 70, hit: 4,
              desc: '只網天上飛的夥伴，一次網住好幾隻，還讓它們飛得很慢。', hits: '只打空中', shell: '打得穿硬殼', color: '#ff9fd8' },
  eye:      { name: '惡夢之眼', cost: 80,  range: 140, aura: true,
              desc: '盯著的地方，幽靈變不了透明，治療也只剩一半。', hits: '不會攻擊', shell: '看穿幽靈、治療減半', color: '#c98bff' },
  // ---- 反制塔：對手看到維維用新魔法，就會蓋這些塔來對付 ----
  rod:      { name: '避雷針',   cost: 80,  range: 130, aura: true, counter: true,
              desc: '把附近的落雷吸走，旁邊的塔也不怕大地震。先凍住它再打雷！', hits: '不會攻擊', shell: '擋落雷、大地震', color: '#fff36b' },
  mirror:   { name: '破魔鏡',   cost: 90,  range: 135, rate: 3.5, air: true, counter: true,
              desc: '每 3.5 秒閃一下，解除夥伴身上的加速術、星霧隱身、勇氣號角。', hits: '地面和空中（只解除魔法）', shell: '沒有傷害', color: '#bfe8ff' },
  anchor:   { name: '重力錨',   cost: 90,  range: 120, aura: true, counter: true,
              desc: '重力抓住範圍內的夥伴：星之門傳不進也傳不出，加速術沒效。', hits: '不會攻擊', shell: '擋星之門、加速術', color: '#a98bff' },
};
const COUNTER_T = ['rod', 'mirror', 'anchor'];
// 正在運作的反制塔（施工中、停擺中都不算），以及它罩不罩得到某個位置
function activeT(type) { return G.towers.filter(t => t.type === type && t.build <= 0 && t.jam <= 0); }
function coveredBy(type, p) { for (const t of activeT(type)) { const r = tstat(t).range; if (dist2(t, p) <= r * r) return t; } return null; }
// 第十章「夢之彼岸」：渡鴉的塔功能和發條塔一樣，只是換成夢境的造型
const SKIN = {
  dream: {
    gear:     { name: '泡泡砲',   desc: '便宜的單體砲塔，一直吐泡泡。', color: '#7fd4ff' },
    pendulum: { name: '海草鞭',   desc: '甩動長長的海草，一次掃到身邊好幾個地面的兵。', color: '#6edc9a' },
    bomb:     { name: '海膽炸彈', desc: '丟出刺刺的海膽，炸到一整群。', color: '#c98bff' },
    sand:     { name: '瞌睡燈籠', desc: '讓範圍內的兵昏昏欲睡、走得很慢，天上的也逃不掉。', color: '#ffd88a' },
    bolt:     { name: '魚叉砲',   desc: '對空中和巨型的兵造成四倍傷害。', color: '#7ad7ff' },
    rewinder: { name: '回流漩渦', desc: '每隔幾秒捲起漩渦，把附近的夥伴沖回去一段路。', color: '#5ab8e8' },
  },
};
function tdef(type) { const k = LV && LV.skin && SKIN[LV.skin] && SKIN[LV.skin][type]; return k ? Object.assign({}, TOWER[type], k) : TOWER[type]; }
function tname(type) { return tdef(type).name; }
// 章節：開始的時刻、截止的說法、對手
const CHAPTERS = {
  9:  { n: 9,  name: '發條鐘塔', sub: '一層一層往上打，救出師父！', hour: 9, end: '午夜', foe: 'clock', core: '鐘塔核心', music: 'clock' },
  10: { n: 10, name: '夢之彼岸', sub: '在天亮之前，把師父從夢裡叫醒！', hour: 3, end: '天亮', foe: 'raven', core: '霧燈', music: 'dream' },
  11: { n: 11, name: '夢魘之心', sub: '在永夜降臨之前，叫醒整個世界！', hour: 18, end: '永夜', foe: 'night', core: '惡夢水晶', music: 'night' },
  12: { n: 12, name: '虛空裂縫', sub: '在星光被吞噬之前，關上虛空的大門！', hour: 21, end: '星光熄滅', foe: 'nox', core: '虛空之門', music: 'night' },
  13: { n: 13, name: '流星之巔', sub: '在流星雨落完之前，找回維維的影子！', hour: 1, end: '流星落盡', foe: 'shade', core: '影之王座', music: 'night' },
  14: { n: 14, name: '霜雪之國', sub: '在大雪封山之前，融化雪姬冰冷的心！', hour: 4, end: '大雪封山', foe: 'yuki', core: '冰晶宮', music: 'dream' },
  15: { n: 15, name: '月蝕之夜', sub: '在月亮被吃掉之前，阻止月貓王！', hour: 22, end: '月亮消失', foe: 'cat', core: '月亮奶盤', music: 'night' },
};
let CH = CHAPTERS[9];
const TOWER_TYPES = Object.keys(TOWER);
const LV_DMG = [1, 1.5, 2.1], LV_RANGE = [1, 1.08, 1.16], LV_RATE = [1, 0.9, 0.8], LV_SLOW = [0.4, 0.5, 0.6];
const upCost = (type, lv) => Math.round(TOWER[type].cost * (lv === 1 ? 0.75 : 1.15) / 5) * 5;
function tstat(t) {
  const d = TOWER[t.type], i = t.lv - 1;
  return { range: d.range * LV_RANGE[i] * (t.daz || 1), dmg: (d.dmg || 0) * LV_DMG[i] * (G && G.endless ? G.endless.tdm : 1), rate: (d.rate || 1) * LV_RATE[i], slow: d.slow ? LV_SLOW[i] : 0, hit: d.hit ? d.hit + 2 * i : 0, push: d.push ? d.push * [1, 1.3, 1.6][i] : 0 };
}

// ============================================================
//  維維的指揮魔法
// ============================================================
const SPELLS = [
  { id: 'frost',  icon: 'frostnova', name: '冰霜新星', key: 'Q', cost: 40, cd: 9, r: 120, color: '#9fe6ff', desc: '凍住範圍內的塔 3.5 秒。' },
  { id: 'shield', icon: 'barrier',   name: '魔法護盾', key: 'W', cost: 35, cd: 8, r: 110, color: '#c9a8ff', desc: '替範圍內的夥伴罩上護盾，擋下傷害 7 秒。' },
  { id: 'heal',   icon: 'heal',      name: '治癒之光', key: 'E', cost: 30, cd: 7, r: 120, color: '#7be38a', desc: '範圍內的夥伴回復 60% 血量。' },
  // ---- 過關學會的進攻魔法 ----
  { id: 'haste',   icon: 'haste',   name: '加速術',   cost: 30, cd: 10, r: 130, color: '#ffb03d', desc: '範圍內的夥伴 6 秒內跑快 60%，而且不會被減速。' },
  { id: 'thunder', icon: 'thunder', name: '落雷',     cost: 45, cd: 14, r: 70,  color: '#fff36b', desc: '雷打在最近的一座塔上，停擺 6 秒；打到施工中的塔，要多蓋 3 秒。' },
  { id: 'portal',  icon: 'portal',  name: '星之門',   cost: 50, cd: 16, r: 100, color: '#a98bff', desc: '把範圍內的夥伴一口氣往前傳送一大段路。' },
  { id: 'quake',   icon: 'quake',   name: '大地震',   cost: 55, cd: 20, r: 200, color: '#d9a066', desc: '大範圍的塔搖搖晃晃 7 秒，攻擊速度變慢一半。' },
  { id: 'mist',    icon: 'mist',    name: '星霧隱身', cost: 45, cd: 15, r: 110, color: '#bfe8ff', desc: '範圍內的夥伴 3.5 秒內躲進星霧，塔完全打不到。' },
  { id: 'rally',   icon: 'rally',   name: '勇氣號角', cost: 40, cd: 18, r: 130, color: '#ff8fb8', desc: '範圍內的夥伴 10 秒內撞到核心的傷害變 2 倍。' },
  { id: 'starlock', icon: 'starlock', name: '星鎖術',  cost: 30, cd: 12, r: 120, color: '#7af0ff', desc: '鎖住範圍內不會攻擊的塔 10 秒：反制塔、黑洞塔、眼睛、霧笛、上鍊塔等。' },
  { id: 'siphon',  icon: 'siphon',  name: '虛空吸金', cost: 40, cd: 22, r: 120, color: '#a98bff', desc: '範圍內每座塔被吸走對手 15 金幣、變成你的 10 糖晶，還會停擺一下。' },
  { id: 'clone',   icon: 'clone',   name: '影分身',   cost: 45, cd: 20, r: 110, color: '#b89cff', desc: '範圍內最強壯的 3 位夥伴，各變出一個 5 成血的影子分身（破魔鏡會把分身照不見）。' },
  { id: 'meteor',  icon: 'meteorfall', name: '流星雨', cost: 55, cd: 22, r: 150, color: '#ffb070', desc: '1 秒後流星砸在範圍內最多 3 座塔上，停擺 5 秒；砸到施工中的塔，要多蓋 3 秒。' },
  { id: 'thaw',    icon: 'sun',     name: '暖陽術',   cost: 30, cd: 14, r: 130, color: '#ffcf5a', desc: '範圍內的夥伴暖呼呼 8 秒：不會被減速、凍住的馬上解凍、也不會再被凍住；雪牆也會被曬融。' },
  { id: 'decoy',   icon: 'crystal', name: '冰晶誘餌', cost: 40, cd: 18, r: 80,  color: '#bfefff', desc: '在路上立起一顆冰晶 8 秒，附近的塔都會先打它；冰晶碎掉時，凍住旁邊的塔 1.5 秒。' },
  { id: 'moon',    icon: 'moonbeam', name: '月光術',  cost: 35, cd: 15, r: 140, color: '#fff4b0', desc: '月光照亮一塊地方 12 秒：躲起來的塔全被照出來、不能偷襲；被照到的塔看得眼花，射程短 35%。' },
  { id: 'bubble',  icon: 'bubble',  name: '牛奶泡泡', cost: 45, cd: 18, r: 110, color: '#ffc8e4', desc: '範圍內的地面夥伴被泡泡包著飄上天 5 秒：飛過雪牆和輸送帶，只有打得到天上的塔打得到它們。' },
];
const BASE_SPELLS = ['frost', 'shield', 'heal'], SPELL_MAX = 4, SLOT_KEYS = ['Q', 'W', 'E', 'A'];
const TOWER_SPELLS = ['frost', 'thunder', 'quake', 'starlock', 'siphon', 'meteor', 'moon'];
const LOCK_T = ['rod', 'mirror', 'anchor', 'hole', 'eye', 'horn', 'winder', 'rewinder'];   // 星鎖術鎖得住的塔        // 瞄準塔的魔法（其他的是幫夥伴）
function spellOwned(id) { const r = rewardOf('spell', id); return BASE_SPELLS.includes(id) || !!r && clearedLevel(r.at); }
function LOADOUT() { return save.spells; }
// ---------- 魔法升級：用星幣升到 Lv3。Lv2 冷卻 -15%、範圍 +10%；Lv3 再學會星級效果 ----------
const SPELL_STAR = {
  frost:   { name: '絕對零度', desc: '凍住的時間變成 5 秒。' },
  shield:  { name: '星光堡壘', desc: '護盾變厚 60%，擋得住更多傷害。' },
  heal:    { name: '生命之泉', desc: '夥伴的血直接回滿。' },
  haste:   { name: '疾風術',   desc: '持續 9 秒，跑快 80%。' },
  thunder: { name: '雷霆雙擊', desc: '一次劈 2 座塔。' },
  portal:  { name: '遠方之門', desc: '傳送的距離變成 1.5 倍。' },
  quake:   { name: '地裂天崩', desc: '持續 9 秒，塔的攻擊速度只剩 30%。' },
  mist:    { name: '濃霧',     desc: '隱身的時間變成 5 秒。' },
  rally:   { name: '英雄號角', desc: '撞到核心的傷害變 3 倍。' },
  starlock: { name: '星之封印', desc: '鎖住 16 秒。' },
  siphon:  { name: '虛空黑洞', desc: '每座塔吸走 25 金幣、變成 18 糖晶。' },
  clone:   { name: '影子軍團', desc: '一次變出 5 個分身，分身有 7 成血。' },
  meteor:  { name: '流星暴雨', desc: '一次砸 5 座塔。' },
  thaw:    { name: '盛夏',     desc: '暖 12 秒，範圍內的雪牆一下子就融化。' },
  decoy:   { name: '冰晶堡壘', desc: '冰晶的血變 2 倍，碎掉時凍住旁邊的塔 3 秒。' },
  moon:    { name: '滿月',     desc: '照 18 秒，被照到的塔射程只剩一半。' },
  bubble:  { name: '銀河泡泡', desc: '泡泡飄 8 秒。' },
};
function slv(id) { return save.useShop === false ? 1 : Math.max(1, Math.min(3, (save.slv || {})[id] | 0)); }
function sStar(id) { return slv(id) >= 3; }
function spellCd(id) { return Math.round(SPELL[id].cd * (slv(id) >= 2 ? 0.85 : 1) * 10) / 10; }
function spellR(id) { return Math.round(SPELL[id].r * (slv(id) >= 2 ? 1.1 : 1)); }
function slvCost(id, lv = Math.max(1, save.slv[id] | 0)) {
  if (lv >= 3) return 0;
  const c = SPELL[id].cost;
  return Math.round((lv === 1 ? 20 + c * 0.6 : 45 + c * 1.2) / 5) * 5;
}
function upgradeSpell(id) {
  const lv = Math.max(1, save.slv[id] | 0), cost = slvCost(id, lv);
  if (!spellOwned(id) || lv >= 3 || save.coins < cost) return false;
  save.coins -= cost; save.slv[id] = lv + 1; writeSave();
  return true;
}
const SPELL = Object.fromEntries(SPELLS.map(s => [s.id, s]));
// 第十章：咕咕偵察。飛到點的地方照亮一圈，把霧裡的塔照出來（升級要花糖晶）
const OWL_LV = [null,
  { r: 125, dur: 9,  cd: 15, scare: 0,   moon: 0 },
  { r: 150, dur: 12, cd: 13, scare: 1.5, moon: 0 },
  { r: 175, dur: 15, cd: 11, scare: 2.5, moon: 0.25 },
];
const OWL_UP = [0, 100, 180];      // 從 Lv1 升 Lv2、Lv2 升 Lv3 的糖晶
const OWL_SPEED = 430, THIEF_MIN = 150;
const ULT = { id: 'ult', icon: 'starfall', name: '星辰隕落', key: 'R', color: '#ffe46b', desc: '每場只能用一次：全場的塔停擺 4 秒，所有夥伴回復 30% 血量。' };

const DIFF = {
  easy:   { name: '簡單', ai: 0.75, core: 60 },
  normal: { name: '普通', ai: 0.9,  core: 75 },
  hard:   { name: '困難', ai: 1.15, core: 90 },
};
const DIFF_KEYS = ['easy', 'normal', 'hard'];

// ============================================================
//  第九章「發條鐘塔」：五層樓的關卡
//  ways：路線（雙路線的關卡有兩條，起點和終點共用）；slots：建塔空地；core：核心位置
// ============================================================
const BASE_T = ['gear', 'pendulum', 'bomb', 'sand', 'bolt'];
const LEVELS = [
  { id: '9-1', ch: 9, name: '鐘塔前庭', theme: 'yard', towers: BASE_T, ai: 1, coreMul: 1,
    special: '夢魘會倒轉兩次時間，把夥伴往回拉。',
    ways: [[[40, 500], [210, 500], [285, 452], [300, 330], [345, 225], [465, 182], [580, 220], [622, 330], [640, 452],
            [725, 528], [855, 528], [930, 468], [958, 360], [1010, 290], [1100, 284], [1164, 346]]],
    core: [1200, 374],
    slots: [[190, 582], [222, 352], [384, 302], [540, 312], [702, 388], [556, 470], [790, 452], [874, 392], [888, 282], [1046, 372], [1066, 192]],
    start: [[3, 'gear'], [6, 'gear']] },
  { id: '9-2', ch: 9, name: '齒輪迴廊', theme: 'hall', towers: BASE_T, ai: 1.2, coreMul: 1.45,
    special: '路分成上下兩條，按「換路」讓夥伴走塔比較少的那條。',
    ways: [[[40, 500], [210, 500], [300, 468], [342, 362], [402, 252], [520, 186], [680, 166], [820, 196], [884, 252], [962, 322], [1040, 342], [1164, 352]],
           [[40, 500], [210, 500], [300, 468], [420, 538], [600, 560], [760, 540], [900, 470], [962, 400], [1040, 342], [1164, 352]]],
    core: [1200, 380],
    slots: [[196, 586], [404, 420], [282, 266], [520, 284], [684, 262], [600, 452], [764, 438], [850, 340], [1002, 480], [972, 214], [1086, 258], [1092, 446]],
    sign: [248, 436],
    start: [[1, 'gear'], [7, 'gear']] },
  { id: '9-3', ch: 9, name: '沙漏大廳', theme: 'sand', towers: [...BASE_T, 'rewinder'], ai: 1, coreMul: 1,
    special: '新塔「倒帶鐘」：每隔幾秒把附近的夥伴往回推。',
    ways: [[[40, 500], [210, 500], [320, 540], [500, 560], [680, 540], [800, 470], [826, 352], [756, 262], [620, 246], [520, 196], [570, 146],
            [730, 138], [900, 160], [1020, 230], [1100, 300], [1164, 350]]],
    core: [1200, 380],
    slots: [[320, 465], [450, 485], [560, 485], [670, 465], [740, 375], [900, 405], [640, 325], [520, 285], [830, 225], [930, 265], [1020, 325], [1070, 175]],
    start: [[2, 'gear'], [5, 'gear']] },
  { id: '9-4', ch: 9, name: '發條工坊', theme: 'works', towers: [...BASE_T, 'rewinder', 'winder'], ai: 0.9, coreMul: 1,
    special: '輸送帶會一下加速、一下倒轉；新塔「上鍊塔」讓旁邊的塔射得更快。',
    ways: [[[40, 500], [210, 500], [330, 496], [420, 436], [440, 326], [404, 230], [470, 170], [640, 166], [820, 172], [906, 232], [904, 334],
            [820, 400], [700, 424], [640, 500], [760, 560], [1000, 560], [1100, 500], [1166, 436]]],
    belts: [[0.30, 0.47], [0.79, 0.93]],
    core: [1204, 462],
    slots: [[300, 580], [330, 380], [540, 260], [720, 262], [800, 310], [990, 290], [560, 420], [580, 540], [880, 480], [1020, 460], [1060, 380], [300, 240]],
    start: [[2, 'gear'], [8, 'gear']] },
  { id: '9-5', ch: 9, name: '鐘面頂樓', theme: 'top', boss: 'clock', towers: [...BASE_T, 'rewinder', 'winder'], ai: 1, coreMul: 1,
    special: '鐘錶匠親自上陣：會上緊發條讓塔變快，血少時張開齒輪護盾。',
    spiral: { cx: 668, cy: 350, rx: 340, ry: 220, a0: 180, turns: 1.1, k: 0.34 },
    core: [668, 368],
    slots: [[480, 285], [810, 345], [420, 375], [270, 305], [500, 475], [610, 535], [790, 535], [360, 175], [910, 475], [910, 175], [970, 265], [340, 475]],
    start: [[0, 'gear'], [1, 'gear']] },
  // ---------- 第十章「夢之彼岸」：渡鴉的霧（fog：霧的範圍，霧裡的塔看不見、會偷襲） ----------
  { id: '10-1', ch: 10, name: '迷霧海岸', theme: 'shore', skin: 'dream', owl: true, towers: BASE_T, ai: 0.9, coreMul: 0.75,
    special: '霧裡藏著看不見的塔！按「咕咕偵察」，讓咕咕飛過去照亮。',
    ways: [[[40, 500], [210, 500], [310, 520], [420, 470], [470, 370], [430, 260], [520, 190], [660, 200], [740, 280], [720, 400], [780, 500],
            [910, 530], [1010, 470], [1030, 360], [1100, 300], [1164, 340]]],
    core: [1200, 372], fog: [[520, 290, 160, 120], [920, 450, 160, 110]],
    slots: [[560, 265], [350, 405], [900, 445], [660, 305], [800, 405], [1100, 445], [190, 575], [410, 565], [680, 495], [760, 175], [360, 295], [960, 335]],
    start: [[1, 'gear'], [2, 'gear']] },
  { id: '10-2', ch: 10, name: '月光棧橋', theme: 'pier', skin: 'dream', owl: true, towers: [...BASE_T, 'rewinder'], ai: 1.2, coreMul: 1.35,
    special: '棧橋分成兩條，上面那條泡在濃霧裡。先偵察，再決定走哪條。',
    ways: [[[40, 500], [210, 500], [290, 470], [330, 380], [400, 280], [520, 210], [680, 190], [830, 220], [930, 290], [1000, 350], [1080, 370], [1164, 370]],
           [[40, 500], [210, 500], [290, 470], [380, 530], [540, 565], [720, 565], [860, 520], [950, 440], [1000, 390], [1080, 370], [1164, 370]]],
    core: [1200, 396], fog: [[640, 230, 210, 105], [960, 470, 90, 70]], sign: [262, 432],
    slots: [[270, 565], [390, 435], [1050, 455], [1050, 285], [910, 375], [760, 275], [510, 295], [820, 455], [620, 265], [690, 495], [490, 485], [970, 525]],
    start: [[8, 'gear'], [9, 'gear']] },
  { id: '10-3', ch: 10, name: '沉睡森林', theme: 'forest', skin: 'dream', owl: true, thief: true, towers: [...BASE_T, 'rewinder', 'horn'], ai: 0.95, coreMul: 0.9,
    special: '烏鴉會偷走存太多的糖晶；新塔「霧笛」會把旁邊的塔藏進霧裡。',
    ways: [[[40, 500], [210, 500], [330, 540], [470, 530], [540, 440], [480, 340], [510, 230], [620, 170], [740, 200], [790, 300], [740, 400], [800, 500],
            [930, 540], [1040, 490], [1090, 410], [1164, 392]]],
    core: [1204, 420], fog: [[500, 320, 120, 150], [1000, 410, 120, 110], [700, 560, 120, 60]],
    slots: [[410, 455], [660, 265], [870, 435], [560, 305], [980, 435], [620, 405], [1120, 505], [280, 445], [730, 535], [830, 195], [410, 275], [860, 325]],
    start: [[3, 'gear'], [2, 'gear']] },
  { id: '10-4', ch: 10, name: '渡鴉渡口', theme: 'ferry', skin: 'dream', owl: true, boss: 'raven', towers: [...BASE_T, 'rewinder', 'horn'], ai: 0.9, coreMul: 0.75,
    special: '渡鴉親自上陣：會颳起黑羽風暴把塔全部藏起來，血少時升起夜帆護盾。',
    ways: [[[40, 500], [210, 500], [300, 470], [350, 380], [390, 270], [490, 175], [690, 140], [880, 170], [990, 250], [1030, 360], [980, 470],
            [860, 540], [740, 555], [700, 500], [698, 440]]],
    core: [694, 404], fog: [[370, 330, 90, 150], [1010, 360, 90, 150]],
    slots: [[830, 465], [940, 355], [250, 385], [490, 265], [890, 255], [440, 365], [300, 285], [370, 175], [990, 555], [1020, 175], [1090, 425], [640, 555]],
    start: [[0, 'gear'], [3, 'gear']] },
  // ---------- 第十一章「夢魘之心」：夢魘親自對付新夥伴（捕夢網、惡夢之眼、瞌睡泡泡） ----------
  { id: '11-1', ch: 11, name: '糖果惡夢', theme: 'candy', skin: 'night', towers: [...BASE_T, 'net'], ai: 1, coreMul: 1,
    special: '新塔「捕夢網」：只網天上飛的夥伴，一次網住好幾隻。',
    ways: [[[40, 500], [210, 500], [300, 540], [430, 545], [510, 470], [505, 360], [430, 280], [450, 185], [570, 145], [690, 175], [730, 275], [705, 385],
            [765, 485], [885, 525], [985, 470], [1010, 365], [1080, 300], [1164, 330]]],
    core: [1200, 362],
    slots: [[530, 225], [440, 445], [630, 225], [870, 455], [1060, 415], [790, 405], [360, 485], [590, 395], [670, 305], [940, 405], [190, 555], [420, 355]],
    start: [[1, 'gear'], [5, 'gear']] },
  { id: '11-2', ch: 11, name: '鏡子迷宮', theme: 'mirror', skin: 'night', towers: [...BASE_T, 'net', 'eye'], ai: 1.4, coreMul: 1.5,
    special: '迷宮分成上下兩條路；新塔「惡夢之眼」看得穿幽靈，也讓治療變弱。',
    ways: [[[40, 500], [210, 500], [290, 470], [340, 370], [430, 260], [580, 200], [760, 190], [900, 230], [980, 300], [1060, 330], [1164, 350]],
           [[40, 500], [210, 500], [290, 470], [400, 540], [580, 570], [760, 560], [900, 500], [990, 400], [1060, 350], [1164, 350]]],
    core: [1200, 378], sign: [262, 432],
    slots: [[240, 555], [370, 435], [1050, 265], [1050, 415], [950, 345], [330, 565], [270, 365], [440, 485], [460, 315], [810, 255], [550, 265], [640, 245]],
    start: [[6, 'gear'], [7, 'gear']] },
  { id: '11-3', ch: 11, name: '瞌睡雲梯', theme: 'cloud', skin: 'night', sleep: 20, towers: [...BASE_T, 'net', 'eye', 'rewinder'], ai: 0.9, coreMul: 0.85,
    special: '夢魘會吹出「瞌睡泡泡」，破掉時裡面的夥伴會睡著一下。護盾擋得住，治癒之光叫得醒。',
    ways: [[[40, 500], [210, 500], [320, 530], [460, 500], [520, 410], [440, 320], [330, 250], [370, 165], [520, 150], [640, 200], [680, 300], [650, 410],
            [720, 520], [860, 550], [960, 480], [930, 380], [880, 290], [930, 190], [1060, 170], [1150, 240], [1166, 330]]],
    core: [1204, 360],
    slots: [[460, 255], [400, 445], [550, 275], [570, 385], [830, 445], [990, 245], [560, 475], [730, 425], [1080, 245], [310, 465], [390, 355], [750, 275]],
    start: [[0, 'gear'], [3, 'gear']] },
  { id: '11-4', ch: 11, name: '夢魘之心', theme: 'heart', skin: 'night', boss: 'night', sleep: 20, towers: [...BASE_T, 'net', 'eye', 'rewinder', 'winder'], ai: 0.85, coreMul: 0.72,
    special: '夢魘親自上陣：會封印維維的魔法、吹出瞌睡泡泡，血少時張開惡夢護盾。',
    ways: [[[40, 500], [210, 500], [320, 530], [470, 565], [650, 575], [830, 555], [980, 495], [1070, 390], [1040, 260], [920, 175], [730, 148], [540, 170],
            [420, 240], [390, 340], [450, 420], [560, 450], [640, 452]]],
    core: [690, 420],
    slots: [[500, 505], [400, 465], [590, 515], [460, 325], [310, 455], [1010, 315], [990, 405], [500, 245], [530, 375], [920, 235], [220, 555], [830, 495]],
    start: [[0, 'gear'], [5, 'gear']] },
  // ---------- 第十二章「虛空裂縫」：諾克斯一開始就蓋好反制塔（避雷針、破魔鏡、重力錨） ----------
  { id: '12-1', ch: 12, name: '星屑廢墟', theme: 'rift', skin: 'void', towers: [...BASE_T, 'net', 'eye', ...COUNTER_T], ai: 1, coreMul: 1,
    special: '諾克斯一開始就蓋好了避雷針！落雷會被引走，先用冰霜新星凍住它。',
    ways: [[[40, 500], [210, 500], [300, 450], [330, 340], [290, 240], [380, 165], [520, 180], [580, 280], [560, 400], [630, 500], [760, 540], [860, 470],
            [870, 360], [820, 260], [880, 180], [1010, 170], [1080, 250], [1100, 350], [1164, 380]]],
    core: [1204, 410],
    slots: [[950, 295], [420, 235], [780, 455], [250, 385], [510, 245], [660, 435], [1000, 225], [380, 315], [620, 355], [800, 365], [250, 295], [500, 335]],
    start: [[1, 'gear'], [2, 'gear'], [8, 'rod']] },
  { id: '12-2', ch: 12, name: '倒影深淵', theme: 'abyss', skin: 'void', towers: [...BASE_T, 'net', 'eye', 'rewinder', ...COUNTER_T], ai: 1.3, coreMul: 1.4,
    special: '路分成上下兩條；岔路口的破魔鏡會照掉加速術和星霧，走遠一點再施法！',
    ways: [[[40, 500], [210, 500], [300, 450], [380, 330], [500, 230], [650, 180], [800, 200], [900, 270], [1000, 340], [1080, 360], [1164, 360]],
           [[40, 500], [210, 500], [300, 520], [420, 570], [580, 560], [680, 480], [790, 520], [900, 500], [1000, 400], [1080, 365], [1164, 360]]],
    core: [1200, 388], sign: [262, 432],
    slots: [[240, 425], [360, 465], [1050, 435], [950, 375], [1030, 295], [880, 425], [1120, 295], [660, 565], [540, 515], [800, 465], [600, 285], [730, 275]],
    start: [[3, 'gear'], [4, 'gear'], [0, 'mirror']] },
  { id: '12-3', ch: 12, name: '吸魔漩渦', theme: 'vortex', skin: 'void', drain: 25, towers: [...BASE_T, 'net', 'eye', 'winder', 'hole', ...COUNTER_T], ai: 0.92, coreMul: 0.82,
    special: '新塔「黑洞塔」會把夥伴吸成一團；諾克斯還會定時「虛空吸魔」，聽到警告就把魔力用掉！',
    ways: [[[40, 500], [210, 500], [330, 540], [470, 550], [580, 500], [620, 400], [560, 300], [450, 250], [420, 170], [540, 140], [700, 150], [800, 220],
            [790, 330], [860, 430], [980, 480], [1060, 420], [1060, 320], [1110, 250], [1166, 300]]],
    core: [1204, 330],
    slots: [[550, 195], [680, 275], [930, 395], [530, 445], [640, 195], [520, 355], [720, 355], [850, 325], [1000, 345], [420, 495], [200, 555], [310, 475]],
    start: [[0, 'gear'], [3, 'gear'], [6, 'anchor']] },
  { id: '12-4', ch: 12, name: '虛空之門', theme: 'gate', skin: 'void', boss: 'nox', drain: 40, towers: [...BASE_T, 'net', 'eye', 'rewinder', 'winder', 'hole', ...COUNTER_T], ai: 0.78, coreMul: 0.58,
    special: '諾克斯親自上陣：「虛空之手」會把跑最前面的夥伴抓回起點，血少時張開虛空護盾。',
    ways: [[[40, 500], [210, 500], [330, 560], [500, 580], [700, 580], [880, 560], [1020, 500], [1090, 380], [1060, 250], [940, 165], [740, 140], [540, 160],
            [410, 230], [370, 330], [420, 420], [530, 455], [630, 442]]],
    core: [680, 410],
    slots: [[400, 495], [490, 505], [580, 515], [440, 325], [300, 475], [1020, 315], [480, 245], [490, 395], [980, 455], [940, 225], [200, 555], [570, 215]],
    start: [[0, 'gear'], [5, 'gear'], [7, 'anchor']] },
  // ---------- 第十三章「流星之巔」：流星雨砸到夥伴也砸到塔；小影會模仿維維最後用的魔法 ----------
  { id: '13-1', ch: 13, name: '流星山道', theme: 'slope', skin: 'star', meteor: 24, towers: [...BASE_T, 'net', 'eye', 'rod'], ai: 1, coreMul: 1,
    special: '流星雨會砸在紅色圈圈裡：夥伴會受傷，塔也會停擺！趁塔被砸的時候衝過去。',
    ways: [[[40, 500], [210, 500], [330, 540], [460, 520], [520, 430], [460, 330], [400, 240], [470, 160], [600, 150], [700, 220], [720, 330], [780, 440],
            [900, 480], [1000, 420], [1010, 310], [960, 220], [1030, 150], [1130, 170], [1166, 260]]],
    core: [1204, 290],
    slots: [[1060, 285], [510, 225], [400, 465], [900, 405], [600, 205], [950, 335], [420, 375], [650, 275], [810, 385], [300, 475], [200, 555], [770, 285]],
    start: [[1, 'gear'], [6, 'gear']] },
  { id: '13-2', ch: 13, name: '影子森林', theme: 'shadow', skin: 'star', mimic: 26, towers: [...BASE_T, 'net', 'eye', 'rewinder', 'mirror'], ai: 1.35, coreMul: 1.4,
    special: '小影會模仿你「最後一次」用的魔法，變成影子魔法還給你。她施法前換一個魔法，她就會改學新的！',
    ways: [[[40, 500], [210, 500], [300, 450], [360, 340], [460, 250], [600, 200], [740, 230], [840, 300], [960, 330], [1080, 350], [1164, 370]],
           [[40, 500], [210, 500], [300, 530], [430, 580], [580, 575], [700, 510], [820, 560], [950, 530], [1040, 440], [1100, 385], [1164, 370]]],
    core: [1204, 398], sign: [262, 432],
    slots: [[980, 405], [340, 485], [1080, 475], [1050, 285], [430, 505], [670, 585], [860, 505], [530, 525], [610, 255], [710, 275], [190, 555], [280, 585]],
    start: [[3, 'gear'], [8, 'gear']] },
  { id: '13-3', ch: 13, name: '彗星工坊', theme: 'forge', skin: 'star', meteor: 22, towers: [...BASE_T, 'net', 'eye', 'winder', 'comet', 'rod', 'anchor'], ai: 0.9, coreMul: 0.85,
    special: '新塔「彗星砲」打得很遠，會先在地上畫紅圈再砸下彗星；看到圈圈就用加速術衝出去！',
    ways: [[[40, 500], [210, 500], [300, 560], [440, 580], [560, 540], [600, 440], [540, 350], [420, 300], [400, 200], [500, 140], [660, 150], [760, 220],
            [780, 330], [860, 420], [960, 470], [1060, 430], [1100, 360], [1166, 350]]],
    core: [1204, 380],
    slots: [[520, 205], [470, 465], [960, 395], [650, 215], [380, 515], [830, 285], [700, 285], [880, 355], [290, 485], [450, 375], [650, 365], [190, 555]],
    start: [[0, 'gear'], [1, 'gear'], [3, 'comet']] },
  { id: '13-4', ch: 13, name: '影之王座', theme: 'throne', skin: 'star', boss: 'shade', mimic: 22, meteor: 30, towers: [...BASE_T, 'net', 'eye', 'rewinder', 'winder', 'comet', 'mirror', 'rod'], ai: 0.8, coreMul: 0.62,
    special: '小影親自上陣：一直放影子魔法、叫來流星雨，血少時張開影子護盾。',
    ways: [[[40, 500], [210, 500], [320, 570], [480, 600], [680, 600], [870, 580], [1020, 520], [1100, 400], [1080, 270], [960, 180], [760, 150], [560, 170],
            [430, 240], [380, 340], [430, 430], [540, 470], [630, 452]]],
    core: [680, 420],
    slots: [[460, 505], [540, 545], [360, 505], [630, 535], [470, 365], [1030, 335], [470, 275], [990, 455], [720, 535], [970, 245], [190, 555], [280, 455]],
    start: [[0, 'gear'], [4, 'gear'], [5, 'comet']] },
  // ---------- 第十四章「霜雪之國」：雪姬會在路上蓋雪牆、吹起暴風雪 ----------
  { id: '14-1', ch: 14, name: '雪松小徑', theme: 'snow', skin: 'ice', walls: 18, towers: [...BASE_T, 'net', 'eye', 'rod'], ai: 1, coreMul: 1,
    special: '雪姬會在路上蓋雪牆！地上的夥伴要敲破它，會飛的可以直接飛過去。',
    ways: [[[40, 500], [210, 500], [320, 450], [380, 350], [330, 240], [420, 160], [560, 170], [620, 260], [600, 370], [680, 460], [820, 480], [900, 400],
            [880, 290], [960, 200], [1090, 200], [1150, 270], [1166, 320]]],
    core: [1204, 350],
    slots: [[450, 225], [780, 415], [990, 265], [280, 385], [540, 225], [680, 375], [830, 345], [950, 345], [1080, 265], [290, 295], [430, 315], [540, 315]],
    start: [[0, 'gear'], [4, 'gear']] },
  { id: '14-2', ch: 14, name: '冰湖', theme: 'lake', skin: 'ice', blizzard: 24, towers: [...BASE_T, 'net', 'eye', 'rewinder', 'mirror'], ai: 1.4, coreMul: 1.45,
    special: '暴風雪一吹，夥伴就走得很慢！用加速術就不怕風雪，也可以換條路走。',
    ways: [[[40, 500], [210, 500], [300, 440], [340, 330], [440, 250], [580, 220], [720, 240], [820, 180], [960, 170], [1080, 230], [1140, 300], [1166, 340]],
           [[40, 500], [210, 500], [300, 540], [440, 580], [600, 560], [700, 480], [820, 520], [960, 540], [1080, 470], [1140, 390], [1166, 340]]],
    core: [1204, 370], sign: [262, 432],
    slots: [[200, 555], [330, 495], [240, 395], [1060, 305], [1050, 395], [380, 425], [690, 565], [410, 335], [420, 505], [510, 525], [660, 175], [780, 565]],
    start: [[1, 'gear'], [3, 'gear']] },
  { id: '14-3', ch: 14, name: '冰柱洞窟', theme: 'cave', skin: 'ice', walls: 20, towers: [...BASE_T, 'net', 'eye', 'icicle', 'winder', 'anchor'], ai: 0.95, coreMul: 0.9,
    special: '新塔「冰柱塔」會凍住跑最前面的地面夥伴；雪牆也還在。巨人和攻城槌敲牆最快！',
    ways: [[[40, 500], [210, 500], [330, 560], [480, 560], [540, 470], [460, 380], [360, 300], [400, 200], [540, 160], [680, 200], [700, 310], [800, 400],
            [940, 420], [1000, 320], [960, 220], [1060, 160], [1150, 200], [1166, 280]]],
    core: [1204, 310],
    slots: [[1050, 295], [410, 495], [460, 245], [870, 345], [560, 225], [630, 275], [750, 275], [200, 555], [920, 275], [300, 485], [390, 395], [490, 335]],
    start: [[0, 'gear'], [1, 'gear'], [2, 'icicle']] },
  { id: '14-4', ch: 14, name: '冰晶宮', theme: 'palace', skin: 'ice', boss: 'yuki', walls: 22, blizzard: 30, towers: [...BASE_T, 'net', 'eye', 'icicle', 'rewinder', 'winder', 'mirror', 'rod'], ai: 0.8, coreMul: 0.62,
    special: '雪姬親自上陣：雪牆、暴風雪一起來，血少時張開冰晶護盾。',
    ways: [[[40, 500], [210, 500], [300, 580], [460, 600], [660, 600], [860, 590], [1020, 540], [1110, 430], [1100, 300], [1000, 200], [820, 150], [620, 150],
            [460, 190], [370, 290], [390, 390], [480, 450], [600, 462], [640, 452]]],
    core: [680, 430],
    slots: [[520, 515], [370, 475], [420, 545], [610, 545], [440, 325], [1040, 345], [490, 395], [720, 545], [1010, 465], [190, 555], [280, 455], [480, 245]],
    start: [[0, 'gear'], [3, 'gear'], [4, 'icicle']] },
  // ---------- 第十五章「月蝕之夜」：月蝕時塔會躲進黑暗偷襲（咕咕可以照亮），月貓王的毛線球塔 ----------
  { id: '15-1', ch: 15, name: '月光屋頂', theme: 'roof', skin: 'moon', eclipse: 26, owl: true, towers: [...BASE_T, 'net', 'eye', 'rod'], ai: 1, coreMul: 1,
    special: '月蝕的時候，天會整個暗下來：塔看不見，還會偷襲！按 G 讓咕咕飛過去照亮。',
    ways: [[[40, 500], [210, 500], [300, 420], [300, 300], [400, 220], [520, 260], [560, 380], [660, 460], [780, 420], [800, 300], [880, 200], [1000, 180],
            [1060, 280], [1020, 400], [1100, 470], [1166, 430]]],
    core: [1204, 450],
    slots: [[930, 295], [410, 295], [670, 385], [1100, 335], [230, 395], [740, 335], [360, 365], [490, 335], [850, 335], [600, 325], [240, 305], [240, 545]],
    start: [[0, 'gear'], [1, 'gear']] },
  { id: '15-2', ch: 15, name: '毛線迷宮', theme: 'yarnland', skin: 'moon', towers: [...BASE_T, 'net', 'eye', 'yarn', 'mirror'], ai: 1.4, coreMul: 1.45,
    special: '新塔「毛線球塔」會滾回大毛線球，把一整排夥伴撞回去！派飛的或換條路。',
    ways: [[[40, 500], [210, 500], [290, 420], [330, 300], [440, 220], [580, 190], [700, 250], [760, 170], [900, 150], [1020, 210], [1100, 300], [1166, 340]],
           [[40, 500], [210, 500], [310, 560], [450, 590], [580, 540], [640, 440], [760, 470], [860, 560], [990, 540], [1080, 440], [1166, 340]]],
    core: [1204, 365], sign: [262, 432],
    slots: [[210, 555], [320, 485], [230, 405], [1030, 325], [670, 535], [660, 165], [910, 495], [800, 215], [1130, 255], [390, 315], [490, 505], [1030, 415]],
    start: [[1, 'gear'], [3, 'gear'], [4, 'yarn']] },
  { id: '15-3', ch: 15, name: '銀河牛奶河', theme: 'milky', skin: 'moon', eclipse: 30, owl: true, belts: [[0.2, 0.36], [0.6, 0.76]], towers: [...BASE_T, 'net', 'eye', 'yarn', 'comet', 'winder', 'anchor'], ai: 0.95, coreMul: 0.9,
    special: '牛奶河的水流一下往前、一下倒流；還有月蝕。順流的時候一口氣衝過去！',
    ways: [[[40, 500], [210, 500], [340, 550], [500, 570], [640, 530], [720, 430], [690, 320], [580, 260], [540, 170], [660, 140], [800, 170], [880, 260],
            [900, 380], [980, 470], [1100, 450], [1150, 360], [1166, 300]]],
    core: [1204, 320],
    slots: [[670, 215], [740, 265], [780, 345], [1010, 405], [650, 395], [610, 475], [790, 435], [950, 335], [230, 565], [380, 495], [470, 505], [1080, 355]],
    start: [[0, 'gear'], [1, 'gear'], [4, 'yarn']] },
  { id: '15-4', ch: 15, name: '月亮奶盤', theme: 'moonplate', skin: 'moon', boss: 'cat', eclipse: 28, owl: true, towers: [...BASE_T, 'net', 'eye', 'yarn', 'icicle', 'comet', 'rewinder', 'mirror', 'rod'], ai: 0.7, coreMul: 0.55,
    special: '月貓王親自上陣：月蝕、貓掌把夥伴撥回去，血少時張開月光護盾。',
    ways: [[[40, 500], [210, 500], [290, 400], [300, 280], [400, 180], [560, 140], [760, 140], [920, 180], [1060, 260], [1110, 380], [1060, 500], [920, 580],
            [720, 600], [520, 580], [420, 500], [460, 430], [560, 420], [630, 440]]],
    core: [680, 420],
    slots: [[540, 525], [350, 405], [320, 495], [630, 535], [1040, 375], [220, 385], [360, 295], [1010, 285], [1010, 475], [430, 245], [800, 545], [810, 205]],
    start: [[0, 'gear'], [1, 'gear'], [3, 'yarn']] },
];
// 螺旋路線：從營地走進鐘面，繞一圈半到中央的鐘錶匠
for (const L of LEVELS) if (L.spiral) {
  const S = L.spiral, pts = [[40, 500], [210, 500]];
  const n = Math.round(S.turns * 18);
  for (let i = 0; i <= n; i++) {
    const f = i / n, a = (S.a0 + f * S.turns * 360) * Math.PI / 180, k = 1 - (1 - S.k) * f;
    pts.push([Math.round(S.cx + Math.cos(a) * S.rx * k), Math.round(S.cy + Math.sin(a) * S.ry * k)]);
  }
  pts.push([L.core[0] + 20, L.core[1] - 6]);
  L.ways = [pts];
}

// ============================================================
//  路線取樣、目前這關的地圖資料
// ============================================================
const VIVI = { x: 104, y: 446 }, VIVI_S = 0.62;
const OWL = { x: 44, y: 452 };
const PORTAL = { x: 44, y: 500 };
function buildRoute(P) {
  const pts = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    const n = Math.max(6, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 8));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      pts.push({ x: f(p0[0], p1[0], p2[0], p3[0]), y: f(p0[1], p1[1], p2[1], p3[1]) });
    }
  }
  pts.push({ x: P[P.length - 1][0], y: P[P.length - 1][1] });
  pts[0].d = 0;
  for (let i = 1; i < pts.length; i++) pts[i].d = pts[i - 1].d + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return { pts, len: pts[pts.length - 1].d };
}
let LV = null, LV_IDX = -1, ROUTES = [], SLOTS = [], COVER = [], BELTS = [], FOG = [], CORE = { x: 0, y: 0 };
function pathAt(d, r = 0) {
  const R = ROUTES[r] || ROUTES[0], P = R.pts;
  d = Math.max(0, Math.min(R.len, d));
  let lo = 0, hi = P.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (P[m].d <= d) lo = m; else hi = m; }
  const a = P[lo], b = P[hi], seg = (b.d - a.d) || 1, t = (d - a.d) / seg;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, dx: (b.x - a.x) / seg, dy: (b.y - a.y) / seg };
}
function routeLen(r = 0) { return (ROUTES[r] || ROUTES[0]).len; }
function loadLevel(i) {
  LV_IDX = i; LV = LEVELS[i]; CH = CHAPTERS[LV.ch];
  ROUTES = LV.ways.map(buildRoute);
  FOG = (LV.fog || []).map(([x, y, rx, ry]) => ({ x, y, rx, ry }));
  CORE = { x: LV.core[0], y: LV.core[1] };
  SLOTS = LV.slots.map(([x, y]) => ({ x, y }));
  BELTS = (LV.belts || []).map(([a, b]) => ({ d0: a * ROUTES[0].len, d1: b * ROUTES[0].len }));
  // 雙路線：標出每條路「只屬於自己」的那一段（畫選到的路線用）
  ROUTES.forEach((R, ri) => {
    for (const p of R.pts) p.uniq = ROUTES.length > 1 && ROUTES.every((Q, qi) => qi === ri || Q.pts.every(q => (q.x - p.x) ** 2 + (q.y - p.y) ** 2 > 26 * 26));
  });
  // 每個空地、每種塔在每條路線上能涵蓋多長（AI 選地點用）
  COVER = SLOTS.map(s => {
    const res = {};
    for (const type of TOWER_TYPES) {
      const r = TOWER[type].range, by = [];
      let len = 0, prog = 0;
      ROUTES.forEach((R, ri) => {
        let l = 0;
        for (let d = 0; d < R.len; d += 8) {
          const p = pathAt(d, ri);
          if (Math.hypot(p.x - s.x, p.y - s.y) <= r) { l += 8; prog += d / R.len * 8; }
        }
        by.push(l); len += l;
      });
      res[type] = { len: len / ROUTES.length, prog: len ? prog / len : 0, by };
    }
    return res;
  });
  bgCache = null;
}
const dist2 = (a, b) => (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y);
// 夢霧：地圖上固定的霧、霧笛吹出來的霧、咕咕照亮的地方
function fogAt(p) { for (const f of FOG) { const dx = (p.x - f.x) / f.rx, dy = (p.y - f.y) / f.ry; if (dx * dx + dy * dy <= 1) return true; } return false; }
function hornAt(p) {
  for (const h of G.towers) if (h.type === 'horn' && h.build <= 0 && h.jam <= 0) { const r = tstat(h).range; if (dist2(h, p) <= r * r) return true; }
  return false;
}
function litAt(p, pad = 0) { const L = G && G.owl && G.owl.light; return !!L && dist2(L, p) <= (L.r + pad) * (L.r + pad); }
const FLY = 46;                   // 空中單位的飛行高度
function isAir(u) { return UNIT[u.type].air || u.floatT > 0; }   // 會飛的夥伴，或被牛奶泡泡包起來飄在天上
function moonAt(p) { return !!(G && G.moonlit) && G.moonlit.some(m => dist2(m, p) <= m.r * m.r); }

// ============================================================
//  存檔（成績、星幣、商店、服裝與聲音設定）
// ============================================================
// ---------- 星幣商店：過關拿到新星星就得到星幣，可以買永久強化和維維的服裝 ----------
const SHOP = [
  { id: 'hp',   name: '夥伴體力', max: 3, cost: [60, 120, 200], desc: n => `所有夥伴的血量 +${Math.round(n * BAL.pHp * 100)}%` },
  { id: 'gold', name: '起始糖晶', max: 3, cost: [50, 100, 160], desc: n => `每場開場多 ${n * BAL.pGold} 糖晶` },
  { id: 'mana', name: '魔力充能', max: 3, cost: [60, 120, 200], desc: n => `魔力回復速度 +${Math.round(n * BAL.pMana * 100)}%` },
  { id: 'owl',  name: '咕咕的點心', max: 2, cost: [80, 160], desc: n => `偵察 −${n * BAL.pOwlCd} 秒、升級 −${Math.round(n * BAL.pOwlUp * 100)}%` },
];
const OUTFITS = [
  { id: 'star',  name: '星帽法袍', cost: 0,   desc: '見習法師的制服。', pal: {} },
  { id: 'berry', name: '草莓帽',   cost: 80,  desc: '粉紅色的甜甜帽子。', pal: { hat: '#ff7fb0', brim: '#e8609a', robe: '#ff9fc8', trim: '#fff6e8', orb: '#ff4f7a' } },
  { id: 'night', name: '星夜斗篷', cost: 120, desc: '夢之彼岸的夜空顏色。', pal: { hat: '#2b3f8f', brim: '#1f2f70', robe: '#3a4fa8', trim: '#bfe8ff', orb: '#9fd8ff' } },
  { id: 'gold',  name: '黃金星帽', cost: 200, desc: '師父年輕時戴的帽子！', pal: { hat: '#ffd84d', brim: '#e8b830', robe: '#fff2b0', trim: '#ff9f3d', orb: '#ffe46b', staff: '#ffe9a0' } },
  // ---- 章節服裝：困難難度把那一章全部打到三星就會拿到 ----
  { id: 'clockwork', ch: 9,  name: '發條法師',   desc: '帽子上的齒輪會自己轉！鐘錶匠親手做的。', pal: { hat: '#b8763a', brim: '#8a5428', robe: '#d89a52', trim: '#ffe0a0', orb: '#ffb03d', acc: 'gear' } },
  { id: 'raven',     ch: 10, name: '渡鴉羽衣',   desc: '渡鴉送的黑羽毛，夜裡會發出青光。', pal: { hat: '#2a2a3a', brim: '#1a1a28', robe: '#3a3a52', trim: '#7af0e0', orb: '#7af0e0', acc: 'feather' } },
  { id: 'candy',     ch: 11, name: '夢魘糖果裝', desc: '甜甜的糖果角，一點都不可怕。', pal: { hat: '#7a2a8a', brim: '#5a1a6a', robe: '#9a4ab0', trim: '#ff9fd8', orb: '#ff6ac0', acc: 'horns' } },
  { id: 'void',      ch: 12, name: '虛空星袍',   desc: '小星星會繞著帽子轉，諾克斯也想要一件。', pal: { hat: '#14143a', brim: '#0a0a28', robe: '#22225a', trim: '#7af0ff', orb: '#a98bff', acc: 'stars' } },
  { id: 'comet',     ch: 13, name: '流星披風',   desc: '帽尖拖著一條流星尾巴，跑起來超帥。', pal: { hat: '#ff8a3d', brim: '#e06a20', robe: '#ffb070', trim: '#fff0a0', orb: '#ffd84d', acc: 'comet' } },
  { id: 'frost',     ch: 14, name: '雪姬冰晶裝', desc: '雪姬的冰晶小皇冠，摸起來涼涼的。', pal: { hat: '#bfe8ff', brim: '#8fd0f0', robe: '#e8f6ff', trim: '#6aa8e0', orb: '#9fe6ff', staff: '#e8faff', acc: 'snow' } },
  { id: 'doctor',    codex: true, name: '圖鑑博士', desc: '圖鑑全收集的證明。戴上圓眼鏡，什麼都看得清楚！', pal: { hat: '#2f4a7a', brim: '#22385e', robe: '#3f5f96', trim: '#ffd84d', orb: '#ffe46b', acc: 'glasses' } },
  { id: 'kitty',     ch: 15, name: '月貓睡衣',   desc: '月貓王最喜歡的睡衣，有貓耳朵喔！', pal: { hat: '#d8b8f0', brim: '#b890d8', robe: '#e8d0f8', trim: '#fff0b8', orb: '#fff4b0', acc: 'ears' } },
];
// 章節服裝：那一章的每一關都在困難難度拿到三星
function chHard3(ch) { const ids = LEVELS.filter(L => L.ch === ch).map(L => L.id); return ids.length > 0 && ids.every(id => ((save.best[id] || {}).hard | 0) >= 3); }
function chHardCount(ch) { const ids = LEVELS.filter(L => L.ch === ch).map(L => L.id); return [ids.filter(id => ((save.best[id] || {}).hard | 0) >= 3).length, ids.length]; }
function outfitOwned(o) { return o.ch ? chHard3(o.ch) : o.codex ? codexDone() : save.outfits.includes(o.id); }
// 圖鑑收集獎勵：收集到 25%、50%、75%、100% 各送一份（星幣要按「領取」，法杖和服裝看收集數就有）
const CODEX_MS = [
  { p: 0.25, coins: 50,  gift: '50 星幣' },
  { p: 0.5,  coins: 100, gift: '100 星幣＋彩虹法杖', staff: true },
  { p: 0.75, coins: 150, gift: '150 星幣' },
  { p: 1,    coins: 200, gift: '200 星幣＋圖鑑博士服裝', suit: 'doctor' },
];
function codexNeed(i) { return Math.ceil(codexCount()[1] * CODEX_MS[i].p); }
function codexDone() { const [n, m] = codexCount(); return n >= m; }
function codexReady(i) { return !save.codexGot.includes(i) && codexCount()[0] >= codexNeed(i); }
function codexClaimable() { return CODEX_MS.some((m, i) => codexReady(i)); }
// ============================================================
//  魔法寵物：跟在維維身邊自動幫忙，打仗得到經驗升級（Lv1～5），Lv3、Lv5 會進化
// ============================================================
const PETS = [
  { id: 'bunny', name: '波波', kind: '糖晶小兔', skill: '撿糖晶', color: '#ffb0d0',
    cd: L => 13 - L, val: L => 4 + 2 * L, text: (L, P) => `每 ${P.cd(L)} 秒撿來 ${P.val(L)} 糖晶` },
  { id: 'lulu', name: '露露', kind: '月光蝴蝶', skill: '月光治療', color: '#bff5e0', unlock: '9-5',
    cd: L => 11 - L, val: L => 12 + 4 * L, text: (L, P) => `每 ${P.cd(L)} 秒替最前面的一群夥伴回復 ${P.val(L)}% 血量` },
  { id: 'meme', name: '咩咩', kind: '雷雲小羊', skill: '小小雷雲', color: '#ffe46b', unlock: '11-4',
    cd: L => 15 - L, val: L => +(1 + 0.3 * L).toFixed(1), text: (L, P) => `每 ${P.cd(L)} 秒電一下最前面夥伴附近的塔，讓它停擺 ${P.val(L)} 秒` },
  { id: 'kiki', name: '琪琪', kind: '星光狐狸', skill: '星光補給', color: '#c8b8ff', unlock: '13-4',
    cd: L => 14 - L, val: L => 4 + 2 * L, text: (L, P) => `每 ${P.cd(L)} 秒替維維補 ${P.val(L)} 點魔力` },
];
const PET_EXP = [0, 100, 260, 480, 760], PET_MAX = 5, PET_SNACK = { cost: 40, exp: 50 };
function petDef(id) { return PETS.find(p => p.id === id); }
function petUnlocked(id, sv = save) { const P = petDef(id); return !!P && (!P.unlock || Object.values((sv.best || {})[P.unlock] || {}).some(v => v > 0)); }
function petExp(id) { return ((save.pets || {})[id] || {}).exp | 0; }
function petLvOf(exp) { let L = 1; for (let i = 1; i < PET_EXP.length; i++) if (exp >= PET_EXP[i]) L = i + 1; return L; }
function petLv(id) { return petLvOf(petExp(id)); }
function petStage(L) { return L >= 5 ? 2 : L >= 3 ? 1 : 0; }
function petActive() { return save.useShop !== false && save.pet && petUnlocked(save.pet) ? save.pet : null; }
function petGain(n) {                                     // 打完一場：出門的寵物得到經驗
  const id = petActive();
  if (!id || n <= 0) return null;
  const before = petExp(id), lv0 = petLvOf(before), after = Math.min(PET_EXP[PET_MAX - 1], before + n);
  save.pets[id] = { exp: after };
  return { id, gain: after - before, lv0, lv: petLvOf(after) };
}
function feedPet(id) {
  if (!petUnlocked(id) || petLv(id) >= PET_MAX || save.coins < PET_SNACK.cost) return false;
  save.coins -= PET_SNACK.cost;
  save.pets[id] = { exp: Math.min(PET_EXP[PET_MAX - 1], petExp(id) + PET_SNACK.exp) };
  writeSave();
  return true;
}
const PET_POS = { x: VIVI.x - 54, y: VIVI.y - 96 };
// 寵物合體技：寵物 Lv5 解鎖，每場一次，點寵物或按 P 發動
const PET_ULT = {
  bunny: { name: '糖晶雨', desc: '天上下起糖晶雨，馬上得到 100 糖晶', line: '波波，一起來！糖晶雨！' },
  lulu: { name: '月光庇護', desc: '全部夥伴回滿血，再套上一層護盾 8 秒', line: '露露，用月光保護大家！' },
  meme: { name: '雷雨', desc: '全場的塔都被雷打到，停擺 4 秒', line: '咩咩，打雷囉！' },
  kiki: { name: '星光衝刺', desc: '全部夥伴跑快 8 秒，維維的魔力補滿', line: '琪琪，星光衝刺！' },
};
function petUltReady() { const p = G && G.pet; return !!p && p.lv >= PET_MAX && !p.ultUsed && !G.over; }
function petUlt() {
  if (!petUltReady()) return false;
  const p = G.pet; p.ultUsed = true; p.act = 0.8; p.ultFx = 0;
  if (p.id === 'bunny') {
    G.gold += 100; addText(PET_POS.x + 60, PET_POS.y - 40, '+100 糖晶', '#ff9fd8', 22);
    for (let i = 0; i < 26; i++) G.parts.push({ x: 120 + Math.random() * 1040, y: 60 + Math.random() * 120, vx: (Math.random() - 0.5) * 40, vy: 80 + Math.random() * 120, life: 1.6, max: 1.6, size: 6 + Math.random() * 4, color: '#ff9fd8', shape: 'star', g: 0.6, rot: 0, spin: 3 });
    SFX.coin();
  } else if (p.id === 'lulu') {
    for (const u of G.units) { u.hp = u.max; u.sleep = 0; u.shield = Math.max(u.shield || 0, u.max * 0.5); u.shieldT = 8; ring(u.x, u.y, 40, '#bff5e0', 0.6); burst(u.x, u.y - 20, 6, '#bff5e0', 70, 3, 'plus'); }
    SFX.star();
  } else if (p.id === 'meme') {
    for (const t of G.towers) { if (t.build > 0 && !t.upgrading) continue; jamTower(t, 4, 'bolt'); burst(t.x, t.y - 40, 10, '#ffe46b', 140, 3, 'star'); }
    G.flashAll = 0.5; SFX.storm();
  } else if (p.id === 'kiki') {
    for (const u of G.units) { u.hasteT = 8; u.hasteK = 1.7; burst(u.x, u.y - 20, 5, '#c8b8ff', 80, 3, 'star'); }
    G.mp = G.mpMax; SFX.star();
  }
  say('vivi', PET_ULT[p.id].line, 3);
  G.stats.petUlt = 1;
  return true;
}
function petUpdate(dt) {
  const p = G.pet;
  if (!p || G.over) return;
  p.act = Math.max(0, p.act - dt);
  if (p.ultFx != null) { p.ultFx += dt; if (p.ultFx > 1.6) p.ultFx = null; }
  if (p.beam) { p.beam.t += dt; if (p.beam.t > 0.4) p.beam = null; }
  p.cd -= dt;
  if (p.cd > 0) return;
  const P = petDef(p.id), L = p.lv, v = P.val(L);
  const front = G.units.reduce((a, u) => (!a || u.d > a.d ? u : a), null);
  if (p.id === 'bunny') {
    G.gold += v; addText(PET_POS.x, PET_POS.y - 34, '+' + v + ' 糖晶', '#ff9fd8', 15);
    burst(PET_POS.x, PET_POS.y - 10, 8, '#ff9fd8', 90, 3, 'star'); SFX.coin();
  } else if (p.id === 'lulu') {
    if (!front) { p.cd = 1; return; }
    let n = 0;
    for (const u of G.units) if (Math.hypot(u.x - front.x, u.y - front.y) < 130 && u.hp < u.max) { u.hp = Math.min(u.max, u.hp + u.max * v / 100); n++; }
    if (!n) { p.cd = 1; return; }
    p.beam = { x: front.x, y: front.y - 20, t: 0, color: '#bff5e0' };
    ring(front.x, front.y, 130, '#bff5e0', 0.5); burst(front.x, front.y - 20, 12, '#bff5e0', 80, 4, 'plus');
    addText(front.x, front.y - 50, '月光治療！', '#bff5e0', 15);
  } else if (p.id === 'meme') {
    if (!front) { p.cd = 1; return; }
    const t = G.towers.filter(t => !(t.build > 0 && !t.upgrading) && t.jam <= 0).sort((a, b) => Math.hypot(a.x - front.x, a.y - front.y) - Math.hypot(b.x - front.x, b.y - front.y))[0];
    if (!t) { p.cd = 1; return; }
    jamTower(t, v, 'pet');
    p.beam = { x: t.x, y: t.y - 30, t: 0, color: '#ffe46b', zap: true };
    burst(t.x, t.y - 30, 10, '#ffe46b', 120, 3, 'star'); SFX.tick();
  } else if (p.id === 'kiki') {
    G.mp = Math.min(G.mpMax, G.mp + v);
    p.beam = { x: VIVI.x, y: VIVI.y - 60, t: 0, color: '#c8b8ff' };
    burst(VIVI.x, VIVI.y - 60, 10, '#c8b8ff', 80, 3, 'star'); addText(VIVI.x + 10, VIVI.y - 100, '+' + v + ' 魔力', '#c8b8ff', 15);
  }
  p.act = 0.5; p.cd = P.cd(L);
}
// ============================================================
//  成就：24 個小目標，達成後到成就畫面領星幣
// ============================================================
const ACH_CATS = { adv: ['冒險', '#ff8fb8'], war: ['戰鬥', '#ffb070'], col: ['收集', '#8fd0ff'], chal: ['挑戰', '#c8a8ff'] };
const ACH_TALLY = ['sent', 'spells', 'ults', 'jams', 'wins'], ACH_REC = ['send', 'noSpell', 'fast', 'oneKind'];
function achT(k) { return save.ach.tally[k] | 0; }
function achR(k) { return save.ach.rec[k] | 0; }
function lastOfCh(ch) { const l = LEVELS.filter(l => l.ch === ch); return l.length ? l[l.length - 1].id : ''; }
function endlessBest() { let n = 0; for (const id in save.endless || {}) for (const k in save.endless[id]) n = Math.max(n, save.endless[id][k].cores | 0); return n; }
const ACH = [
  { id: 'first', cat: 'adv', name: '第一次攻破', desc: '打贏任何一關', coins: 20, icon: 'flag', prog: () => [LEVELS.some(l => clearedLevel(l.id)) ? 1 : 0, 1] },
  { id: 'ch9', cat: 'adv', name: '救出師父', desc: '打贏第九章最後一關', coins: 30, icon: 'p:master', prog: () => [clearedLevel(lastOfCh(9)) ? 1 : 0, 1] },
  { id: 'fin', cat: 'adv', name: '午夜前的英雄', desc: '打贏第十五章最後一關', coins: 100, icon: 'p:cat', prog: () => [clearedLevel(lastOfCh(15)) ? 1 : 0, 1] },
  { id: 'st50', cat: 'adv', name: '星星收集家', desc: '總共收集 50 顆星', coins: 40, icon: 'star', prog: () => [allStars(save), 50] },
  { id: 'st150', cat: 'adv', name: '滿天星斗', desc: '總共收集 150 顆星', coins: 80, icon: 'stars', prog: () => [allStars(save), 150] },
  { id: 'hard3', cat: 'adv', name: '困難也不怕', desc: '用「困難」在任何一關拿到三星', coins: 40, icon: 'hard', prog: () => [LEVELS.some(l => ((save.best[l.id] || {}).hard | 0) >= 3) ? 1 : 0, 1] },
  { id: 'send100', cat: 'war', name: '人山人海', desc: '一場派出 100 隻夥伴', coins: 40, icon: 'u:bandit', prog: () => [achR('send'), 100] },
  { id: 'sendAll', cat: 'war', name: '千軍萬馬', desc: '總共派出 3000 隻夥伴', coins: 60, icon: 'u:giant', prog: () => [achT('sent'), 3000] },
  { id: 'noSpell', cat: 'war', name: '不靠魔法', desc: '一次魔法都不用，打贏一關', coins: 50, icon: 'nospell', prog: () => [achR('noSpell'), 1] },
  { id: 'fast', cat: 'war', name: '閃電攻城', desc: '比三星時間再早 30 分鐘攻破核心', coins: 50, icon: 'clock', prog: () => [achR('fast'), 1] },
  { id: 'oneKind', cat: 'war', name: '專一部隊', desc: '只派一種夥伴（10 隻以上）打贏一關', coins: 40, icon: 'u:slime', prog: () => [achR('oneKind'), 1] },
  { id: 'ult', cat: 'war', name: '星辰隕落', desc: '總共放 10 次大招', coins: 30, icon: 'ult', prog: () => [achT('ults'), 10] },
  { id: 'spell', cat: 'war', name: '魔法大師', desc: '總共施法 200 次', coins: 40, icon: 's:thunder', prog: () => [achT('spells'), 200] },
  { id: 'jam', cat: 'war', name: '停擺專家', desc: '總共讓塔停擺 300 次', coins: 40, icon: 's:haste', prog: () => [achT('jams'), 300] },
  { id: 'units', cat: 'col', name: '夥伴全員集合', desc: '收集全部的夥伴', coins: 60, icon: 'u:catking', prog: () => [ALL_UNITS.filter(u => save.units.includes(u)).length, ALL_UNITS.length] },
  { id: 'suits', cat: 'col', name: '時尚小法師', desc: '擁有 5 套服裝', coins: 40, icon: 'suit', prog: () => [OUTFITS.filter(outfitOwned).length, 5] },
  { id: 'staves', cat: 'col', name: '法杖收藏家', desc: '擁有 4 支法杖', coins: 40, icon: 'staff', prog: () => [STAVES.filter(s => staffOwned(s.id)).length, 4] },
  { id: 'codex', cat: 'col', name: '圖鑑博士', desc: '冒險圖鑑全部收集完', coins: 80, icon: 'book', prog: () => typeof codexCount === 'function' ? codexCount() : [0, 1] },
  { id: 'pet5', cat: 'col', name: '最好的朋友', desc: '把一隻寵物養到 Lv5', coins: 50, icon: 'pet:bunny', prog: () => [Math.max(...PETS.map(P => petLv(P.id))), PET_MAX] },
  { id: 'pets', cat: 'col', name: '寵物小屋客滿', desc: '遇到全部四隻寵物', coins: 40, icon: 'pet:kiki', prog: () => [PETS.filter(P => petUnlocked(P.id)).length, PETS.length] },
  { id: 'end3', cat: 'chal', name: '無盡的開始', desc: '無盡挑戰一場打壞 3 座核心', coins: 40, icon: 'inf', prog: () => [endlessBest(), 3] },
  { id: 'end8', cat: 'chal', name: '停不下來', desc: '無盡挑戰一場打壞 8 座核心', coins: 100, icon: 'inf2', prog: () => [endlessBest(), 8] },
  { id: 'ulv3', cat: 'chal', name: '特訓完成', desc: '把一隻夥伴升到 Lv3', coins: 30, icon: 'up', prog: () => [Math.max(1, ...Object.values(save.ulv || {}).map(v => v | 0)), 3] },
  { id: 'chHard', cat: 'chal', name: '章節制霸', desc: '一整章都用「困難」拿到三星', coins: 60, icon: 'crown', prog: () => [OUTFITS.some(o => o.ch && chHard3(o.ch)) ? 1 : 0, 1] },
];
function achProg(a) { const [n, m] = a.prog(); return [Math.min(n, m), m]; }
function achDone(a) { const [n, m] = achProg(a); return n >= m; }
function achClaimable() { return ACH.filter(a => !save.ach.claimed.includes(a.id) && achDone(a)); }
function achClaim(id) {
  const a = ACH.find(a => a.id === id);
  if (!a || save.ach.claimed.includes(id) || !achDone(a)) return false;
  save.ach.claimed.push(id); save.coins += a.coins; writeSave();
  return true;
}
function achSnap() { return ACH.filter(achDone).map(a => a.id); }
function achRecord(win, was) {                            // 一場結束：把這場的紀錄加進成就統計（was：這場開始結算前已達成的）
  const S = G.stats, T = save.ach.tally, R = save.ach.rec;
  T.sent += S.sent; T.spells += S.spells; T.ults += S.ults | 0; T.jams += S.jams | 0; if (win) T.wins++;
  if (!G.cheated) {
    R.send = Math.min(5000, Math.max(R.send, S.sent));
    if (win && !G.endless) {
      if (!S.spells) R.noSpell = 1;
      if (G.min <= 90) R.fast = 1;
      const kinds = Object.keys(S.kinds || {});
      if (kinds.length === 1 && S.sent >= 10) R.oneKind = 1;
    }
  }
  return ACH.filter(a => !was.includes(a.id) && achDone(a)).map(a => a.id);
}
function staffOK() { return save.codexGot.includes(1); }
// 法杖收藏：條件看存檔裡的紀錄（sv 可以是還沒套用的存檔，讀檔時用來檢查）
function maxCores(sv) { let m = 0; const e = sv.endless && typeof sv.endless === 'object' ? sv.endless : {}; for (const id in e) for (const k in e[id] || {}) m = Math.max(m, ((e[id][k] || {}).cores) | 0); return m; }
function hardStars(sv) { let n = 0; for (const id in sv.best || {}) n += (sv.best[id].hard | 0); return n; }
function allStars(sv) { let n = 0; for (const id in sv.best || {}) for (const k in sv.best[id]) n += sv.best[id][k] | 0; return n; }
function bestStars(sv, id) { return Math.max(0, ...Object.values((sv.best || {})[id] || {}).map(v => v | 0)); }
const STAVES = [
  { id: 'base',    name: '棒棒糖法杖', desc: '維維的第一支法杖，跟著服裝換顏色。' },
  { id: 'rainbow', name: '彩虹法杖', desc: '七彩的棒棒糖，圖鑑收集一半的紀念。', cond: '領取圖鑑 50% 的收集獎勵', prog: sv => [(sv.codexGot || []).includes(1) ? 1 : 0, 1], pal: { staff: '#ffffff', orb: 'rainbow' } },
  { id: 'clock',   name: '發條法杖', desc: '杖頭的齒輪會一直轉，鐘錶匠送的。', cond: '無盡挑戰一場打壞 3 座核心', prog: sv => [maxCores(sv), 3], pal: { staff: '#d89a52', orb: '#ffd84d', top: 'gear' } },
  { id: 'frost',   name: '冰晶法杖', desc: '雪姬的冰晶做的，拿著涼涼的。', cond: '困難難度累積 30 顆星', prog: sv => [hardStars(sv), 30], pal: { staff: '#e8faff', orb: '#9fe6ff', top: 'crystal' } },
  { id: 'paw',     name: '貓掌法杖', desc: '肉球軟軟的，月貓王最喜歡。', cond: '打完最終章的每一關', prog: sv => [LEVELS.filter(L => L.ch === 15 && bestStars(sv, L.id) > 0).length, LEVELS.filter(L => L.ch === 15).length], pal: { staff: '#e8d0f8', orb: '#ff9fc8', top: 'paw' } },
  { id: 'comet',   name: '流星法杖', desc: '杖頭拖著一條火尾巴，揮起來咻咻響。', cond: '無盡挑戰一場打壞 5 座核心', prog: sv => [maxCores(sv), 5], pal: { staff: '#ffb070', orb: '#ffd84d', top: 'comet' } },
  { id: 'moon',    name: '月牙法杖', desc: '彎彎的月亮掛在杖頭，晚上會微微發亮。', cond: '總共收集 200 顆星', prog: sv => [allStars(sv), 200], pal: { staff: '#4a3e7a', orb: '#fff4b0', top: 'moon' } },
  { id: 'star',    name: '星辰法杖', desc: '最亮的一顆星，只給每一關都拿到三星的大法師。', cond: '每一關都拿到三星（哪個難度都可以）', prog: sv => [LEVELS.filter(L => bestStars(sv, L.id) >= 3).length, LEVELS.length], pal: { staff: '#ffe9a0', orb: '#ffe46b', top: 'star' } },
];
function staffProg(st, sv = save) { if (!st.prog) return [1, 1]; const [n, m] = st.prog(sv); return [Math.min(n, m), m]; }
function staffOwned(id, sv = save) { const st = STAVES.find(s => s.id === id); if (!st) return false; const [n, m] = staffProg(st, sv); return n >= m; }
function staffPal(st) { return st.pal ? Object.assign({}, st.pal, st.pal.orb === 'rainbow' ? { orb: rainbowOrb() } : {}) : {}; }
function codexClaim(i) {
  if (!codexReady(i)) return false;
  const M = CODEX_MS[i];
  save.coins += M.coins; save.codexGot.push(i);
  if (M.staff) save.staff = 'rainbow';
  if (M.suit) save.outfit = M.suit;
  applyOutfit(); writeSave();
  return true;
}
let RAINBOW = null;
function rainbowOrb() {                                   // 彩虹法杖的球：漸層在畫的時候才換算到法杖的位置
  if (!RAINBOW) {
    RAINBOW = ctx.createLinearGradient(-13, -84, 13, -60);
    ['#ff6a8a', '#ffb03d', '#ffe46b', '#7be38a', '#7ad7ff', '#a98bff'].forEach((c, i, a) => RAINBOW.addColorStop(i / (a.length - 1), c));
  }
  return RAINBOW;
}
const STAR_COIN = { easy: 10, normal: 15, hard: 20 }, REPLAY_COIN = 3;   // 每顆「新」星星換的星幣；每次過關另外 +3
const WIZ_BASE = Object.assign({}, WIZ_PAL);

// best：每一關、每個難度的最佳星數；unlocked：開放到第幾層；seen：看過開場對話的關卡
const SAVE_KEY = 'starhat_offense_v2', SAVE_FILE_ID = 'starhat-offense';
function defaultSave() {
  return { best: {}, seen: {}, unlocked: 1, sel: 0, muted: false, musicOff: false, seenIntro: false, seenEnd: false, seenIntro10: false, seenEnd10: false, seenIntro11: false, seenEnd11: false, seenIntro12: false, seenEnd12: false, seenIntro13: false, seenEnd13: false, seenIntro14: false, seenEnd14: false, seenIntro15: false, seenEnd15: false, diff: 'normal',
           coins: 0, coinsInit: false, shop: {}, outfits: ['star'], outfit: 'star', useShop: true, units: BASE_UNITS.slice(), team: BASE_UNITS.slice(), ulv: {},
           spells: BASE_SPELLS.slice(), got: [], seenNew: [], slv: {}, endless: {}, endSel: null, codexGot: [], staff: 'base', pets: {}, pet: 'bunny', ach: { claimed: [], tally: {}, rec: {} } };
}
function starCoinsOf(best) {
  let c = 0;
  for (const id in best) for (const d in best[id]) if (STAR_COIN[d]) c += Math.max(0, Math.min(3, best[id][d] | 0)) * STAR_COIN[d];
  return c;
}
// 把任何來源（瀏覽器、存檔檔案）的存檔整理成正確的格式
const OLD_ID = { balloon: 'dragon' };            // 舊存檔的熱氣球換成飛龍
function normalizeSave(s) {
  const d = defaultSave();
  if (!s || typeof s !== 'object') return d;
  const mig = a => Array.isArray(a) ? a.map(id => OLD_ID[id] || id) : a;
  s = Object.assign({}, s, { units: mig(s.units), team: mig(s.team) });
  if (s.ulv && s.ulv.balloon) s.ulv = Object.assign({ dragon: s.ulv.balloon }, s.ulv);
  Object.assign(d, s, { best: {}, seen: Object.assign({}, s.seen), shop: {}, outfits: ['star'] });
  for (const L of LEVELS) if (s.best && s.best[L.id] && typeof s.best[L.id] === 'object') {
    const b = {};
    for (const k in DIFF) if (s.best[L.id][k]) b[k] = Math.max(0, Math.min(3, s.best[L.id][k] | 0));
    d.best[L.id] = b;
  }
  for (const it of SHOP) d.shop[it.id] = Math.max(0, Math.min(it.max, (s.shop && s.shop[it.id]) | 0));
  if (Array.isArray(s.outfits)) for (const id of s.outfits) if (OUTFITS.some(o => o.id === id && !o.ch && !o.codex) && !d.outfits.includes(id)) d.outfits.push(id);
  d.codexGot = Array.isArray(s.codexGot) ? [...new Set(s.codexGot.filter(i => Number.isInteger(i) && i >= 0 && i < CODEX_MS.length))] : [];
  d.staff = typeof s.staff === 'string' && staffOwned(s.staff, d) ? s.staff : 'base';
  { const o = OUTFITS.find(o => o.id === d.outfit), ok = o && (o.codex ? d.codexGot.includes(3) : o.ch ? (() => { const ids = LEVELS.filter(L => L.ch === o.ch).map(L => L.id); return ids.every(id => ((d.best[id] || {}).hard | 0) >= 3); })() : d.outfits.includes(o.id)); if (!ok) d.outfit = 'star'; }
  d.units = BASE_UNITS.slice();
  if (Array.isArray(s.units)) for (const id of s.units) if (ALL_UNITS.includes(id) && !d.units.includes(id)) d.units.push(id);
  d.team = [];
  if (Array.isArray(s.team)) for (const id of s.team) if (d.units.includes(id) && !d.team.includes(id) && d.team.length < TEAM_MAX) d.team.push(id);
  if (!d.team.length) d.team = BASE_UNITS.slice();
  d.seenNew = Array.isArray(s.seenNew) ? s.seenNew.filter(id => typeof id === 'string').slice(0, 80) : [];
  d.got = Array.isArray(s.got) ? s.got.filter(a => REWARDS.some(r => r.at === a)) : [];
  d.spells = [];
  const ownSpell = id => BASE_SPELLS.includes(id) || REWARDS.some(r => r.spell === id && Object.values(d.best[r.at] || {}).some(v => v > 0));
  if (Array.isArray(s.spells)) for (const id of s.spells) if (SPELL[id] && ownSpell(id) && !d.spells.includes(id) && d.spells.length < SPELL_MAX) d.spells.push(id);
  if (!d.spells.length) d.spells = BASE_SPELLS.slice();
  d.slv = {};
  for (const S of SPELLS) { const v = s.slv && s.slv[S.id] | 0; if (v > 1 && ownSpell(S.id)) d.slv[S.id] = Math.min(3, v); }
  d.endless = {};                                       // 無盡挑戰的最高紀錄：{ 關卡: { 難度: { cores, min } } }
  if (s.endless && typeof s.endless === 'object') for (const L of LEVELS) {
    const e = s.endless[L.id];
    if (L.boss || !e || typeof e !== 'object') continue;
    for (const k in DIFF) if (e[k] && (e[k].cores | 0) > 0) (d.endless[L.id] = d.endless[L.id] || {})[k] = { cores: Math.min(999, e[k].cores | 0), min: Math.max(0, Math.round(+e[k].min || 0)) };
  }
  d.endSel = LEVELS.some(L => L.id === s.endSel && !L.boss) ? s.endSel : null;
  d.ulv = {};
  for (const id of d.units) { const v = s.ulv && s.ulv[id] | 0; if (v > 1) d.ulv[id] = Math.min(3, v); }
  if (!DIFF[d.diff]) d.diff = 'normal';
  d.coins = Math.max(0, Math.floor(+d.coins || 0));
  if (!d.coinsInit) { d.coins += starCoinsOf(d.best); d.coinsInit = true; }   // 商店出現以前拿到的星星，補發星幣
  d.useShop = d.useShop !== false;
  { const A = s.ach || {}, num = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
    d.ach = { claimed: Array.isArray(A.claimed) ? [...new Set(A.claimed.filter(id => ACH.some(a => a.id === id)))] : [], tally: {}, rec: {} };
    for (const k of ACH_TALLY) d.ach.tally[k] = num((A.tally || {})[k]);
    for (const k of ACH_TALLY) d.ach.tally[k] = Math.min(1e7, d.ach.tally[k]);
    for (const k of ACH_REC) d.ach.rec[k] = k === 'send' ? Math.min(5000, num((A.rec || {})[k])) : (A.rec || {})[k] === 1 ? 1 : 0; }
  d.pets = {};
  for (const P of PETS) { const e = ((s.pets || {})[P.id] || {}).exp; d.pets[P.id] = { exp: Math.max(0, Math.min(PET_EXP[PET_MAX - 1], Number.isFinite(e) ? Math.floor(e) : 0)) }; }
  d.pet = s.pet === null ? null : PETS.some(P => P.id === s.pet) && petUnlocked(s.pet, d) ? s.pet : 'bunny';
  if (Object.values(d.best['9-5'] || {}).some(v => v > 0)) d.unlocked = Math.max(d.unlocked, 6);   // 第二版打完頂樓的人，直接開放第十章
  d.unlocked = Math.max(1, Math.min(LEVELS.length, d.unlocked | 0));
  d.sel = Math.max(0, Math.min(d.unlocked - 1, d.sel | 0));
  for (const k of ['muted', 'musicOff', 'seenIntro', 'seenEnd', 'seenIntro10', 'seenEnd10', 'seenIntro11', 'seenEnd11', 'seenIntro12', 'seenEnd12', 'seenIntro13', 'seenEnd13', 'seenIntro14', 'seenEnd14', 'seenIntro15', 'seenEnd15']) d[k] = !!d[k];
  grantRewards(d);
  return d;
}
// 把已經過關的獎勵發下去：新夥伴放進名單（隊伍有空位就直接上場）、新魔法有空位就直接帶上。回傳這次新拿到的。
function grantRewards(d = save) {
  const out = [];
  for (const r of REWARDS) {
    if (d.got.includes(r.at) || !Object.values(d.best[r.at] || {}).some(v => v > 0)) continue;
    d.got.push(r.at); out.push(r);
    if (r.unit) {
      if (!d.units.includes(r.unit)) d.units.push(r.unit);
      if (!d.team.includes(r.unit) && d.team.length < TEAM_MAX) d.team.push(r.unit);
    } else if (!d.spells.includes(r.spell) && d.spells.length < SPELL_MAX) d.spells.push(r.spell);
  }
  return out;
}
let save = defaultSave();
try {
  const s = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (s && typeof s === 'object') save = normalizeSave(s);
  else {                                                   // 從第一版原型的存檔接過來
    const o = JSON.parse(localStorage.getItem('starhat_offense_proto_v1'));
    const t = defaultSave();
    if (o && typeof o === 'object') {
      t.best['9-1'] = Object.assign({}, o.best);
      t.seenIntro = !!o.seenStory; t.muted = !!o.muted; t.musicOff = !!o.musicOff;
      if (o.diff) t.diff = o.diff;
      if (Object.values(o.best || {}).some(v => v > 0)) t.unlocked = 2;
    }
    save = normalizeSave(t);
  }
} catch (e) { save = normalizeSave(null); }
function bestOf(id, diff) { return (save.best[id] && save.best[id][diff]) || 0; }
function writeSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }
function totalStars() { let n = 0; for (const id in save.best) for (const d in save.best[id]) n += save.best[id][d] | 0; return n; }
// 商店
function perk(id) { return save.useShop === false ? 0 : (save.shop[id] | 0); }
function shopCost(id) { const it = SHOP.find(i => i.id === id), n = save.shop[id] | 0; return n < it.max ? it.cost[n] : 0; }
function buyShop(id) {
  const it = SHOP.find(i => i.id === id), n = save.shop[id] | 0;
  if (!it || n >= it.max || save.coins < it.cost[n]) return false;
  save.coins -= it.cost[n]; save.shop[id] = n + 1; writeSave();
  return true;
}
function buyUnit(id) {
  const D = UNIT[id];
  if (!D || !D.shop || save.units.includes(id) || save.coins < D.shop) return false;
  save.coins -= D.shop; save.units.push(id);
  if (save.team.length < TEAM_MAX) save.team.push(id);              // 有空位就直接上場
  writeSave();
  return true;
}
// 點一下：在隊伍裡就休息，不在就上場（隊伍至少留 1 隻）
function toggleTeam(id) {
  if (!save.units.includes(id)) return false;
  const i = save.team.indexOf(id);
  if (i >= 0) { if (save.team.length <= 1) return false; save.team.splice(i, 1); }
  else { if (save.team.length >= TEAM_MAX) return false; save.team.push(id); }
  writeSave();
  return true;
}
function applyOutfit() {
  const o = OUTFITS.find(o => o.id === save.outfit) || OUTFITS[0]; Object.assign(WIZ_PAL, WIZ_BASE, o.pal);
  const st = STAVES.find(s => s.id === save.staff);
  if (st && st.pal) Object.assign(WIZ_PAL, staffPal(st)); else WIZ_PAL.top = WIZ_BASE.top || '';
}
function buyOutfit(id) {
  const o = OUTFITS.find(o => o.id === id);
  if (!o) return false;
  if (o.ch || o.codex) { if (!outfitOwned(o)) return false; }
  else if (!save.outfits.includes(id)) { if (save.coins < o.cost) return false; save.coins -= o.cost; save.outfits.push(id); }
  save.outfit = id; applyOutfit(); writeSave();
  return true;
}
applyOutfit();
// 存檔檔案：下載成 .json、或從檔案讀回來
function saveFileText() { return JSON.stringify({ game: SAVE_FILE_ID, version: 1, savedAt: Date.now(), save }, null, 2); }
function saveFileName() {
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  return `starhat-offense-save_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}.json`;
}
// 讀存檔檔案：格式不對就丟出錯誤；成功回傳整理好的存檔（還沒套用）
function parseSaveFile(text) {
  let o;
  try { o = JSON.parse(text); } catch (e) { throw new Error('這不是存檔檔案（讀不懂內容）'); }
  if (!o || typeof o !== 'object' || !o.save || typeof o.save !== 'object') throw new Error('這不是存檔檔案');
  if (o.game !== SAVE_FILE_ID) throw new Error(o.game === 'starhat-wizard' ? '這是《守護糖霜城》的存檔，不能用在這裡' : '這不是《午夜前的反攻》的存檔');
  return { save: normalizeSave(Object.assign({}, o.save, { coinsInit: o.save.coinsInit !== false })), savedAt: +o.savedAt || 0 };
}
function useSave(s) { save = normalizeSave(s); applyOutfit(); writeSave(); if (typeof codexChecked !== 'undefined') codexChecked = false; }

// ============================================================
//  對戰狀態
// ============================================================
let G = null;
const cardFlash = {};
function newGame(level, diff, endless) {
  if (level !== LV_IDX) loadLevel(level);
  const D = DIFF[diff], core = Math.round(D.core * LV.coreMul);
  G = {
    level, diff, t: 0, min: 0, speed: 1, paused: false, over: null, endT: 0, stars: 0, banner: 3,
    gold: 100 + BAL.pGold * perk('gold'), eco: 0, incomeT: INCOME_IV, incomePulse: 0, mp: 50, mpMax: 100, ult: true,
    core: { hp: core, max: core, flash: 0, shake: 0 },
    units: [], towers: [], shots: [], parts: [], rings: [], beams: [], texts: [], bolts: [], quake: 0,
    ai: { gold: BAL.aiGold, tick: 0, incomeT: 3, think: 2, threat: { air: 0, armor: 0, swarm: 0, big: 0, leak: 0, jam: 0, scout: 0, phase: 0, heal: 0, zap: 0, buff: 0, port: 0 },
          routeUse: ROUTES.map(() => 1), built: LV.start.length, lastSay: -99, said: {} },
    cd: Object.fromEntries(SPELLS.map(S => [S.id, 0])),
    queue: [], shadeQ: [], lastSent: null, pmet: [], spawnT: 0, uid: 1, cast: 0, route: 0, routeFlash: 0,
    stats: { sent: 0, maxEco: 0, lost: 0, spells: 0, breach: 0, bounty: 0, earn: 100 + BAL.pGold * perk('gold'), aiEarn: BAL.aiGold, by: {}, scouts: 0, stolen: 0, owlGold: 0 },
    rewind: { list: [80, 140], warned: false, wave: 0 },
    belt: BELTS.length ? { dir: 1, t: 16, warned: false, flip: 0 } : null,
    boss: LV.boss === 'clock' ? { kind: 'clock', windT: 26, warned: false, wind: 0, phases: [0.66, 0.33], shield: 0, shieldMax: 6 }
        : LV.boss === 'raven' ? { kind: 'raven', stormT: 24, warned: false, storm: 0, phases: [0.66, 0.33], shield: 0, shieldMax: 6 }
        : LV.boss === 'night' ? { kind: 'night', sealT: 30, warned: false, phases: [0.66, 0.33], shield: 0, shieldMax: 6 }
        : LV.boss === 'nox' ? { kind: 'nox', handT: 30, warned: false, hand: null, phases: [0.66, 0.33], shield: 0, shieldMax: 6 }
        : LV.boss === 'shade' ? { kind: 'shade', phases: [0.66, 0.33], shield: 0, shieldMax: 6 }
        : LV.boss === 'yuki' ? { kind: 'yuki', phases: [0.66, 0.33], shield: 0, shieldMax: 6 }
        : LV.boss === 'cat' ? { kind: 'cat', pawT: 22, pawIv: 24, paw: null, fx: null, phases: [0.66, 0.33], shield: 0, shieldMax: 6 } : null,
    walls: LV.walls ? { t: LV.walls - 6, iv: LV.walls, list: [] } : null,
    bliz: LV.blizzard ? { t: LV.blizzard - 6, iv: LV.blizzard, on: 0, warned: false } : null,
    ecl: LV.eclipse ? { t: LV.eclipse - 6, iv: LV.eclipse, on: 0, warned: false } : null,
    meteor: LV.meteor ? { t: LV.meteor - 8, iv: LV.meteor, list: [] } : null,
    mimic: LV.mimic ? { t: LV.mimic, iv: LV.mimic, last: null, cast: null, fx: null } : null,
    drain: LV.drain ? { t: LV.drain - 6, iv: LV.drain, warned: false, fx: 0, took: 0 } : null,
    sleepy: LV.sleep ? { t: LV.sleep - 4, iv: LV.sleep, list: [] } : null, seal: 0,
    owl: LV.owl ? { lv: 1, cd: 2, state: 'home', x: OWL.x, y: OWL.y - 40, tx: 0, ty: 0, light: null, fade: null, face: 1 } : null,
    thief: LV.thief ? { t: 32, warned: false, fly: null } : null,
    tips: {}, toast: null, toastQ: [], late: false, moen: null, moenCd: 0,
    pet: petActive() ? { id: petActive(), lv: petLv(petActive()), cd: 5, act: 0, beam: null } : null, petGain: null, petNew: null,
    endless: endless && !LV.boss ? { cores: 0, deadline: MATCH_MIN, base: core, tdm: 1, aim: 1, fx: 0, forge: 0 } : null,
  };
  for (const [slot, type] of LV.start) addTower(slot, type, true);
}
function addTower(slot, type, instant) {
  const s = SLOTS[slot];
  const t = { id: G.uid++, slot, x: s.x, y: s.y, type, lv: 1, cd: 0.6, jam: 0, jamMax: 1, jamKind: '', fog: fogAt(s), hidden: false,
              build: instant ? 0 : 3, buildMax: 3, aim: Math.PI, swing: 0, fire: 0, spin: Math.random() * 6 };
  G.towers.push(t);
  return t;
}
function makeUnit(type, d, route = 0) {
  const p = pathAt(d, route), D = UNIT[type], hp = Math.round(D.hp * (BAL.hpMul || 1) * (1 + BAL.pHp * perk('hp')) * ULV_HP[ulv(type) - 1]);
  const lane = (Math.random() - 0.5) * (D.big ? 10 : 26);   // 在路面上左右散開，一群才不會疊成一根柱子
  const u = { id: G.uid++, type, d, route, lane, x: p.x - p.dy * lane, y: p.y + p.dx * lane * 0.7, hp, max: hp, age: 0, walk: 0, face: 1, swing: 0, hit: 0,
              shield: 0, shieldT: 0, slow: 0, back: 0, punchCd: 1, moving: true, dead: false, phaseT: 1 + Math.random() * 2, phased: false };
  G.units.push(u);
  return u;
}
function unitAim(u) {
  const D = UNIT[u.type];
  return { x: u.x, y: u.y - (isAir(u) ? FLY : 0) - D.h * 0.5 };
}

// ---------- 出兵 ----------
function unitLocked(type) { return !!G && !G.unlockAll && G.min < UNIT[type].unlock; }   // 密技可以讓夥伴提早解鎖
function canSend(type) {
  const D = UNIT[type];
  return !!G && !G.over && !unitLocked(type) && G.gold >= D.cost;
}
function send(type) {
  if (!canSend(type)) return false;
  const D = UNIT[type];
  G.gold -= D.cost; G.eco += D.eco;
  G.stats.sent++; (G.stats.kinds = G.stats.kinds || {})[type] = 1; G.stats.maxEco = Math.max(G.stats.maxEco, G.eco);
  G.queue.push(type);
  if (D.copy) G.shadeQ.push(G.lastSent || 'bandit'); else G.lastSent = type;   // 小影：變成上一次派出的夥伴
  const th = G.ai.threat;
  if (type === 'bandit') th.swarm += 1;
  else if (type === 'slime') th.swarm += 1.5;
  else if (type === 'crab') th.armor += 1;
  else if (type === 'giant') th.big += 1;
  else if (type === 'dragon') { th.air += 1; th.big += 0.4; }
  else if (D.th) for (const k in D.th) th[k] += D.th[k];
  cardFlash[type] = 0.25;
  SFX.send();
  return true;
}

function setRoute(r) {
  if (!G || ROUTES.length < 2 || G.over) return false;
  G.route = ((r == null ? G.route + 1 : r) + ROUTES.length) % ROUTES.length;
  G.routeFlash = 0.6;
  return true;
}

// ---------- 維維施法 ----------
function staffTip() {
  return { x: VIVI.x + (16 + Math.sin(STAFF_CAST) * 72) * VIVI_S, y: VIVI.y + (-34 - Math.cos(STAFF_CAST) * 72) * VIVI_S };
}
function spellReady(id) {
  if (!G || G.over) return false;
  if (id === 'ult') return G.ult;
  if (G.seal > 0) return false;                         // 夢魘的封印：魔法暫時不能用
  return G.mp >= SPELL[id].cost && G.cd[id] <= 0;
}
// 章節服裝的施法特效（只改外觀，不影響數值）
// shape：粒子形狀；g：重力倍率（羽毛、雪花慢慢飄）；amb：平常站著時偶爾冒出的小粒子
const SUIT_FX = {
  clockwork: { name: '齒輪', shape: 'gear',    colors: ['#ffd84d', '#d89a52', '#fff0b0'], g: 0.8, ring: '#ffb03d', amb: 1 },
  raven:     { name: '渡鴉羽毛', shape: 'feather', colors: ['#3a3a52', '#6a6a9e', '#7af0e0'], g: 0.12, ring: '#7af0e0', amb: 1 },
  candy:     { name: '糖果', shape: 'candy',   colors: ['#ff6ac0', '#ff9fd8', '#ffffff', '#a98bff'], g: 0.9, ring: '#ff6ac0', amb: 1 },
  void:      { name: '星星漩渦', shape: 'star',    colors: ['#a98bff', '#7af0ff', '#ffffff'], g: -0.15, ring: '#a98bff', implode: true, amb: 1 },
  comet:     { name: '流星火花', shape: 'spark',   colors: ['#ffd84d', '#ff8a3d', '#fff0a0'], g: 1.1, ring: '#ff8a3d', sp: 1.5, amb: 1 },
  frost:     { name: '雪花', shape: 'snow',    colors: ['#e8faff', '#9fe6ff', '#ffffff'], g: 0.1, ring: '#9fe6ff', amb: 1 },
  doctor:    { name: '書頁', shape: 'page', colors: ['#ffffff', '#fff2b0', '#bfe8ff'], g: 0.15, ring: '#ffd84d', amb: 1 },
  kitty:     { name: '貓掌印', shape: 'paw',     colors: ['#fff4b0', '#ff9fc8', '#e8d0f8'], g: 0.5, ring: '#fff0b8', amb: 1 },
};
function suitFx() { return G && save ? SUIT_FX[save.outfit] || null : null; }
function suitBurst(fx, x, y, n, sp, arr = G.parts) {
  if (arr.length > 700) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = sp * (fx.sp || 1) * (0.3 + Math.random() * 0.7);
    arr.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * 0.3, life: 0.7 + Math.random() * 0.6, max: 1.2, size: 4 + Math.random() * 3,
      color: fx.colors[i % fx.colors.length], shape: fx.shape, g: fx.g, rot: Math.random() * 6, spin: (Math.random() - 0.5) * 8 });
  }
}
function castSpell(id, x, y) {
  const ok = castSpellRaw(id, x, y), fx = ok && suitFx();
  if (ok && id === 'ult') G.stats.ults = (G.stats.ults | 0) + 1;
  if (fx) {
    const tip = staffTip(), big = id === 'ult';
    suitBurst(fx, tip.x, tip.y, big ? 26 : 12, 140);
    if (x != null && y != null && !big) { suitBurst(fx, x, y, 10, 110); ring(x, y, fx.implode ? 30 : 46, fx.ring, 0.5, fx.implode ? 1.6 : 0.2); }
    if (big) for (let i = 0; i < 6; i++) suitBurst(fx, 300 + Math.random() * 900, 140 + Math.random() * 400, 6, 120);
  }
  const sf = ok && STAFF_FX[save.staff];                  // 法杖特效：和服裝特效疊在一起
  if (sf) {
    const tip = staffTip(), big = id === 'ult';
    suitBurst(sf, tip.x, tip.y, big ? 16 : 8, 120);
    if (x != null && y != null && !big) stamp(x, y, sf.stamp);
    if (big) for (let i = 0; i < 5; i++) stamp(320 + Math.random() * 860, 160 + Math.random() * 380, sf.stamp);
  }
  return ok;
}
// 法杖的施法特效：杖頭噴出的小粒子＋魔法落點蓋一個大大的印記（只改外觀）
const STAFF_FX = {
  rainbow: { shape: 'orb',   colors: ['#ff6a8a', '#ffb03d', '#ffe46b', '#7be38a', '#7ad7ff', '#a98bff'], g: 0.4, stamp: 'rainbow' },
  clock:   { shape: 'gear',  colors: ['#ffd84d', '#d89a52'], g: 0.8, stamp: 'gear' },
  frost:   { shape: 'shard', colors: ['#e8faff', '#9fe6ff', '#bfe8ff'], g: 0.6, stamp: 'crystal' },
  paw:     { shape: 'paw',   colors: ['#ff9fc8', '#ffffff', '#e8d0f8'], g: 0.5, stamp: 'paw' },
  comet:   { shape: 'spark', colors: ['#ffd84d', '#ff8a3d'], g: 1, sp: 1.3, stamp: 'comet' },
  moon:    { shape: 'moon',  colors: ['#fff4b0', '#ffe46b'], g: 0.2, stamp: 'moon' },
  star:    { shape: 'star',  colors: ['#ffe46b', '#fff6c0', '#ffffff'], g: -0.1, stamp: 'star' },
};
function stamp(x, y, kind) { (G.stamps = G.stamps || []).push({ x, y, kind, t: 0, dur: 1.1, rot: (Math.random() - 0.5) * 0.6 }); }
function suitAmbient(dt) {                                // 平常站著：服裝偶爾飄出一個小粒子
  const fx = suitFx();
  if (!fx || G.over) return;
  G.suitT = (G.suitT || 0) - dt;
  if (G.suitT > 0) return;
  G.suitT = 0.7 + Math.random() * 0.6;
  const x = VIVI.x + (Math.random() - 0.5) * 40, y = VIVI.y - 70 * VIVI_S - Math.random() * 30;
  G.parts.push({ x, y, vx: (Math.random() - 0.5) * 30, vy: -20 - Math.random() * 20, life: 1.1, max: 1.1, size: 3 + Math.random() * 2,
    color: fx.colors[(Math.random() * fx.colors.length) | 0], shape: fx.shape, g: Math.min(0.2, Math.abs(fx.g)) * Math.sign(fx.g || 1), rot: Math.random() * 6, spin: (Math.random() - 0.5) * 4 });
}
function castSpellRaw(id, x, y) {
  if (!spellReady(id)) return false;
  const tip = staffTip();
  G.cast = 0.5;
  if (id === 'ult') {
    G.ult = false;
    for (const t of G.towers) jamTower(t, 4, 'star');
    hitWalls(640, 400, 2000, 99999);
    for (const u of G.units) { u.hp = Math.min(u.max, u.hp + u.max * 0.3); u.sleep = 0; }
    for (let i = 0; i < 40; i++) G.beams.push({ x0: tip.x, y0: tip.y, x1: 300 + Math.random() * 900, y1: 120 + Math.random() * 440, t: -i * 0.02, dur: 0.5, color: '#ffe46b', star: true });
    G.flashAll = 0.6;
    SFX.star();
    say('vivi', '星辰隕落！大家，趁現在衝啊！', 3);
    G.stats.spells++;
    return true;
  }
  if (y < HUD_H || y > BAR_Y) return false;
  const S = SPELL[id], R = spellR(id), star = sStar(id);
  G.mp -= S.cost; G.cd[id] = spellCd(id);
  G.beams.push({ x0: tip.x, y0: tip.y, x1: x, y1: y, t: 0, dur: 0.3, color: S.color });
  ring(x, y, R, S.color, 0.55, 0.15);
  const r2 = R * R, th = G.ai.threat;
  let blocked = 0;
  if (id === 'thunder') th.zap += 1; else if (id === 'quake') th.zap += 1.2; else if (id === 'starlock') th.jam += 1;
  else if (id === 'haste' || id === 'mist' || id === 'rally') th.buff += 1;
  if (id === 'portal') th.port += 1.2; else if (id === 'haste') th.port += 0.3;
  if (id === 'clone') th.swarm += 1.5;
  if (id === 'thaw') th.buff += 0.8; else if (id === 'decoy') th.swarm += 0.6; else if (id === 'moon') th.jam += 0.5; else if (id === 'bubble') th.air += 1.2;
  if (id === 'frost') {
    for (const t of G.towers) if (dist2(t, { x, y }) <= (R + 20) * (R + 20)) jamTower(t, star ? 5 : 3.5, 'ice');
    burst(x, y, 26, '#e8faff', 220, 4, 'star');
    SFX.freeze();
  } else if (id === 'thunder') {                        // 落雷：最近的一座塔（Lv3 雷霆雙擊：最近的兩座）
    const near = G.towers.filter(t => dist2(t, { x, y }) < (R + 30) * (R + 30)).sort((a, b) => dist2(a, { x, y }) - dist2(b, { x, y }));
    const list = near.slice(0, star ? 2 : 1);
    if (!list.length) list.push(null);
    for (let best of list) {
    const rod = best && coveredBy('rod', best);
    if (rod) {                                          // 避雷針把雷引走了
      G.bolts.push({ x: rod.x, y: rod.y - 50, t: 0 });
      jamTower(rod, 1, 'bolt');
      addText(rod.x, rod.y - 96, '被避雷針引走了！', '#fff36b', 16);
      burst(rod.x, rod.y - 90, 18, '#fff8a0', 160, 4, 'star');
      best = null;
    }
    const tx = best ? best.x : rod ? rod.x : x, ty = best ? best.y : rod ? rod.y : y;
    if (!rod) G.bolts.push({ x: tx, y: ty, t: 0 });
    if (best) {
      if (best.build > 0 && !best.upgrading) { best.build += 3; best.buildMax += 3; addText(tx, ty - 74, '工程延誤！', '#fff36b', 16); }
      else jamTower(best, 6, 'bolt');
    }
    burst(tx, ty - 40, 22, '#fff8a0', 200, 4, 'star');
    if (!best && !rod) hitWalls(tx, ty, R + 30, 260);
    }
    G.flashAll = Math.max(G.flashAll || 0, 0.15);
    SFX.boom();
  } else if (id === 'starlock') {                       // 星鎖術：只鎖不會攻擊的塔
    let n = 0;
    for (const t of G.towers) if (LOCK_T.includes(t.type) && dist2(t, { x, y }) <= (R + 20) * (R + 20)) {
      if (t.build > 0 && !t.upgrading) continue;
      jamTower(t, star ? 16 : 10, 'lock'); n++;
      burst(t.x, t.y - 50, 10, '#bff8ff', 120, 4, 'star');
    }
    if (!n) addText(x, y - 40, '這裡沒有鎖得住的塔', '#bff8ff', 15);
    SFX.freeze();
  } else if (id === 'siphon') {                         // 虛空吸金：塔裡的金幣被吸走
    const per = star ? 25 : 15, back = star ? 18 : 10;
    let took = 0, n = 0;
    for (const t of G.towers) if (dist2(t, { x, y }) <= (R + 20) * (R + 20)) {
      if (t.build > 0 && !t.upgrading) continue;
      const take = Math.min(per, Math.floor(G.ai.gold));
      G.ai.gold -= take; took += take; n++;
      jamTower(t, 1.5, 'siphon');
      G.beams.push({ x0: t.x, y0: t.y - 50, x1: x, y1: y, t: 0, dur: 0.5, color: '#c9b0ff' });
    }
    if (n) {
      G.gold += back * n; G.stats.earn += back * n;
      addText(x, y - 60, '吸走 ' + took + ' 金幣・+' + back * n + ' 糖晶', '#d9c8ff', 17);
    } else addText(x, y - 40, '範圍裡沒有塔', '#d9c8ff', 15);
    burst(x, y, 20, '#a98bff', 160, 4, 'star');
    SFX.coin();
  } else if (id === 'meteor') {                         // 流星雨：1 秒後砸在最多 3 座塔上（Lv3 流星暴雨：5 座）
    const list = G.towers.filter(t => dist2(t, { x, y }) <= (R + 20) * (R + 20)).sort((a, b) => dist2(a, { x, y }) - dist2(b, { x, y })).slice(0, star ? 5 : 3);
    list.forEach((t, i) => G.pmet.push({ x: t.x, y: t.y, tgt: t, t: 1.1 + i * 0.15, dur: 1.1 + i * 0.15, boom: 0 }));
    const walls = G.walls ? G.walls.list.filter(w => w.hp > 0 && dist2(w, { x, y }) <= (R + 20) * (R + 20)) : [];
    walls.forEach((w, i) => G.pmet.push({ x: w.x, y: w.y, tgt: null, t: 1.1 + (list.length + i) * 0.15, dur: 1.1 + (list.length + i) * 0.15, boom: 0 }));
    if (!list.length && !walls.length) { G.pmet.push({ x, y, tgt: null, t: 1.1, dur: 1.1, boom: 0 }); addText(x, y - 40, '範圍裡沒有塔', '#ffd0a0', 15); }
    SFX.warn();
  } else if (id === 'clone') {                          // 影分身：最強壯的幾位夥伴各變出一個影子
    const pick = G.units.filter(u => !u.dead && !u.clone && !UNIT[u.type].child && (u.x - x) ** 2 + (u.y - y) ** 2 <= r2).sort((a, b) => b.max - a.max).slice(0, star ? 5 : 3);
    for (const o of pick) {
      const c = makeUnit(o.type, Math.max(0, o.d - 34), o.route);
      c.hp = c.max = Math.max(1, Math.round(o.max * (star ? 0.7 : 0.5))); c.clone = true; c.shade = true; c.lane = o.lane + (Math.random() - 0.5) * 12;
      G.beams.push({ x0: o.x, y0: o.y - 20, x1: c.x, y1: c.y - 20, t: 0, dur: 0.4, color: '#b89cff' });
      burst(c.x, c.y - 20, 8, '#c9b0ff', 90, 3, 'star');
    }
    addText(x, y - 50, pick.length ? '影分身 ×' + pick.length + '！' : '範圍裡沒有夥伴', '#d9c8ff', 17);
    SFX.star();
  } else if (id === 'moon') {                           // 月光術：照出躲起來的塔、讓塔眼花
    const k = star ? 0.5 : 0.65, dur = star ? 18 : 12;
    (G.moonlit = G.moonlit || []).push({ x, y, r: R + 20, t: dur, max: dur, k });
    const n = G.towers.filter(t => dist2(t, { x, y }) <= (R + 20) * (R + 20)).length;
    addText(x, y - 50, n ? '月光照到 ' + n + ' 座塔，看得眼花！' : '月光灑下來了', '#fff4b0', 16);
    burst(x, y - 20, 24, '#fff4c8', 170, 4, 'star');
    SFX.star();
  } else if (id === 'decoy') {                          // 冰晶誘餌：立在最近的路上
    let bd = 1e9, br = 0, bdd = 0;
    for (let r = 0; r < ROUTES.length; r++) {
      const len = routeLen(r);
      for (let dd = 40; dd < len - 60; dd += 10) { const p = pathAt(dd, r), d2 = (p.x - x) ** 2 + (p.y - y) ** 2; if (d2 < bd) { bd = d2; br = r; bdd = dd; } }
    }
    const c = makeUnit('crystal', bdd, br);
    c.lane = 0; const p = pathAt(bdd, br); c.x = p.x; c.y = p.y;
    c.hp = c.max = star ? 900 : 500; c.life = 8; c.frz = star ? 3 : 1.5;
    burst(c.x, c.y - 30, 18, '#e8faff', 160, 4, 'star');
    addText(c.x, c.y - 80, '冰晶誘餌！', '#bfefff', 17);
    SFX.freeze();
  } else if (id === 'quake') {                          // 大地震：範圍內的塔變慢
    for (const t of G.towers) if (dist2(t, { x, y }) <= (R + 20) * (R + 20)) {
      if (coveredBy('rod', t)) { addText(t.x, t.y - 74, '穩住了！', '#fff36b', 14); continue; }   // 避雷針旁邊的塔不怕地震
      t.quakeT = star ? 9 : 7; t.quakeK = star ? 0.3 : 0.5; addText(t.x, t.y - 74, '搖搖晃晃！', '#e8c08a', 15);
    }
    G.quake = 0.8;
    hitWalls(x, y, R, 320);
    burst(x, y, 30, '#d9a066', 240, 5);
    SFX.boom();
  } else {
    let nb = 0;
    for (const u of G.units) {
      const D = UNIT[u.type], dy = isAir(u) ? Math.min(Math.abs(u.y - y), Math.abs(u.y - FLY - y)) : Math.abs(u.y - y);
      if ((u.x - x) * (u.x - x) + dy * dy > r2 || D.decoy) continue;
      if (id === 'thaw') { u.warmT = star ? 12 : 8; if (u.iceT > 0 || u.sleep > 0) { u.iceT = 0; u.sleep = 0; } burst(u.x, u.y - D.h * 0.5 - (isAir(u) ? FLY : 0), 4, '#ffe08a', 70, 3); }
      else if (id === 'bubble') { if (D.air || u.back > 0) continue; u.floatT = u.floatMax = star ? 8 : 5; nb++; burst(u.x, u.y - D.h * 0.5, 5, '#ffe0f0', 80, 3); }
      else if (id === 'shield') { u.shield = Math.max(u.shield, u.max * (star ? 0.72 : 0.45)); u.shieldT = 7; }
      else if (id === 'haste') { u.hasteT = star ? 9 : 6; u.hasteK = star ? 1.8 : 1.6; burst(u.x, u.y - D.h * 0.5 - (D.air ? FLY : 0), 4, '#ffd08a', 70, 3); }
      else if (id === 'mist') { u.mistT = star ? 5 : 3.5; u.phased = true; }
      else if (id === 'rally') { u.rallyT = 10; u.rallyK = star ? 3 : 2; burst(u.x, u.y - D.h - (D.air ? FLY : 0), 3, '#ff8fb8', 50, 3, 'star'); }
      else if (id === 'portal') {
        if (u.back > 0 || D.decoy) continue;
        if (coveredBy('anchor', u) && !u.warded) { if (!blocked++) addText(u.x, u.y - D.h - 16, '被重力錨抓住了！', '#c9a8ff', 15); continue; }
        const from = { x: u.x, y: u.y };
        let to = Math.min(routeLen(u.route) - 30, u.d + (star ? 255 : 170));
        for (let dd = u.d + 10; dd <= to && !u.warded; dd += 10) if (coveredBy('anchor', pathAt(dd, u.route))) { to = dd - 10; if (!blocked++) addText(u.x, u.y - D.h - 16, '重力錨擋住了星之門！', '#c9a8ff', 15); break; }
        if (to <= u.d) continue;
        u.d = to;
        const p = pathAt(u.d, u.route);
        u.x = p.x - p.dy * u.lane; u.y = p.y + p.dx * u.lane * 0.7;
        G.beams.push({ x0: from.x, y0: from.y - 20, x1: u.x, y1: u.y - 20, t: 0, dur: 0.45, color: '#c9a8ff' });
        burst(u.x, u.y - 20, 6, '#e0d0ff', 90, 3, 'star');
      }
      else { u.hp = Math.min(u.max, u.hp + u.max * (star ? 1 : 0.6)); u.sleep = 0; burst(u.x, u.y - D.h * 0.5 - (D.air ? FLY : 0), 5, '#9ff0b0', 60, 3, 'plus'); }
    }
    if (id === 'thaw') { hitWalls(x, y, R, star ? 99999 : 300); burst(x, y - 30, 26, '#ffd86b', 200, 4, 'star'); addText(x, y - 50, '暖呼呼！', '#ffe08a', 17); }
    if (id === 'bubble') addText(x, y - 50, nb ? '泡泡飄起來了 ×' + nb + '！' : '範圍裡沒有地面的夥伴', '#ffd8ec', 16);
    if (id === 'shield' || id === 'mist' || id === 'bubble') SFX.shield(); else if (id === 'heal') SFX.heal(); else SFX.star();
    if (id === 'portal') ring(x, y, R * 0.6, '#ffffff', 0.4, 0.2);
  }
  if (G.mimic) G.mimic.last = id;                       // 小影在後面偷偷記住
  G.stats.spells++;
  return true;
}
const UNIT_JAM = ['punch', 'fire', 'paw', 'bomb', 'pet'];      // 夥伴造成的停擺（不是魔法）
function jamTower(t, dur, kind) {
  if (t.build > 0 && !t.upgrading) return;
  if (G.endless && UNIT_JAM.includes(kind)) {            // 無盡挑戰：被夥伴打停擺過的塔，會頂住一陣子（越後面越久）
    if (t.jamImm > G.t) return;
    t.jamImm = G.t + dur + 1.5 + 0.5 * G.endless.cores;
  }
  if (t.shadeT > 0 && kind !== 'star') { addText(t.x, t.y - 74, '影子擋住了！', '#c9b0ff', 14); return; }   // 小影的影子護盾
  if (!G.over) G.stats.jams = (G.stats.jams | 0) + 1;
  if (G.ai && !G.over && kind !== 'owl' && kind !== 'meteor') G.ai.threat.jam += kind === 'punch' ? 0.3 : 0.35;
  if (dur > t.jam) { t.jam = dur; t.jamMax = dur; t.jamKind = kind; }
  const TXT = { pet: ['麻麻的！', '#ffe46b'], ice: ['凍結！', '#bff0ff'], owl: ['嚇一跳！', '#ffe46b'], fire: ['著火了！', '#ffb070'], bolt: ['雷擊！', '#fff36b'], bomb: ['炸到了！', '#ffb03d'], lock: ['鎖住了！', '#bff8ff'], siphon: ['被吸金！', '#d9c8ff'], meteor: ['被流星砸到！', '#ffb070'], star_m: ['流星命中！', '#ffd08a'], paw: ['貓掌拍！', '#ffd0f0'] };
  if (kind !== 'star') { const [w, c] = TXT[kind] || ['停擺！', '#ffe46b']; addText(t.x, t.y - 74, w, c, 16); }
}

// ---------- 傷害 ----------
function hurt(u, dmg, pierce, src) {
  if (u.dead || u.phased || u.rew > 0) return;          // 透明的幽靈、正在上發條的發條兵：打不到
  const D = UNIT[u.type];
  if (src === 'star') {                                 // 流星、彗星：星殼龜不怕（Lv3 星殼守護：身邊的夥伴也少一半）
    if (D.starproof) { dmg *= 0.2; if (Math.random() < 0.25) addText(u.x + 10, u.y - 50, '星殼擋住了！', '#ffe0a0', 13); }
    else if (G.turtles && starOn('turtle')) for (const s of G.turtles) if (dist2(s, u) <= 90 * 90) { dmg *= 0.5; break; }
  }
  if (u.dash > 0) dmg *= 0.5;                            // 水晶騎士衝鋒中
  if (u.type === 'golem' && starOn('golem')) dmg *= 0.8; // 水晶核心
  if (G.guards && u.type !== 'shield') {                // 盾牌兵擋在旁邊（Lv3 大盾陣：40%、範圍更大）
    const big = starOn('shield'), r = big ? 90 : 75;
    for (const s of G.guards) if (dist2(s, u) <= r * r) { dmg *= big ? 0.6 : 0.7; break; }
  }
  if (D.armor && pierce && u.type === 'crab' && starOn('crab')) dmg *= 0.75;   // 鐵甲殼
  if (D.armor && !pierce) {
    dmg *= 0.5;
    if (Math.random() < 0.18) addText(u.x + 10, u.y - 44, '鏘！', '#ffe0b0', 13);
  }
  if (G.owl && G.owl.lv >= 3 && litAt(u)) dmg *= 1 - OWL_LV[3].moon;      // 月光羽毛：咕咕照亮的地方受到的傷害變少
  if (u.shield > 0) { const a = Math.min(u.shield, dmg); u.shield -= a; dmg -= a; }
  u.hp -= dmg; u.hit = 0.1;
  if (u.hp <= 0) killUnit(u);
}
function crystalBreak(u) {                              // 冰晶碎掉：凍住旁邊的塔
  u.dead = true;
  for (const t of G.towers) if (dist2(t, u) <= 130 * 130) jamTower(t, u.frz || 1.5, 'ice');
  ring(u.x, u.y, 130, '#bfefff', 0.45, 0.3);
  burst(u.x, u.y - 30, 22, '#e8faff', 200, 5, 'star');
  SFX.freeze();
}
function killUnit(u) {
  const D = UNIT[u.type];
  if (D.decoy) { crystalBreak(u); return; }
  if (D.revive && !u.revived && !u.clone) {                         // 發條兵：上緊發條再站起來
    u.revived = true; u.hp = u.max * (starOn(u.type) ? 1 : 0.5); u.rew = 1.2; u.shield = 0;
    addText(u.x, u.y - D.h - 10, '上發條！', '#ffd84d', 15);
    SFX.tick();
    return;
  }
  u.dead = true;
  if (D.blast) {                                        // 炸彈哥布林：爆炸讓附近的塔停擺
    const star = starOn(u.type), r = star ? 130 : 100;
    for (const t of G.towers) if (dist2(t, u) <= r * r) jamTower(t, star ? 3.5 : 2.5, 'bomb');
    hitWalls(u.x, u.y, r, 220);
    ring(u.x, u.y, r, '#ffb03d', 0.45, 0.3);
    burst(u.x, u.y - 30, 28, '#ffb03d', 230, 6);
    G.quake = Math.max(G.quake || 0, 0.3);
  }
  let bounty = u.clone ? 3 : u.shadeCost ? Math.round(u.shadeCost * BAL.bounty) : D.child || u.summoned ? 2 : u.dropped ? 3 : Math.round(D.cost * BAL.bounty);
  if (u.type === 'bandit' && starOn('bandit')) bounty = Math.ceil(bounty / 2);   // 溜得快
  G.ai.gold += bounty; G.stats.lost++; G.stats.bounty += bounty;
  const ay = u.y - (isAir(u) ? FLY : 0);
  addText(u.x, ay - D.h - 6, '+' + bounty, '#d9b8ff', 14, 'coin');
  burst(u.x, ay - D.h * 0.4, D.big ? 20 : 9, D.air ? '#ff8a8a' : '#ffffff', D.big ? 160 : 90, D.big ? 6 : 4);
  if (D.split && !u.clone) for (let i = 0, n = D.split + (starOn(u.type) ? 1 : 0); i < n; i++) makeUnit('mini', Math.max(0, u.d - 4 - i * 14), u.route);
  if (D.drop && !u.clone) for (let i = 0, n = D.drop + (starOn(u.type) ? 2 : 0); i < n; i++) { const b = makeUnit('bandit', Math.max(0, u.d - i * 16), u.route); b.dropped = true; }
  SFX[D.big ? 'boom' : 'pop']();
}
function breach(u) {
  u.dead = true;
  const D = UNIT[u.type], power = (D.breach + (u.type === 'ram' && starOn('ram') ? 6 : 0)) * (u.rallyT > 0 ? u.rallyK || 2 : 1);
  G.ai.threat.leak += D.breach * 0.5;
  if (D.mana) {                                         // 星光飛蛾：撞到核心，維維回魔力
    const m = starOn(u.type) ? 20 : 12;
    G.mp = Math.min(G.mpMax, G.mp + m);
    addText(VIVI.x + 40, VIVI.y - 140, '+' + m + ' 魔力', '#9fe6ff', 16);
  }
  if (D.steal) {                                        // 小惡魔：偷金幣、帶回糖晶
    const star = starOn(u.type), take = Math.min(G.ai.gold, star ? 35 : D.steal), back = star ? 25 : 15;
    G.ai.gold -= take; G.gold += back;
    addText(CORE.x + 30, CORE.y - 150, '偷走 ' + take + ' 金幣！', '#d9b8ff', 15);
    addText(VIVI.x + 40, VIVI.y - 120, '+' + back + ' 糖晶', '#ffe46b', 16);
  }
  if (G.boss && G.boss.shield > 0) {
    addText(CORE.x - 20 + Math.random() * 40, CORE.y - 110, '擋住了！', '#ffe0a0', 18);
    burst(CORE.x, CORE.y - 50, 6, '#e0c07a', 120, 4);
    SFX.punch();
    return;
  }
  const dmg = Math.min(G.core.hp, power);
  G.core.hp -= dmg;
  G.core.flash = 0.25; G.core.shake = Math.min(10, 3 + power);
  G.stats.breach += dmg; G.stats.by[u.type] = (G.stats.by[u.type] || 0) + dmg;
  addText(CORE.x - 20 + Math.random() * 40, CORE.y - 120, '-' + power, '#ff8fb8', 20 + Math.min(10, power));
  burst(CORE.x - 22, CORE.y - 30, 6 + power * 2, '#ffd84d', 140, 4, 'star');
  SFX.breach();
  const B = G.boss;
  if (B && B.phases.length && G.core.hp > 0 && G.core.hp / G.core.max <= B.phases[0]) {   // 鐘錶匠張開齒輪護盾
    B.phases.shift(); B.shield = B.shieldMax;
    const bonus = Math.round(110 * DIFF[G.diff].ai);
    G.ai.gold += bonus; G.stats.aiEarn += bonus;
    if (B.kind === 'clock') say('clock', B.phases.length ? '齒輪護盾，展開！我還沒輸呢！' : '最後的護盾……全部的發條，轉起來！', 3.6);
    else if (B.kind === 'raven') say('raven', B.phases.length ? '夜帆，升起來！嘎——我還沒輸！' : '最後的夜帆……風啊，把他們吹回去！', 3.6);
    else if (B.kind === 'nox') say('nox', B.phases.length ? '虛空護盾……星光，照不進虛空！' : '不可能……虛空之門，全部打開吧！', 3.6);
    else if (B.kind === 'yuki') {
      say('yuki', B.phases.length ? '冰晶護盾！春天……不准過來！' : '全部、全部凍起來！雪人們才不會融化！', 3.6);
      if (G.walls) G.walls.iv = Math.max(14, G.walls.iv - 4);
      if (G.bliz) G.bliz.iv = Math.max(20, G.bliz.iv - 5);
    } else if (B.kind === 'cat') {
      catHelp(B);
    } else if (B.kind === 'shade') {
      say('shade', B.phases.length ? '影子護盾！光照不到的地方，就是我的地盤！' : '流星，全部掉下來！把光通通打碎！', 3.6);
      if (G.mimic) G.mimic.iv = Math.max(14, G.mimic.iv - 4);
      if (G.meteor) G.meteor.iv = Math.max(18, G.meteor.iv - 5);
    }
    else say('night', B.phases.length ? '惡夢護盾……你們的光，照不進來！' : '不……我不會消失！最深的惡夢，全部醒來吧！', 3.6);
    SFX.warn();
  }
}

// ============================================================
//  每一步的更新
// ============================================================
function update(dt) {
  const g = G;
  g.t += dt; g.min = g.t / MIN_SEC;
  g.incomeT -= dt;
  if (g.incomeT <= 0) {
    g.incomeT += INCOME_IV;
    g.gold += Math.round(BAL.income + g.eco); g.stats.earn += Math.round(BAL.income + g.eco);
    g.incomePulse = 0.6;
    SFX.coin();
  }
  g.incomePulse = Math.max(0, g.incomePulse - dt);
  let moths = 0; for (const u of g.units) if (!u.dead && UNIT[u.type].mana) moths++;
  g.mp = Math.min(g.mpMax, g.mp + (BAL.mpRegen * (1 + BAL.pMana * perk('mana')) + Math.min(5, moths) * (starOn('moth') ? 1 : UNIT.moth.mana)) * dt);
  for (const k in g.cd) g.cd[k] = Math.max(0, g.cd[k] - dt);
  g.cast = Math.max(0, g.cast - dt);
  g.spawnT -= dt;
  if (g.queue.length && g.spawnT <= 0) {
    const type = g.queue.shift();
    let st = type, shade = 0;
    if (UNIT[type].copy) { st = g.shadeQ.shift() || 'bandit'; shade = starOn(type) ? 0.85 : 0.6; }
    const QD = UNIT[st], made = [];
    if (QD.group) for (let k = 0, n = QD.group; k < n; k++) { const b = makeUnit(QD.kid, k * 10, g.route); b.lane = (k - (n - 1) / 2) * 16; made.push(b); }
    else made.push(makeUnit(st, 0, g.route));
    if (shade) for (const b of made) { b.hp = b.max = Math.max(1, Math.round(b.max * shade)); b.shade = true; b.shadeCost = Math.round(UNIT[type].cost / made.length); }
    g.ai.routeUse[g.route] += UNIT[type].cost / 30;
    g.spawnT = UNIT[type].gap * BAL.spawnIv;
    ring(PORTAL.x, PORTAL.y, 34, '#ff9fd8', 0.35, 0.3);
  }
  updateUnits(dt);
  updateTowers(dt);
  updateShots(dt);
  aiUpdate(dt);
  rewindUpdate(dt);
  beltUpdate(dt);
  bossUpdate(dt);
  owlUpdate(dt);
  thiefUpdate(dt);
  sleepUpdate(dt);
  drainUpdate(dt);
  meteorUpdate(dt);
  mimicUpdate(dt);
  wallUpdate(dt);
  blizUpdate(dt);
  eclipseUpdate(dt);
  moenUpdate(dt);
  G.seal = Math.max(0, G.seal - dt);
  tipsUpdate();
  petUpdate(dt);
  suitAmbient(dt);
  updateFx(dt);
  g.banner = Math.max(0, g.banner - dt);
  g.routeFlash = Math.max(0, g.routeFlash - dt);
  g.core.flash = Math.max(0, g.core.flash - dt);
  g.core.shake = Math.max(0, g.core.shake - dt * 30);
  if (!g.late && g.min >= 150) { g.late = true; if (typeof setMusic === 'function') setMusic('boss'); }
  if (g.endless) g.endless.fx = Math.max(0, g.endless.fx - dt);
  if (g.core.hp <= 0) { if (g.endless) endlessNext(); else endGame(true); }
  else if (g.min >= matchLimit()) endGame(false);
}
function updateUnits(dt) {
  const g = G;
  g.guards = g.units.filter(u => u.type === 'shield' && !u.dead);
  if (!g.guards.length) g.guards = null;
  g.turtles = g.units.filter(u => u.type === 'turtle' && !u.dead);
  if (!g.turtles.length) g.turtles = null;
  const snowAura = starOn('snowman') ? g.units.filter(u => u.type === 'snowman' && !u.dead) : [];
  pmetUpdate(dt);
  // 惡夢之眼：盯著的地方，幽靈變不了透明、治療只剩一半
  const eyes = g.towers.filter(t => t.type === 'eye' && t.build <= 0 && t.jam <= 0);
  const eyed = u => { for (const e of eyes) { const r = tstat(e).range; if (dist2(e, u) <= r * r) return true; } return false; };
  for (const u of g.units) u.eyed = eyes.length > 0 && eyed(u);
  // 鏡盾騎士：守護身邊的夥伴（不怕破魔鏡、重力錨、虛空之手）
  const wards = g.units.filter(u => !u.dead && UNIT[u.type].ward), wr = starOn('mknight') ? 130 : UNIT.mknight.ward;
  for (const u of g.units) u.warded = wards.length > 0 && wards.some(k => dist2(k, u) <= wr * wr);
  const anchors = activeT('anchor');
  for (const u of g.units) u.anchored = anchors.length > 0 && !u.warded && !!coveredBy('anchor', u);
  for (const u of g.units) {
    if (u.dead) continue;
    const D = UNIT[u.type];
    u.age += dt; u.hit = Math.max(0, u.hit - dt); u.swing = Math.max(0, u.swing - dt);
    if (D.decoy) {                                          // 冰晶誘餌：站著不動，時間到就碎掉
      u.life -= dt; u.moving = false;
      if (u.life <= 0) crystalBreak(u);
      continue;
    }
    if (u.warmT > 0) u.warmT -= dt;
    if (u.floatT > 0) { u.floatT -= dt; if (u.floatT <= 0) burst(u.x, u.y - FLY - D.h * 0.5, 8, '#ffe0f0', 100, 3); }   // 泡泡破了，掉回地上
    if (u.leapT > 0) u.leapT -= dt;
    u.snug = D.snowy || u.warmT > 0 || snowAura.some(s => dist2(s, u) <= 90 * 90);   // 不怕冷：暴風雪、冰柱都沒用
    if (u.shieldT > 0) { u.shieldT -= dt; if (u.shieldT <= 0) u.shield = 0; }
    let slow = 0;
    for (const t of g.towers) {
      if (t.type !== 'sand' || t.build > 0 || t.jam > 0) continue;
      const st = tstat(t);
      if (dist2(t, u) <= st.range * st.range) slow = Math.max(slow, st.slow);
    }
    if (u.netT > 0) { u.netT -= dt; slow = Math.max(slow, 0.45); }          // 被捕夢網網住
    if (u.shadeSlowT > 0) { u.shadeSlowT -= dt; slow = Math.max(slow, 0.5); } // 影子地震、影子迷霧
    if (u.shadeT > 0) u.shadeT -= dt;
    if (u.iceT > 0) u.iceT -= dt;
    if (g.bliz && g.bliz.on > 0 && !u.snug) slow = Math.max(slow, isAir(u) ? 0.45 : 0.35);   // 暴風雪
    if (u.hasteT > 0) u.hasteT -= dt;
    if (u.rallyT > 0) u.rallyT -= dt;
    if (u.mistT > 0) { u.mistT -= dt; u.phased = true; if (u.mistT <= 0 && !D.phase && !(u.slideT > 0)) u.phased = false; }
    if (D.charge) {                                         // 水晶騎士：每 7 秒衝鋒
      if (u.dash > 0) u.dash -= dt;
      else { u.chargeCd = (u.chargeCd == null ? 2 : u.chargeCd) - dt; if (u.chargeCd <= 0) { u.dash = starOn(u.type) ? 3 : 2; u.chargeCd = 7; addText(u.x, u.y - D.h - 12, '衝鋒！', '#ff9fb8', 14); } }
    }
    if (D.slide) {                                          // 企鵝：每 5 秒肚子滑行（Lv3 冰上芭蕾：每 3 秒）
      if (u.slideT > 0) { u.slideT -= dt; if (u.slideT <= 0) u.phased = u.mistT > 0; }
      else if (u.moving && !(u.sleep > 0) && !(u.back > 0)) {
        u.slideCd = (u.slideCd == null ? 1.2 : u.slideCd) - dt;
        if (u.slideCd <= 0) { u.slideT = 1.4; u.slideCd = starOn(u.type) ? 3 : 5; u.phased = true; addText(u.x, u.y - D.h - 12, '滑～', '#bfefff', 13); }
      }
    }
    u.slow = D.swift ? (starOn(u.type) ? 0 : slow * 0.5) : slow;
    if ((u.hasteT > 0 && !u.anchored) || u.dash > 0) u.slow = 0;
    if (u.warmT > 0 || u.slideT > 0) u.slow = 0;
    slow = u.slow;
    if (D.regen) {                                          // 樹人：自己回血（森林之心：身邊的夥伴也回）
      const k = u.eyed ? 0.5 : 1;
      u.hp = Math.min(u.max, u.hp + u.max * D.regen * k * dt);
      if (starOn(u.type)) for (const o of g.units) if (!o.dead && o !== u && dist2(o, u) <= 90 * 90) o.hp = Math.min(o.max, o.hp + o.max * 0.02 * (o.eyed ? 0.5 : 1) * dt);
    }
    if (D.phase) {                                          // 幽靈：每 4.5 秒透明 1.8 秒
      u.phaseT -= dt;
      if (u.phaseT <= 0) { u.phased = !u.phased; u.phaseT = u.phased ? (starOn(u.type) ? 2.6 : 1.8) : 2.7; }
      if (u.eyed && u.phased) { u.phased = false; u.phaseT = 1; addText(u.x, u.y - 50, '被看穿了！', '#e0b8ff', 13); }
      else if (u.eyed && u.phaseT < 0.3) u.phaseT = 0.3;
    }
    if (D.heal) {                                           // 治療小精靈
      let healed = false;
      for (const o of g.units) if (!o.dead && o !== u && o.hp < o.max && dist2(o, u) <= 90 * 90) { o.hp = Math.min(o.max, o.hp + (starOn(u.type) ? 22 : D.heal) * (o.eyed ? 0.5 : 1) * dt); healed = true; }
      u.healing = healed;
      if (healed && Math.random() < dt * 4) burst(u.x + (Math.random() - 0.5) * 60, u.y - 20 - Math.random() * 30, 1, '#9ff0c8', 40, 3, 'star');
    }
    if (u.pullT > 0) {                                          // 被黑洞吸住：往黑洞中心滑過去、擠成一團
      u.pullT -= dt; u.moving = false;
      const k = (D.big ? 0.5 : 1) * 160 * dt, gap = u.pullD + (u.id % 5 - 2) * 7 - u.d;
      if (u.lane0 == null) u.lane0 = u.lane;
      u.d += Math.sign(gap) * Math.min(Math.abs(gap), k);
      u.lane *= Math.max(0, 1 - 3 * dt);
    }
    else if (u.rew > 0) { u.rew -= dt; u.moving = false; }      // 發條兵正在上發條
    else if (u.sleep > 0) { u.sleep -= dt; u.moving = false; }  // 睡著了：站在原地
    else if (u.back > 0) {
      const s = Math.min(u.back, 240 * dt);
      u.d = Math.max(0, u.d - s); u.back -= s;
    } else {
      let v = D.speed * (1 - slow) * (u.type === 'bat' && starOn('bat') ? 1.3 : 1) * (u.hasteT > 0 && !u.anchored ? u.hasteK || 1.6 : 1) * (u.dash > 0 ? 2.4 : 1) * (u.slideT > 0 ? 3 : 1);
      u.moving = true;
      u.belt = 0;
      if (u.lane0 != null) { u.lane += (u.lane0 - u.lane) * Math.min(1, dt * 0.8); if (Math.abs(u.lane0 - u.lane) < 0.5) u.lane0 = null; }   // 被黑洞吸完，慢慢散開
      if (g.belt && !isAir(u) && u.route === 0) for (const b of BELTS) if (u.d >= b.d0 && u.d <= b.d1) { u.belt = g.belt.dir; v *= g.belt.dir > 0 ? 1.6 : 0.45; }
      if (g.walls && !isAir(u) && !(D.phase && u.phased)) for (const w of g.walls.list) {   // 雪牆：地上的夥伴要先把牆敲破
        const stop = w.d - 16 - (u.id % 3) * 7;
        if (w.rise > 0 || w.hp <= 0 || w.route !== u.route || u.d > w.d - 10 || u.d + v * dt < stop) continue;
        u.d = Math.max(u.d, stop); v = 0; u.moving = false;
        w.hp -= (14 + D.breach * 6) * (u.rallyT > 0 ? 1.5 : 1) * (D.snowy ? 3 : 1) * dt; w.hitT = 0.12;
        if (Math.random() < dt * 3) burst(w.x, w.y - 30, 2, '#e8f6ff', 70, 3);
        break;
      }
      u.d += v * dt; u.walk += v * dt;
      if (D.pounce && !u.anchored) {                        // 毛線貓：往前飛撲（Lv3 飛撲高手：更常撲、撲更遠）
        const sp = starOn(u.type);
        u.pounceCd = (u.pounceCd == null ? 1.5 : u.pounceCd) - dt;
        if (u.pounceCd <= 0) {
          u.pounceCd = sp ? 2.5 : 4;
          let to = Math.min(routeLen(u.route) - 2, u.d + (sp ? 95 : 70));
          if (g.walls && !isAir(u)) for (const w of g.walls.list) if (w.hp > 0 && w.rise <= 0 && w.route === u.route && w.d > u.d && w.d - 16 < to) to = Math.max(u.d, w.d - 16);
          if (to > u.d + 8) { u.d = to; u.leapT = 0.35; burst(u.x, u.y - 14, 4, '#ffd0f0', 70, 3); }
        }
      }
    }
    const p = pathAt(u.d, u.route);
    if (u.swing <= 0 && Math.abs(p.dx) > 0.25) u.face = p.dx > 0 ? 1 : -1;
    u.x = p.x - p.dy * u.lane; u.y = p.y + p.dx * u.lane * 0.7;
    if (D.punch) {
      u.punchCd -= dt;
      if (u.punchCd <= 0) {
        let best = null, bd = 95 * 95;
        for (const t of g.towers) {
          if ((t.build > 0 && !t.upgrading) || t.jam > 0.6) continue;
          const d2 = dist2(t, u);
          if (d2 < bd) { bd = d2; best = t; }
        }
        if (best) {
          const sp = starOn(u.type);
          jamTower(best, sp ? 3.5 : 2.2, 'punch');
          u.swing = 0.4; u.punchCd = sp ? 2.8 : 3.5; u.face = best.x > u.x ? 1 : -1;
          burst((u.x + best.x) / 2, (u.y + best.y) / 2 - 40, 10, '#ffe46b', 160, 4, 'star');
          SFX.punch();
        }
      }
    }
    if (D.swipe) {                                          // 月貓王：貓掌拍塔（Lv3 月之爪：一次 2 座、停更久）
      u.punchCd -= dt;
      if (u.punchCd <= 0) {
        const sp = starOn(u.type);
        const near = g.towers.filter(t => !(t.build > 0 && !t.upgrading) && t.jam <= 0.6 && dist2(t, u) <= 130 * 130)
          .sort((a, b) => dist2(a, u) - dist2(b, u)).slice(0, sp ? 2 : 1);
        if (near.length) {
          for (const t of near) {
            jamTower(t, sp ? 3.5 : 2.5, 'paw');
            G.beams.push({ x0: u.x, y0: u.y - 50, x1: t.x, y1: t.y - 40, t: 0, dur: 0.35, color: '#ffd0f0' });
            burst(t.x, t.y - 46, 12, '#ffe0f4', 140, 4, 'star');
          }
          u.swing = 0.45; u.punchCd = 5; u.face = near[0].x > u.x ? 1 : -1;
          SFX.punch();
        }
      }
    }
    if (D.breath) {                                         // 飛龍噴火：燒停附近的塔（Lv3 烈焰：一次 2 座、停更久）
      u.punchCd -= dt;
      if (u.punchCd <= 0) {
        const star = starOn(u.type), n = star ? 2 : 1;
        const near = g.towers.filter(t => !(t.build > 0 && !t.upgrading) && t.jam <= 0.6 && !t.hidden && dist2(t, u) <= 120 * 120)
          .sort((a, b) => dist2(a, u) - dist2(b, u)).slice(0, n);
        if (near.length) {
          for (const t of near) {
            jamTower(t, star ? 2.4 : 1.6, 'fire');
            G.beams.push({ x0: u.x - u.face * 26, y0: u.y - FLY - 20, x1: t.x, y1: t.y - 40, t: 0, dur: 0.4, color: '#ff8a3d' });
            burst(t.x, t.y - 46, 10, '#ffb03d', 120, 4);
          }
          u.swing = 0.5; u.punchCd = 4; u.face = near[0].x > u.x ? 1 : -1;
          SFX.boom();
        }
      }
    }
    if (u.d >= routeLen(u.route)) breach(u);
  }
  g.units = g.units.filter(u => !u.dead);
}
const tauntFirst = (a, b) => (UNIT[b.type].taunt ? 1 : 0) - (UNIT[a.type].taunt ? 1 : 0) || b.d - a.d;
function pickTarget(t, st) {
  const canAir = !!TOWER[t.type].air, r2 = st.range * st.range;
  let best = null, bestD = -1, pri = -1;
  for (const u of G.units) {
    if (u.dead || u.phased) continue;
    const D = UNIT[u.type], air = isAir(u);
    if (air && !canAir) continue;
    if (!air && TOWER[t.type].airOnly) continue;
    if (dist2(t, u) > r2) continue;
    const p = D.taunt ? 2 : t.type === 'bolt' && (air || D.big) ? 1 : 0;   // 石頭魔像嘲諷：先打魔像
    if (p > pri || (p === pri && u.d > bestD)) { pri = p; bestD = u.d; best = u; }
  }
  return best;
}
const WIND_RATE = [0, 0.25, 0.4, 0.55], WIND_JAM = [1, 2, 2.5, 3];
function updateTowers(dt) {
  // 上鍊塔：旁邊的塔射得更快、停擺更快恢復
  for (const t of G.towers) t.boost = 0;
  for (const w of G.towers) {
    if (w.type !== 'winder' || w.build > 0 || w.jam > 0) continue;
    const r = tstat(w).range;
    for (const t of G.towers) if (t !== w && dist2(t, w) <= r * r) t.boost = Math.max(t.boost, w.lv);
  }
  const wind = G.boss && G.boss.wind > 0 ? 1.7 : 1;
  // 藏在霧裡（或黑羽風暴中）而且沒被咕咕照到的塔：看不見，而且會偷襲
  const storm = G.boss && G.boss.storm > 0;
  const dark = G.ecl && G.ecl.on > 0;
  if (G.moonlit) { for (const m of G.moonlit) m.t -= dt; G.moonlit = G.moonlit.filter(m => m.t > 0); if (!G.moonlit.length) G.moonlit = null; }
  for (const t of G.towers) { t.daz = 1; if (G.moonlit) for (const m of G.moonlit) if (dist2(m, t) <= m.r * m.r) t.daz = Math.min(t.daz, m.k); }   // 月光術：塔眼花、射程變短
  for (const t of G.towers) t.hidden = (storm || dark || t.fog || (LV.towers.includes('horn') && hornAt(t))) && !litAt(t) && !(t.daz < 1);
  for (const t of G.towers) {
    if (t.holeT > 0) t.holeT -= dt;
    t.swing = Math.max(0, t.swing - dt); t.fire = Math.max(0, t.fire - dt); t.spin += dt * (t.boost ? 1.6 : 1) * wind;
    if (t.build > 0) {
      t.build -= dt;
      if (t.build <= 0) { t.build = 0; t.upgrading = false; ring(t.x, t.y - 20, 40, '#ffe46b', 0.4, 0.3); SFX.build(); }
      continue;
    }
    if (t.quakeT > 0) t.quakeT -= dt;
    if (t.shadeT > 0) t.shadeT -= dt;
    if (t.jam > 0) { t.jam -= dt * WIND_JAM[t.boost]; continue; }
    t.cd -= dt * (1 + WIND_RATE[t.boost]) * wind * (t.quakeT > 0 ? t.quakeK || 0.5 : 1) * (t.shadeT > 0 ? 1.5 : 1);
    if (t.type === 'sand' || TOWER[t.type].aura || t.cd > 0) continue;
    const D = TOWER[t.type], st = tstat(t), amb = t.hidden ? BAL.ambush : 1;
    if (t.type === 'mirror') {                            // 破魔鏡：解除夥伴身上的魔法
      const r2 = st.range * st.range;
      const hits = G.units.filter(u => !u.dead && !u.warded && (u.hasteT > 0 || u.mistT > 0 || u.rallyT > 0 || u.floatT > 0 || u.warmT > 0 || u.clone) && dist2(t, u) <= r2);
      if (hits.length) {
        for (const u of hits) {
          if (u.clone) { u.dead = true; burst(u.x, u.y - 24, 10, '#b89cff', 100, 3, 'star'); continue; }   // 影分身被照不見了
          u.hasteT = 0; u.rallyT = 0; u.warmT = 0; u.floatT = 0;
          if (u.mistT > 0) { u.mistT = 0; if (!UNIT[u.type].phase) u.phased = false; }
          burst(u.x, u.y - 24, 5, '#bfe8ff', 80, 3, 'star');
        }
        addText(hits[0].x, hits[0].y - 60, '魔法被破解了！', '#bfe8ff', 15);
        t.fire = 0.5; t.cd = st.rate;
        ring(t.x, t.y, st.range, '#bfe8ff', 0.4, 0.3);
        SFX.tick();
      }
      continue;
    }
    if (t.type === 'hole') {                              // 黑洞塔：張開黑洞，把夥伴吸到路中間
      if (!t.holeD) t.holeD = ROUTES.map(R => {
        let best = null, bd = st.range * st.range * 0.8;
        for (const p of R.pts) { const d2 = (p.x - t.x) ** 2 + (p.y - t.y) ** 2; if (d2 < bd) { bd = d2; best = p; } }
        return best ? { d: best.d, x: best.x, y: best.y } : null;
      });
      const r2 = st.range * st.range, hold = D.hold + 0.3 * (t.lv - 1);
      const hits = G.units.filter(u => !u.dead && !u.phased && !u.warded && t.holeD[u.route] && dist2(t, u) <= r2);
      if (hits.length) {
        for (const u of hits) { u.pullT = hold; u.pullD = t.holeD[u.route].d; }
        t.holeT = hold; t.fire = hold; t.cd = st.rate;
        const c = t.holeD.find(Boolean);
        if (c) addText(c.x, c.y - 70, '被黑洞吸住了！', '#c9b0ff', 15);
        SFX.rewind();
        if (G.units.some(u => u.warded && dist2(t, u) <= r2)) addText(t.x, t.y - 100, '鏡盾擋住了黑洞！', '#bfe8ff', 13);
      }
      continue;
    }
    if (t.type === 'icicle' || t.type === 'yarn') {       // 冰柱塔、毛線球塔：都挑跑最前面的地面夥伴
      const r2 = st.range * st.range, prog = u => u.d / routeLen(u.route);
      const c = G.units.filter(u => !u.dead && !u.phased && !isAir(u) && dist2(t, u) <= r2 && (t.type === 'icicle' ? !(u.iceT > 0) : u.back <= 0))
        .sort((a, b) => prog(b) - prog(a)).sort(tauntFirst)[0];
      if (!c) continue;
      if (t.type === 'icicle') G.shots.push({ kind: 'icicle', tgt: c, t: 0, dur: 0.35, dmg: st.dmg * amb, frz: (D.freeze + (t.lv - 1) * 0.2) * (UNIT[c.type].big ? 0.5 : 1) });
      else G.shots.push({ kind: 'yarn', route: c.route, d: Math.min(routeLen(c.route) - 20, c.d + 50), end: Math.max(0, c.d - 280), sp: 330, dmg: st.dmg * amb, push: st.push, hit: st.hit, ids: [], spin: 0, x: t.x, y: t.y });
      if (t.hidden) G.ambushed = 1;
      t.fire = 0.5; t.cd = st.rate;
      SFX.thump();
      continue;
    }
    if (t.type === 'comet') {                             // 彗星砲：瞄準夥伴最擠的地方，先畫紅圈再砸下來
      const r2 = st.range * st.range, inR = G.units.filter(u => !u.dead && !u.phased && dist2(t, u) <= r2);
      if (!inR.length) continue;
      let best = null, bn = -1;
      for (const u of inR) { let n = u.d * 0.001; for (const o of inR) if (dist2(o, u) <= D.splash * D.splash) n++; if (n > bn) { bn = n; best = u; } }
      const BD = UNIT[best.type], v = BD.speed * (1 - best.slow) * (best.hasteT > 0 ? best.hasteK || 1.6 : 1) * (best.pullT > 0 || best.sleep > 0 ? 0 : 1);
      const lead = pathAt(best.d + v * D.delay * 0.8, best.route);
      G.shots.push({ kind: 'comet', x0: t.x, y0: t.y - 80, x1: lead.x, y1: lead.y, t: 0, dur: D.delay, dmg: st.dmg * amb, r: D.splash, hit: st.hit });
      if (t.hidden) G.ambushed = 1;
      t.fire = 0.5; t.cd = st.rate;
      SFX.thump();
      continue;
    }
    if (t.type === 'rewinder') {
      const r2 = st.range * st.range;
      const hits = G.units.filter(u => !u.dead && !u.phased && u.back <= 0 && !UNIT[u.type].steady && dist2(t, u) <= r2).sort(tauntFirst).slice(0, st.hit);
      if (hits.length) {
        for (const u of hits) { u.back = st.push; burst(u.x, u.y - 20, 3, '#c9a0ff', 70, 3); }
        t.swing = 0.6; t.cd = st.rate;
        ring(t.x, t.y, st.range, '#b38bff', 0.45, 0.3);
        SFX.tick();
      }
      continue;
    }
    if (t.type === 'pendulum') {
      const r2 = st.range * st.range;
      const hits = G.units.filter(u => !u.dead && !u.phased && !isAir(u) && dist2(t, u) <= r2).sort(tauntFirst).slice(0, st.hit);
      if (hits.length) {
        for (const u of hits) hurt(u, st.dmg * amb, false);
        if (t.hidden) G.ambushed = 1;
        t.swing = 0.45; t.cd = st.rate;
        ring(t.x, t.y, st.range, '#e8ecff', 0.35, 0.5);
        SFX.swing();
      }
      continue;
    }
    const target = pickTarget(t, st);
    if (!target) continue;
    const ap = unitAim(target), mx = t.x, my = t.y - 42;
    t.aim = Math.atan2(ap.y - my, ap.x - mx);
    t.cd = st.rate; t.fire = 0.15;
    if (t.hidden) G.ambushed = 1;
    const ca = Math.cos(t.aim), sa = Math.sin(t.aim);
    if (t.type === 'gear') {
      G.shots.push({ kind: 'bullet', x: mx + ca * 22, y: my + sa * 22, tgt: target, sp: 640, dmg: st.dmg * amb, pierce: false });
      SFX.shoot();
    } else if (t.type === 'bolt') {
      const TD = UNIT[target.type];
      G.shots.push({ kind: 'arrow', x: mx + ca * 22, y: my + sa * 22, tgt: target, sp: 780, dmg: st.dmg * amb * (isAir(target) || TD.big ? D.bigMul : 1), pierce: true });
      SFX.twang();
    } else if (t.type === 'bomb') {
      const lead = pathAt(target.d + UNIT[target.type].speed * (1 - target.slow) * 0.7, target.route);
      G.shots.push({ kind: 'bomb', x0: mx, y0: my - 10, x1: lead.x, y1: lead.y, t: 0, dur: 0.7, dmg: st.dmg * amb, r: D.splash, hit: st.hit });
      SFX.thump();
    } else if (t.type === 'net') {
      G.shots.push({ kind: 'net', x: mx + ca * 18, y: my + sa * 18, tgt: target, sp: 520, dmg: st.dmg * amb, pierce: true, r: D.splash, hit: st.hit });
      SFX.twang();
    }
  }
}
function updateShots(dt) {
  for (const s of G.shots) {
    if (s.kind === 'icicle') {
      s.t += dt;
      if (s.t >= s.dur) {
        s.done = true;
        const u = s.tgt;
        if (u && !u.dead && !u.phased) {
          hurt(u, s.dmg, true);
          if (!u.dead && u.snug) { u.iceT = 1; addText(u.x, u.y - UNIT[u.type].h - 16, '不怕冷！', '#ffe08a', 13); }
          else if (!u.dead) { u.sleep = Math.max(u.sleep || 0, s.frz); u.iceT = s.frz; addText(u.x, u.y - UNIT[u.type].h - 16, '凍住了！', '#bff0ff', 13); }
          burst(u.x, u.y - 30, 10, '#e8faff', 120, 3, 'star');
        }
      }
      continue;
    }
    if (s.kind === 'yarn') {                              // 毛線球沿著路往回滾
      s.d -= s.sp * dt; s.spin += dt * 9;
      const p = pathAt(Math.max(0, s.d), s.route); s.x = p.x; s.y = p.y;
      for (const u of G.units) {
        if (u.dead || u.phased || isAir(u) || s.ids.includes(u.id) || Math.abs(u.d - s.d) > 22 || (u.route !== s.route && u.d > 175)) continue;
        hurt(u, s.dmg, true); s.ids.push(u.id);
        if (!u.dead && !UNIT[u.type].steady) u.back = Math.max(u.back, s.push * (UNIT[u.type].big ? 0.5 : 1));
        burst(u.x, u.y - 20, 4, '#ff9fc8', 80, 3);
        if (s.ids.length >= s.hit) break;
      }
      if (s.d <= s.end || s.d <= 0 || s.ids.length >= s.hit) { s.done = true; burst(s.x, s.y - 16, 10, '#ffc0dc', 110, 3); }
      continue;
    }
    if (s.kind === 'comet') {
      s.t += dt;
      if (s.t >= s.dur) {
        s.done = true;
        const c = { x: s.x1, y: s.y1 };
        const hits = G.units.filter(u => !u.dead && !u.phased && dist2(u, c) <= s.r * s.r).sort((a, b) => dist2(a, c) - dist2(b, c)).slice(0, s.hit);
        for (const u of hits) hurt(u, s.dmg, true, 'star');
        burst(s.x1, s.y1 - 10, 20, '#ffb070', 190, 5, 'star');
        ring(s.x1, s.y1, s.r, '#ff9a5a', 0.4, 0.3);
        SFX.boom();
      }
      continue;
    }
    if (s.kind === 'bomb') {
      s.t += dt;
      if (s.t >= s.dur) {
        s.done = true;
        const r2 = s.r * s.r;
        const c = { x: s.x1, y: s.y1 };
        const hits = G.units.filter(u => !u.dead && !u.phased && !isAir(u) && dist2(u, c) <= r2).sort((a, b) => dist2(a, c) - dist2(b, c)).slice(0, s.hit);
        for (const u of hits) hurt(u, s.dmg, true);
        burst(s.x1, s.y1 - 10, 16, '#ffb03d', 170, 5);
        ring(s.x1, s.y1, s.r, '#ffb03d', 0.35, 0.3);
        SFX.boom();
      }
      continue;
    }
    const tp = s.tgt.dead ? s.last || { x: s.x, y: s.y } : unitAim(s.tgt);
    s.last = tp;
    const dx = tp.x - s.x, dy = tp.y - s.y, d = Math.hypot(dx, dy), step = s.sp * dt;
    s.ang = Math.atan2(dy, dx);
    if (d <= step + 6) {
      s.done = true;
      if (s.kind === 'net') {                                // 捕夢網：張開來，網住附近天上的夥伴
        const c = { x: s.tgt.x, y: s.tgt.y };
        const hits = G.units.filter(u => !u.dead && !u.phased && isAir(u) && dist2(u, c) <= s.r * s.r).sort((a, b) => dist2(a, c) - dist2(b, c)).slice(0, s.hit);
        for (const u of hits) { u.netT = 2; hurt(u, s.dmg, true); }
        ring(tp.x, tp.y, s.r * 0.7, '#ff9fd8', 0.35, 0.3);
        burst(tp.x, tp.y, 8, '#ffd0ec', 90, 3);
        continue;
      }
      if (!s.tgt.dead) hurt(s.tgt, s.dmg, s.pierce);
      burst(tp.x, tp.y, 3, s.kind === 'arrow' ? '#bff0ff' : '#ffe0a0', 60, 2.5);
    } else { s.x += dx / d * step; s.y += dy / d * step; }
  }
  G.shots = G.shots.filter(s => !s.done);
}

// ---------- 特效 ----------
function addText(x, y, s, color, size = 16, kind = '') { G.texts.push({ x, y, s, color, size, t: 0, dur: 1.1, kind }); }
function burst(x, y, n, color, sp = 120, size = 4, shape = 'dot') {
  if (G.parts.length > 700) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = sp * (0.3 + Math.random() * 0.7);
    G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * 0.3, life: 0.5 + Math.random() * 0.4, max: 0.9, size: size * (0.6 + Math.random() * 0.6), color, shape });
  }
}
function ring(x, y, r, color, dur = 0.45, from = 0.2) { G.rings.push({ x, y, r, color, t: 0, dur, from }); }
function updateFx(dt) {
  for (const p of G.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * (p.g == null ? 1 : p.g) * dt; p.vx *= 0.97; p.life -= dt; if (p.spin) { p.rot += p.spin * dt; if (p.g < 0.3) p.vx += Math.sin(p.life * 5 + p.rot) * 40 * dt; } }
  G.parts = G.parts.filter(p => p.life > 0);
  for (const r of G.rings) r.t += dt;
  G.rings = G.rings.filter(r => r.t < r.dur);
  if (G.stamps) { for (const s of G.stamps) s.t += dt; G.stamps = G.stamps.filter(s => s.t < s.dur); }
  for (const b of G.beams) b.t += dt;
  G.beams = G.beams.filter(b => b.t < b.dur);
  for (const b of G.bolts) b.t += dt;
  G.bolts = G.bolts.filter(b => b.t < 0.5);
  G.quake = Math.max(0, G.quake - dt);
  for (const x of G.texts) { x.t += dt; x.y -= 30 * dt; }
  G.texts = G.texts.filter(x => x.t < x.dur);
  if (G.flashAll) G.flashAll = Math.max(0, G.flashAll - dt);
  if (G.rewind.wave > 0) G.rewind.wave = Math.max(0, G.rewind.wave - dt);
  if (G.over) G.endT += dt;
}

// ============================================================
//  鐘錶匠（夢魘的 AI）：看你派什麼兵，就蓋什麼塔反制
// ============================================================
const AI_LINES = { clock: {
  bolt: ['天上飛的？發條弩炮，瞄準！', '飛龍？讓弩炮把你射下來！'],
  bomb: ['硬殼？鬧鐘炸彈專治硬殼！', '叮鈴鈴——炸彈鬧鐘響囉！'],
  sand: ['這麼大一隻……讓沙漏把你拖慢！'],
  pendulum: ['一大群小兵？鐘擺刀掃乾淨！'],
  swap: ['拆掉沒用的，換一座新的！'],
  bank: ['叮噹叮噹……你在存錢對吧？我全都聽到了！'],
  up: ['升級！齒輪轉得更快啦！', '再上緊一點發條……'],
  rod: ['又是落雷？我裝一根避雷針給你劈！', '轟隆隆？哼，避雷針會把雷吃掉！'],
  mirror: ['跑那麼快、還躲起來？破魔鏡，照一照！', '花俏的魔法，一照就破！'],
  anchor: ['想用星之門偷跑？重力錨，放下去！', '傳送？在我的鐘塔裡，誰也別想抄近路！'],
}, raven: {
  bolt: ['天上飛的？魚叉砲，瞄準！', '嘎嘎，飛龍？叉下來當晚餐！'],
  bomb: ['硬殼？海膽炸彈專治硬殼！', '刺刺的海膽，送你們一顆！'],
  sand: ['這麼大一隻……讓瞌睡燈籠哄你睡覺。'],
  pendulum: ['一大群小兵？海草鞭甩乾淨！'],
  rewinder: ['漩渦轉起來，把你們沖回去！'],
  horn: ['看得見又怎樣？霧笛，吹起來！', '嗚——讓霧把一切都藏起來。'],
  swap: ['拆掉沒用的，換一座新的。嘎。'],
  bank: ['嘎嘎……你在存糖晶對吧？我聞到亮晶晶的味道了！'],
  up: ['升級！嘎嘎！', '再亮一點、再兇一點……'],
  rod: ['嘎！打雷可怕？我插一根避雷針就不怕了！'],
  mirror: ['嘎嘎，月光鏡子照一照，你的魔法全部掉光光！'],
  anchor: ['想從門裡跳過去？船錨放下！嘎！'],
}, night: {
  bolt: ['巨大的東西？讓弩炮把它射穿。', '飛得再高，也逃不出我的惡夢。'],
  net: ['捕夢網，張開！天上的小東西，全部網起來。', '飛進網子裡來吧……做個好夢。'],
  eye: ['惡夢之眼，睜開！躲起來也沒用。', '幽靈？小精靈？我全都看得見。'],
  bomb: ['硬殼？炸開它。'],
  sand: ['慢慢走……慢慢睡著……'],
  pendulum: ['一大群小兵？掃乾淨。'],
  rewinder: ['回去吧。回到惡夢的起點。'],
  winder: ['轉快一點……再快一點……'],
  swap: ['沒用的塔，就讓它消失在夢裡。'],
  bank: ['呵呵……你在存糖晶？我在夢裡都聽得見。'],
  up: ['惡夢，變得更深了。', '再黑一點……'],
  rod: ['閃電……也只是另一場惡夢。避雷針，吃掉它。'],
  mirror: ['在鏡子前面，所有的魔法都會醒來……然後消失。'],
  anchor: ['星之門？在夢裡，沒有捷徑。'],
}, nox: {
  bolt: ['飛得再高，也逃不出虛空的引力。', '大傢伙？流星會把你砸碎。'],
  net: ['星屑之網，張開。天上的小光點，全部吞掉。'],
  eye: ['虛空之眼……躲在影子裡的，我都看得見。'],
  bomb: ['硬殼？虛空會把它壓碎。'],
  sand: ['在虛空裡，連時間都會變慢。'],
  pendulum: ['一大群？剛好讓虛空吃個飽。'],
  rewinder: ['回去吧。回到什麼都沒有的地方。'],
  winder: ['轉吧……讓虛空轉得更快。'],
  swap: ['沒用的東西，就讓它消失在虛空裡。'],
  bank: ['呵……我聽見糖晶的聲音。存得再多，也會被虛空吞掉。'],
  up: ['虛空，變得更深了。', '再暗一點……把星光全部吞掉。'],
  rod: ['雷電？虛空的避雷針，會把它全部吃掉。', '又是落雷。真是學不乖的小星星。'],
  mirror: ['魔法的光，在虛空之鏡前什麼都不是。'],
  anchor: ['想跳過我的路？虛空的重力，會把你拉回來。'],
  hole: ['一大群？黑洞，把他們全部吸過來。', '擠在一起吧……讓炸彈一次收拾乾淨。'],
}, shade: {
  bolt: ['飛那麼高？我也會飛喔，跟你的影子一起！', '大傢伙的影子好大，好好瞄準！'],
  net: ['天上的小光點，網子張開囉！'],
  eye: ['躲在影子裡？那裡可是我的家。'],
  bomb: ['硬殼？轟的一聲就裂開了！'],
  sand: ['慢一點嘛，等等你的影子呀。'],
  pendulum: ['一大群一起走？剛好一起掃掉！'],
  rewinder: ['回去回去！回到我後面來！'],
  winder: ['轉快一點、再快一點！'],
  comet: ['彗星砲，準備！看到紅圈圈了嗎？', '擠在一起的話，彗星最喜歡了！'],
  swap: ['這個不好玩了，換一個！'],
  bank: ['嘻嘻，我聽到糖晶叮叮噹噹的聲音了。'],
  up: ['我的塔也長大了！', '影子，變得更濃了！'],
  rod: ['又是落雷？我早就看你用過好多次了！'],
  mirror: ['加速、星霧……照一下就沒了喔！'],
  anchor: ['想用星之門跳過去？才不讓你跳！'],
}, yuki: {
  bolt: ['飛得那麼高，會凍成冰棒喔。', '好大的傢伙……弩炮，瞄準！'],
  net: ['天上的小鳥，網子張開了。'],
  eye: ['躲起來也沒用，雪地上都是腳印。'],
  bomb: ['硬殼？雪球炸彈砸下去！'],
  sand: ['慢慢走吧，雪地本來就很滑。'],
  pendulum: ['一大群？冰柱掃過去！'],
  rewinder: ['滑回去、滑回去！'],
  winder: ['冰車轉快一點！'],
  icicle: ['冰柱塔！跑最前面的，先凍起來。', '凍住你，雪人們就安全了。'],
  comet: ['冰彗星，砸下去！'],
  swap: ['這座塔不夠冷，換掉。'],
  bank: ['我聽得到……糖晶在口袋裡叮叮響。'],
  up: ['冰，變得更厚了。', '雪，下得更大了！'],
  rod: ['落雷會把雪牆劈碎……那就把雷引走！'],
  mirror: ['加速？在冰鏡前面什麼都沒用。'],
  anchor: ['想跳過雪牆？重力把你拉下來！'],
}, cat: {
  bolt: ['會飛的？喵！最喜歡抓鳥了！', '大隻的，貓爪弩炮瞄準喵！'],
  net: ['毛線網～天上的抓起來喵！'],
  eye: ['貓咪的眼睛，在黑暗裡看得最清楚喵。'],
  bomb: ['硬殼？用力拍下去喵！'],
  sand: ['慢慢走～貓咪最喜歡慢吞吞的老鼠了。'],
  pendulum: ['一大群？逗貓棒掃過去喵！'],
  rewinder: ['回去回去，喵～'],
  winder: ['轉快一點喵！'],
  yarn: ['毛線球滾過去喵！一整排撞回去！', '排成一條？毛線球最喜歡了喵！'],
  icicle: ['冰柱借我用一下喵。'],
  comet: ['星星砸下去喵！'],
  swap: ['這個玩膩了，換一個喵。'],
  bank: ['喵？我聽到糖晶叮叮噹噹的聲音。'],
  up: ['塔變大了喵！', '月光更亮了喵～'],
  rod: ['又是落雷？嚇到貓咪了啦！'],
  mirror: ['魔法？照一下就沒了喵。'],
  anchor: ['想跳過去？貓咪最會撲了喵！'],
} };
function aiSay(key, force) {
  const A = G.ai;
  if (!force && G.t - A.lastSay < 10) return;
  const list = AI_LINES[CH.foe][key];
  if (!list) return;
  A.lastSay = G.t;
  say(CH.foe, list[(A.said[key] = (A.said[key] || 0) + 1) % list.length], 3.6);
}
function aiUpdate(dt) {
  const A = G.ai;
  A.incomeT -= dt;
  if (A.incomeT <= 0) { A.incomeT += INCOME_IV; A.tick++; const inc = (BAL.aiBase + BAL.aiGrow * A.tick) * DIFF[G.diff].ai * LV.ai * (G.endless ? G.endless.aim : 1); A.gold += inc; G.stats.aiEarn += inc; }
  const k = Math.exp(-dt * Math.LN2 / 25);
  for (const key in A.threat) A.threat[key] *= k;
  const ku = Math.exp(-dt * Math.LN2 / 30);
  for (let r = 0; r < A.routeUse.length; r++) A.routeUse[r] = Math.max(0.5, A.routeUse[r] * ku);
  A.think -= dt; A.swapT = Math.max(0, (A.swapT || 0) - dt);
  const E = G.endless;
  if (E && A.gold > 400 && G.towers.length >= SLOTS.length && G.towers.every(t => t.lv >= 3 && !(t.build > 0))) {   // 無盡挑戰：塔都滿級了，多的金幣拿去鍛造
    const k = A.gold - 250; A.gold = 250; E.forge += k;
    E.tdm = Math.pow(1.15, E.cores) * (1 + E.forge / 2500);
    if (E.forge >= (E.forgeSaid || 0) + 2500) { E.forgeSaid = E.forge; say(CH.foe, '金幣多到用不完……那就拿來把塔鍛造得更強！', 3); addText(CORE.x - 80, CORE.y - 160, '塔被鍛造了！傷害 ×' + E.tdm.toFixed(1), '#ffb0b0', 18); }
  }
  if (A.think <= 0) { A.think = 1.2; aiThink(); }
}
function towerWorth(t) { return TOWER[t.type].cost + (t.lv > 1 ? upCost(t.type, 1) : 0) + (t.lv > 2 ? upCost(t.type, 2) : 0); }
// 這座塔在這個空地能打到多長的路：常有夥伴走的那條路算比較重
function coverLen(slot, type) {
  const c = COVER[slot][type];
  if (c.by.length < 2) return c.len;
  const use = G.ai.routeUse, mx = Math.max(...use);
  return c.by.reduce((a, l, r) => a + l * (0.3 + 0.7 * use[r] / mx), 0);
}
function pickSlot(type, empty) {
  let best = empty[0], bs = -1;
  const late = type === 'bolt' || type === 'bomb' || type === 'rewinder' || type === 'net' || type === 'comet' ? 0.9 : 0.5;
  for (const i of empty) {
    let s;
    if (type === 'winder' || type === 'rod') {             // 上鍊塔、避雷針：蓋在塔最多的地方
      const r = TOWER[type].range;
      s = 1 + G.towers.reduce((a, t) => a + (dist2(t, SLOTS[i]) <= r * r ? t.lv : 0), 0);
    } else if (type === 'horn') {                          // 霧笛：蓋在「沒有霧的塔」最多的地方
      const r = TOWER.horn.range;
      s = 1 + G.towers.reduce((a, t) => a + (dist2(t, SLOTS[i]) <= r * r && t.type !== 'horn' ? t.lv * (t.fog ? 0.25 : 1) : 0), 0);
    } else s = coverLen(i, type) * (0.6 + late * COVER[i][type].prog) * (FOG.length && fogAt(SLOTS[i]) ? 1.15 : 1);
    s *= 0.9 + Math.random() * 0.2;
    if (s > bs) { bs = s; best = i; }
  }
  return best;
}
function aiBuild(slot, type, counter, line) {
  G.ai.gold -= TOWER[type].cost;
  addTower(slot, type, false);
  G.ai.built++;
  if (counter) aiSay(line || type, !G.ai.said[line || type]);
  const HOW = { rod: '對手蓋了避雷針！落雷會被它吸走。先用冰霜新星把避雷針凍住，再打雷咕！',
                mirror: '那是破魔鏡！它會解除加速、星霧和號角。等它閃完一下再施法，或用落雷讓它停擺咕！',
                anchor: '重力錨的紫色圈圈裡，星之門傳不過去、加速也沒效。在圈圈外面開門咕！',
                hole: '黑洞塔會把夥伴吸成一團，再讓炸彈一起炸！用冰霜新星凍住它，或讓鏡盾騎士保護大家咕！',
                comet: '彗星砲會先在地上畫紅圈！用加速術衝出圈圈、護盾擋住，或不要讓夥伴擠成一團咕！',
                icicle: '冰柱塔會凍住跑最前面的夥伴！讓血厚的夥伴走最前面，或用冰霜新星先凍住它咕！',
                yarn: '毛線球塔會把一整排夥伴撞回去！派飛的夥伴，或分兩條路、別排成一長條咕！' };
  if (HOW[type]) tip('c_' + type, 'owl', HOW[type]);
}
function aiUpgrade(t) {
  G.ai.gold -= upCost(t.type, t.lv);
  t.lv++; t.build = 1.5; t.buildMax = 1.5; t.upgrading = true;
  aiSay('up', false);
}
// 依威脅算出各種反制塔「需要的總等級」（一座三級塔 = 3）
function aiNeeds() {
  const th = G.ai.threat;
  let airOn = 0, bigOn = 0, armorOn = 0, swarmOn = 0, phaseOn = 0, healOn = 0;
  for (const u of G.units) {
    const D = UNIT[u.type];
    if (D.decoy) continue;
    if (isAir(u)) airOn++; else if (D.big) { bigOn++; if (D.armor) armorOn++; } else if (D.armor) armorOn++; else swarmOn++;
    if (D.phase) phaseOn++; if (D.heal) healOn++;
  }
  const air = th.air + airOn * 0.8, big = th.big + bigOn * 0.6, armor = th.armor + armorOn * 0.3, swarm = th.swarm + swarmOn * 0.2;
  const need = {
    bolt: Math.max(air > 0.3 ? 2 + air * 1.6 : 0, big > 0.5 ? big * 1.3 : 0),
    bomb: armor > 1 ? 1 + armor * 0.5 : 0,
    sand: big > 0.8 ? Math.min(4, 1 + big * 0.4) : 0,
    pendulum: swarm > 4 ? 1 + swarm / 6 : 0,
  };
  // 第十一章：天上的用捕夢網（弩炮就專心打大隻的），幽靈和小精靈用惡夢之眼
  if (LV.towers.includes('net')) {
    need.net = air > 0.3 ? 1.5 + air * 1.3 : 0;
    need.bolt = Math.max(air > 0.3 ? 1 + air * 0.5 : 0, big > 0.5 ? big * 1.3 : 0);
  }
  if (LV.towers.includes('eye')) { const v = th.phase + th.heal + (phaseOn + healOn) * 0.5; need.eye = v > 0.8 ? Math.min(4, 1 + v * 0.6) : 0; }
  // 新塔：被打穿就蓋倒帶鐘；塔常被凍住就蓋上鍊塔
  if (LV.towers.includes('rewinder')) need.rewinder = th.leak > 1.5 ? Math.min(6, 1 + th.leak * 0.5) : 0;
  if (LV.towers.includes('hole')) {                    // 一大群夥伴：黑洞把他們吸成一團（要先有範圍攻擊的塔才划算）
    const splash = G.towers.filter(t => t.type === 'pendulum' || t.type === 'bomb').length;
    need.hole = swarm > 4 && splash >= 2 ? Math.min(2, 0.6 + swarm / 12) : 0;
  }
  if (LV.towers.includes('comet')) need.comet = swarm > 3 || air > 1.5 ? Math.min(4, 1 + swarm / 8 + air * 0.4) : 0;   // 擠成一團、天上飛的：彗星一起砸
  if (LV.towers.includes('icicle')) need.icicle = big > 0.5 || swarm > 3 ? Math.min(4, 1 + big * 0.5 + swarm / 10) : 0;   // 冰柱：凍住跑最前面的
  if (LV.towers.includes('yarn')) need.yarn = th.leak > 1 || swarm > 3 ? Math.min(4, 1 + th.leak * 0.3 + swarm / 10) : 0;    // 毛線球：一整排撞回去
  if (LV.towers.includes('winder')) need.winder = th.jam > 2 ? Math.min(6, 1 + th.jam * 0.4) : 0;
  // 反制塔：看到維維一直用新魔法，就蓋專門對付的塔（第一關不會）
  if (G.level >= 1) {
    const k = LV.ch === 12 ? 0.8 : LV.ch === 13 ? 1.1 : 1.5;   // 第十二章：諾克斯一看到新魔法就反制
    need.rod = th.zap > k ? Math.min(3, 0.8 + th.zap * 0.5) : 0;
    need.mirror = th.buff > k ? Math.min(3, 0.8 + th.buff * 0.5) : 0;
    need.anchor = th.port > k ? Math.min(3, 0.8 + th.port * 0.5) : 0;
  }
  // 咕咕一直來照：渡鴉就蓋霧笛，把塔重新藏起來
  if (LV.towers.includes('horn')) need.horn = th.scout > 1.2 ? Math.min(5, 1 + th.scout * 0.5) : 0;
  // 夢魘聽得到金幣聲：大型兵快解鎖時，你存了很多錢，他就先準備弩炮
  const bank = G.gold;
  let hoard = 0;
  if (G.min >= UNIT.dragon.unlock - 8) hoard = bank / UNIT.dragon.cost * 1.5;
  else if (G.min >= UNIT.giant.unlock - 5) hoard = bank / UNIT.giant.cost * 0.8;
  if (hoard > 1.5) {
    need.bolt = Math.max(need.bolt, Math.min(9, hoard));
    if (!G.ai.said.bank) aiSay('bank', true);
  }
  return need;
}
const AI_PRIO = { icicle: 1, yarn: 1, comet: 1, hole: 0.8, bolt: 1.3, bomb: 1, pendulum: 0.9, sand: 0.7, rewinder: 0.9, winder: 0.8, horn: 0.8, net: 1.25, eye: 0.9, rod: 1.1, mirror: 1.1, anchor: 1.1 };
function aiThink() {
  const A = G.ai;
  if (G.towers.some(t => t.build > 0)) return;          // 一次只蓋一座
  const have = Object.fromEntries(TOWER_TYPES.map(k => [k, 0]));
  for (const t of G.towers) have[t.type] += t.lv;
  const need = aiNeeds();
  let want = null, wd = 0.5;
  for (const k in need) {
    const d = (need[k] - have[k]) * AI_PRIO[k];
    if (d > wd) { wd = d; want = k; }
  }
  const empty = SLOTS.map((s, i) => i).filter(i => !G.towers.some(t => t.slot === i));
  if (want) {
    const own = G.towers.filter(t => t.type === want);
    const mine = own.filter(t => t.lv < 3).sort((a, b) => a.lv - b.lv);
    if (empty.length && (own.length < 2 || !mine.length)) {   // 先多蓋一座，讓路上更多地方打得到
      if (A.gold >= TOWER[want].cost) aiBuild(pickSlot(want, empty), want, true);
      return;                                                 // 存錢蓋反制塔
    }
    if (mine.length) {
      if (A.gold >= upCost(want, mine[0].lv)) aiUpgrade(mine[0]);
      return;
    }
    if (A.swapT > 0) return;
    // 沒有空地、反制塔也都滿級：拆掉一座現在用不到的塔來換
    const victim = G.towers.filter(t => t.type !== want && have[t.type] - t.lv >= (need[t.type] || 0))
                           .sort((a, b) => towerWorth(a) - towerWorth(b))[0];
    const refund = victim ? Math.round(towerWorth(victim) * 0.5) : 0;
    if (victim && A.gold + refund >= TOWER[want].cost) {
      A.gold += refund; A.swapT = 15;
      G.towers.splice(G.towers.indexOf(victim), 1);
      burst(victim.x, victim.y - 30, 14, '#c9a46a', 140, 5);
      aiBuild(victim.slot, want, true, 'swap');
    }
    return;
  }
  if (empty.length) {                                      // 沒有特別要反制的：先把空地蓋滿
    let type = 'gear';
    if (have.gear >= 3) type = A.threat.swarm > 3 && have.pendulum < 3 ? 'pendulum' : have.bomb < 2 ? 'bomb' : 'gear';
    if (A.gold >= TOWER[type].cost) aiBuild(pickSlot(type, empty), type, false);
    return;
  }
  let best = null, bs = 0;
  for (const t of G.towers) {
    if (t.lv >= 3) continue;
    const c = upCost(t.type, t.lv);
    if (A.gold < c) continue;
    const s = (t.type === 'winder' || t.type === 'horn' ? 160 : coverLen(t.slot, t.type) + 40) * (1 + (need[t.type] || 0) * 0.3) / c;
    if (s > bs) { bs = s; best = t; }
  }
  if (best) aiUpgrade(best);
}

// ---------- 夢魘的技能：時間倒轉 ----------
function rewindUpdate() {
  const r = G.rewind;
  if (!r.list.length) return;
  const at = r.list[0];
  if (!r.warned && G.min >= at - 2.5) { r.warned = true; say(CH.foe, CH.n === 10 ? '夜潮，漲起來！把他們沖回去！' : CH.n === 11 ? '回去吧……回到惡夢的起點！' : CH.n === 12 ? '虛空的潮水，把他們捲回去！' : CH.n === 13 ? '影子們，把他們拉回來！' : CH.n === 14 ? '雪崩囉！通通滑回去！' : CH.n === 15 ? '喵～倒退嚕，回去回去！' : '夢魘大人，請倒轉時間！', 3.2); SFX.warn(); }
  if (G.min >= at) {
    r.list.shift(); r.warned = false; r.wave = 1.2;
    for (const u of G.units) if (!UNIT[u.type].steady) { u.back = 100; burst(u.x, u.y - 20, 4, '#c9a0ff', 80, 4); }
    SFX.rewind();
  }
}

// ---------- 發條工坊：輸送帶一下往前、一下倒轉 ----------
function beltUpdate(dt) {
  const b = G.belt;
  if (!b) return;
  b.t -= dt; b.flip = Math.max(0, b.flip - dt);
  if (!b.warned && b.t <= 2.5) {
    b.warned = true;
    if (b.dir > 0) { say(CH.n === 15 ? 'cat' : 'clock', CH.n === 15 ? '喵——牛奶河，倒著流！' : '輸送帶，倒轉！', 2.6); SFX.warn(); }
  }
  if (b.t <= 0) {
    b.dir = -b.dir; b.warned = false; b.flip = 1;
    b.t = b.dir > 0 ? 16 : 9;
    SFX.rewind();
  }
}

// ---------- 鐘面頂樓：鐘錶匠的技能 ----------
function bossUpdate(dt) {
  const B = G.boss;
  if (!B) return;
  B.shield = Math.max(0, B.shield - dt);
  if (B.kind === 'raven') return ravenUpdate(B, dt);
  if (B.kind === 'night') return nightUpdate(B, dt);
  if (B.kind === 'nox') return noxUpdate(B, dt);
  if (B.kind === 'shade' || B.kind === 'yuki') return;   // 小影、雪姬的招式都在場地機關裡
  if (B.kind === 'cat') return catUpdate(B, dt);                       // 小影的招式都在流星雨和影子魔法裡
  if (B.wind > 0) { B.wind -= dt; return; }
  B.windT -= dt;
  if (!B.warned && B.windT <= 2.5) { B.warned = true; say('clock', '上緊發條！全部的塔，加速！', 2.6); SFX.warn(); }
  if (B.windT <= 0) {
    B.wind = 6; B.windT = 34; B.warned = false;
    for (const t of G.towers) ring(t.x, t.y - 30, 46, '#ffb03d', 0.5, 0.2);
    SFX.wind();
  }
}

// ---------- 渡鴉渡口：黑羽風暴，所有的塔都藏起來偷襲 ----------
function ravenUpdate(B, dt) {
  if (B.storm > 0) { B.storm -= dt; return; }
  B.stormT -= dt;
  if (!B.warned && B.stormT <= 2.5) { B.warned = true; say('raven', '黑羽，遮住天空！', 2.6); SFX.warn(); }
  if (B.stormT <= 0) { B.storm = 7; B.stormT = 30; B.warned = false; SFX.storm(); }
}

// ---------- 夢魘之心：封印維維的魔法 ----------
function nightUpdate(B, dt) {
  B.sealT -= dt;
  if (!B.warned && B.sealT <= 2.5) { B.warned = true; say('night', '封印吧，小小的星光！', 2.6); SFX.warn(); }
  if (B.sealT <= 0) {
    B.sealT = 32; B.warned = false; G.seal = 6;
    if (typeof aim !== 'undefined' && aim && aim !== 'owl') aim = null;
    addText(VIVI.x + 30, VIVI.y - 130, '魔法被封印了！', '#e0b8ff', 20);
    SFX.storm();
  }
}

// ---------- 虛空之門：虛空之手，把跑最前面的 3 隻夥伴抓回起點 ----------
const HAND_WARN = 3;
function handTargets() {
  return G.units.filter(u => !u.dead && !u.phased && !(u.rew > 0) && u.d > 160)
    .sort((a, b) => b.d / routeLen(b.route) - a.d / routeLen(a.route)).slice(0, G.diff === 'easy' ? 2 : 3);
}
function noxUpdate(B, dt) {
  if (B.hand) {
    const H = B.hand;
    H.t -= dt;
    if (H.t <= 0) {
      let n = 0;
      for (const id of H.ids) {
        const u = G.units.find(o => o.id === id);
        if (!u || u.dead) continue;
        u.grab = 0;
        if (u.phased || u.mistT > 0) { addText(u.x, u.y - 50, '抓不到！', '#bfe8ff', 13); continue; }
        if (u.warded) { addText(u.x, u.y - 50, '鏡盾擋住了！', '#bfe8ff', 13); continue; }
        if (u.shield > 0) { u.shield = 0; addText(u.x, u.y - 50, '護盾擋住了！', '#c9a8ff', 13); continue; }
        burst(u.x, u.y - 24, 12, '#7a5cff', 170, 4, 'star');
        u.d = 30 + Math.random() * 30; u.back = 0;
        const p = pathAt(u.d, u.route); u.x = p.x - p.dy * u.lane; u.y = p.y + p.dx * u.lane * 0.7;
        burst(u.x, u.y - 24, 10, '#bfa8ff', 140, 4, 'star');
        n++;
      }
      if (n) { addText(CORE.x - 40, CORE.y - 150, '虛空之手抓回了 ' + n + ' 隻！', '#c9b0ff', 18); SFX.rewind(); }
      B.hand = null;
    }
    return;
  }
  B.handT -= dt;
  if (B.handT <= HAND_WARN) {
    const list = handTargets();
    B.handT = 32;
    if (!list.length) { B.handT = 6; return; }
    for (const u of list) u.grab = HAND_WARN;
    B.hand = { ids: list.map(u => u.id), t: HAND_WARN };
    say('nox', '虛空之手……回到起點去吧！', 2.6); SFX.warn();
    if (!G.tips.hand) { G.tips.hand = 1; say('owl', '被紫色的手盯上了！用魔法護盾或星霧罩住他們，就抓不走咕！', 4.5); }
  }
}

// ---------- 第十二章：虛空吸魔（警告 3 秒後，吸走維維一大半的魔力） ----------
const DRAIN_WARN = 3, DRAIN_K = 0.6;
function drainUpdate(dt) {
  const D = G.drain;
  if (!D) return;
  D.fx = Math.max(0, D.fx - dt);
  D.t -= dt;
  if (!D.warned && D.t <= DRAIN_WARN) {
    D.warned = true; SFX.warn();
    say('nox', '虛空，吞掉那小小的魔力吧！', 2.6);
    if (!G.tips.drain) { G.tips.drain = 1; say('owl', '虛空吸魔要來了！三秒內把魔力用掉，就不會被吸走咕！', 4.5); }
  }
  if (D.t <= 0) {
    D.t = D.iv; D.warned = false; D.fx = 1.2;
    const take = Math.floor(G.mp * DRAIN_K);
    D.took = take;
    if (take > 0) {
      G.mp -= take;
      const gold = Math.round(take * 0.8);
      G.ai.gold += gold; G.stats.aiEarn += gold;
      addText(VIVI.x + 30, VIVI.y - 130, '魔力被吸走了 -' + take, '#c9b0ff', 20);
    } else addText(VIVI.x + 30, VIVI.y - 130, '沒有魔力可以吸！', '#ffe46b', 18);
    burst(VIVI.x, VIVI.y - 60, 14, '#7a5cff', 160, 4, 'star');
    SFX.storm();
  }
}

// ---------- 第十三章：流星雨（紅圈警告後砸下來：夥伴受傷，塔也會停擺） ----------
const METEOR_WARN = 2.5, METEOR_R = 66;
function meteorUpdate(dt) {
  const M = G.meteor;
  if (!M) return;
  M.t -= dt;
  if (M.t <= 0) {
    M.t = M.iv;
    const n = G.diff === 'easy' ? 3 : 4, spots = [];
    const far = p => spots.every(s => dist2(s, p) > (METEOR_R * 1.6) ** 2);
    // 一半砸在跑最前面的夥伴前面，一半砸在塔上
    const front = G.units.filter(u => !u.dead && u.d > 120).sort((a, b) => b.d / routeLen(b.route) - a.d / routeLen(a.route));
    for (const u of front) {
      if (spots.length >= Math.ceil(n / 2)) break;
      const p = pathAt(u.d + UNIT[u.type].speed * METEOR_WARN * 0.7, u.route);
      if (far(p)) spots.push({ x: p.x, y: p.y });
    }
    const tw = G.towers.filter(t => t.build <= 0).sort(() => Math.random() - 0.5);
    for (const t of tw) { if (spots.length >= n) break; const p = { x: t.x + (Math.random() - 0.5) * 30, y: t.y + (Math.random() - 0.5) * 20 }; if (far(p)) spots.push(p); }
    while (spots.length < n) { const r = Math.floor(Math.random() * ROUTES.length), p = pathAt(routeLen(r) * (0.2 + Math.random() * 0.7), r); spots.push({ x: p.x, y: p.y }); }
    for (const s of spots) M.list.push({ x: s.x, y: s.y, t: METEOR_WARN + Math.random() * 0.4, boom: 0 });
    if (!G.tips.meteor) { G.tips.meteor = 1; say('owl', '流星雨要來了！紅圈圈裡的夥伴會受傷，被砸到的塔也會停擺。趁機衝過去咕！', 4.5); }
    SFX.warn();
  }
  for (const m of M.list) {
    if (m.boom > 0) { m.boom -= dt; continue; }
    m.t -= dt;
    if (m.t <= 0) {
      m.boom = 0.6;
      let hitU = 0, hitT = 0;
      for (const u of G.units) {
        if (u.dead || dist2(u, m) > METEOR_R * METEOR_R) continue;
        hurt(u, 45 + u.max * 0.1, true, 'star'); hitU++;
      }
      for (const t of G.towers) if (dist2(t, m) <= (METEOR_R + 12) ** 2 && t.build <= 0) { jamTower(t, 3.5, 'meteor'); hitT++; }
      burst(m.x, m.y - 10, 18, '#ffd08a', 200, 5, 'star');
      ring(m.x, m.y, METEOR_R, '#ffb070', 0.45, 0.25);
      G.quake = Math.max(G.quake, 0.25);
      SFX.boom();
    }
  }
  M.list = M.list.filter(m => m.t > 0 || m.boom > 0);
}

// ---------- 第十四章：雪牆（擋住地上的夥伴，要敲破才過得去） ----------
function hitWalls(x, y, r, dmg) {
  if (!G.walls) return;
  for (const w of G.walls.list) if (w.hp > 0 && dist2(w, { x, y }) <= (r + 30) * (r + 30)) { w.hp -= dmg; w.hitT = 0.2; burst(w.x, w.y - 30, 8, '#e8f6ff', 120, 4); }
}
function wallUpdate(dt) {
  const Wl = G.walls;
  if (!Wl) return;
  Wl.t -= dt;
  if (Wl.t <= 0) {
    Wl.t = Wl.iv;
    const n = G.boss && G.boss.kind === 'yuki' && G.boss.phases.length < 2 ? 2 : 1, used = [];
    const front = G.units.filter(u => !u.dead && !isAir(u) && !UNIT[u.type].decoy).sort((a, b) => b.d / routeLen(b.route) - a.d / routeLen(a.route));
    for (let k = 0; k < n; k++) {
      const u = front.find(o => !used.includes(o.route));
      const r = u ? u.route : G.route, len = routeLen(r);
      let d = u ? u.d + 150 : len * (0.35 + Math.random() * 0.35);
      d = Math.max(220, Math.min(len - 100, d));
      if (Wl.list.some(w => w.route === r && Math.abs(w.d - d) < 140)) continue;
      used.push(r);
      const p = pathAt(d, r), hp = Math.round((220 + G.min * 1.4) * DIFF[G.diff].ai / 0.9);
      Wl.list.push({ route: r, d, x: p.x, y: p.y, dx: p.dx, dy: p.dy, hp, max: hp, rise: 0.9, t: 16, hitT: 0 });
      burst(p.x, p.y - 20, 14, '#e8f6ff', 140, 4, 'star');
    }
    if (used.length) {
      say('yuki', Math.random() < 0.5 ? '雪牆，長出來！' : '不准再往前走了！', 2.4);
      if (!G.tips.wall) { G.tips.wall = 1; say('owl', '雪牆擋住路了！地上的夥伴要敲破它，巨人和攻城槌敲最快。落雷、大地震、炸彈哥布林也打得壞咕！', 5); }
      SFX.build();
    }
  }
  for (const w of Wl.list) {
    w.rise = Math.max(0, w.rise - dt); w.t -= dt; w.hitT = Math.max(0, w.hitT - dt);
    if (w.hp <= 0 && !w.broken) { w.broken = true; addText(w.x, w.y - 70, '雪牆碎了！', '#e8f6ff', 16); burst(w.x, w.y - 30, 24, '#ffffff', 200, 5, 'star'); SFX.pop(); }
    else if (w.t <= 0 && !w.broken) { w.broken = true; burst(w.x, w.y - 20, 10, '#bfe8ff', 80, 3); }
  }
  Wl.list = Wl.list.filter(w => !w.broken);
}
// ---------- 第十四章：暴風雪（6 秒內夥伴走很慢，加速術不怕） ----------
const BLIZ_T = 6;
function blizUpdate(dt) {
  const B = G.bliz;
  if (!B) return;
  if (B.on > 0) { B.on -= dt; return; }
  B.t -= dt;
  if (!B.warned && B.t <= 3) {
    B.warned = true;
    say('yuki', '呼——暴風雪，吹起來吧！', 2.6); SFX.warn();
    if (!G.tips.bliz) { G.tips.bliz = 1; say('owl', '暴風雪要來了！夥伴會走得很慢，天上飛的更慢。用加速術就不怕風雪咕！', 4.5); }
  }
  if (B.t <= 0) { B.on = BLIZ_T; B.t = B.iv; B.warned = false; SFX.storm(); }
}
// ---------- 第十五章：月蝕（8 秒內塔躲進黑暗、會偷襲；咕咕照得亮） ----------
const ECL_T = 8;
function eclipseUpdate(dt) {
  const E = G.ecl;
  if (!E) return;
  if (E.on > 0) { E.on -= dt; if (E.on <= 0) addText(640, 140, '月亮回來了！', '#fff0b8', 20); return; }
  E.t -= dt;
  if (!E.warned && E.t <= 3) {
    E.warned = true;
    say('cat', '喵～月亮，先躲起來一下吧……', 2.6); SFX.warn();
    if (!G.tips.ecl) { G.tips.ecl = 1; say('owl', '月蝕要來了！天黑以後塔會看不見、還會偷襲。按 G 讓我飛過去照亮咕！', 4.5); }
  }
  if (E.t <= 0) { E.on = ECL_T; E.t = E.iv; E.warned = false; SFX.storm(); }
}
// ---------- 第十五章頭目：月貓王的貓掌，把一群夥伴撥回去 ----------
const PAW_WARN = 2.5, PAW_R = 110;
function catUpdate(B, dt) {
  if (B.fx) { B.fx.t -= dt; if (B.fx.t <= 0) B.fx = null; }
  if (B.help) {
    B.help.t -= dt;
    if (B.help.t <= 0) {
      const y = B.help.who === 'yuki';
      say(B.help.who, y ? '這次換我了！大家的塔，冷靜一下！' : '維維，我來幫忙了！影子們，纏住那些塔！', 3.2);
      for (const t of G.towers) jamTower(t, y ? 3.5 : 3, 'star');
      G.friend = { who: B.help.who, t: 2.5 };
      burst(640, 300, 30, y ? '#bfe8ff' : '#a98bff', 260, 5, 'star');
      B.help = null;
    }
  }
  if (G.friend) { G.friend.t -= dt; if (G.friend.t <= 0) G.friend = null; }
  if (B.paw) {
    B.paw.t -= dt;
    if (B.paw.t <= 0) {
      const P = B.paw; B.paw = null; B.pawT = B.pawIv;
      let n = 0, warded = 0;
      for (const u of G.units) {
        if (u.dead || dist2(u, P) > PAW_R * PAW_R) continue;
        if (u.warded) { warded++; continue; }
        if (u.phased || u.mistT > 0) continue;
        if (UNIT[u.type].steady) { if (!UNIT[u.type].decoy) addText(u.x, u.y - UNIT[u.type].h - 14, '站得好穩！', '#ffd0f0', 13); continue; }
        u.back = Math.max(u.back, UNIT[u.type].big ? 110 : 170); n++;
      }
      if (warded) addText(P.x, P.y - 100, '鏡盾擋住了貓掌！', '#bfe8ff', 14);
      addText(P.x, P.y - 80, n ? '喵！撥回去！' : '撥空了喵……', '#ffd0f0', 18);
      B.fx = { x: P.x, y: P.y, t: 0.6 };
      G.quake = Math.max(G.quake, 0.3);
      SFX.punch();
    }
    return;
  }
  B.pawT -= dt;
  if (B.pawT > 0) return;
  const p = mimicSpot();
  if (!p) { B.pawT = 4; return; }
  B.paw = { x: p.x, y: p.y, t: PAW_WARN };
  say('cat', '喵嗚——貓貓拳！', 2.2); SFX.warn();
  if (!G.tips.paw) { G.tips.paw = 1; say('owl', '粉紅色的貓掌印要拍下來了！用加速術衝出去，或用星霧隱身躲起來咕！', 4.5); }
}
// 月貓王張開護盾時，被維維救過的朋友們趕來幫忙
function catHelp(B) {
  if (B.phases.length) {
    say('cat', '月光護盾！喵～還有星星雨，通通掉下來！', 3.2);
    G.meteor = { t: 8, iv: 26, list: [] };
    B.help = { who: 'shade', t: 1.6 };
  } else {
    say('cat', '喵嗚嗚！月亮是我的！誰都不准搶！', 3.2);
    B.pawIv = 16; B.pawT = Math.min(B.pawT, 8);
    B.help = { who: 'yuki', t: 1.6 };
  }
}

// 維維的流星雨魔法：落地時讓塔停擺
function pmetUpdate(dt) {
  for (const m of G.pmet) {
    if (m.boom > 0) { m.boom -= dt; continue; }
    m.t -= dt;
    if (m.t > 0) continue;
    m.boom = 0.5;
    const t = m.tgt;
    if (t && G.towers.includes(t)) {
      if (t.build > 0 && !t.upgrading) { t.build += 3; t.buildMax += 3; addText(t.x, t.y - 74, '工程延誤！', '#ffb070', 16); }
      else jamTower(t, 5, 'star_m');
    }
    hitWalls(m.x, m.y, 60, 260);
    burst(m.x, m.y - 20, 18, '#ffd08a', 200, 5, 'star');
    ring(m.x, m.y, 50, '#ffb070', 0.4, 0.25);
    G.quake = Math.max(G.quake, 0.2);
    SFX.boom();
  }
  G.pmet = G.pmet.filter(m => m.t > 0 || m.boom > 0);
}

// ---------- 第十三章：影子魔法（小影模仿維維「最後一次」用的魔法，反過來用） ----------
const MIMIC_WARN = 3, MIMIC_R = 120;
const SHADE_FX = {
  frost: ['freeze', '影子冰霜'], starlock: ['freeze', '影子鎖鏈'], thunder: ['freeze', '影子落雷'],
  quake: ['slow', '影子地震'], mist: ['slow', '影子迷霧'],
  haste: ['back', '影子倒退'], portal: ['back', '影子之門'],
  shield: ['tower', '影子護盾'], rally: ['tower', '影子號角'], heal: ['tower', '影子治癒'],
  siphon: ['gold', '影子吸金'], clone: ['back', '影子分身'], meteor: ['freeze', '影子流星'],
  thaw: ['slow', '影子寒風'], decoy: ['freeze', '影子冰晶'], moon: ['tower', '影子月光'], bubble: ['back', '影子泡泡'],
};
const SHADE_WHAT = { freeze: '夥伴被凍住', slow: '夥伴變慢', back: '夥伴被推回去', tower: '塔不怕魔法、射更快', gold: '糖晶被吸走' };
function mimicSpot() {
  let best = null, bs = -1;
  for (const u of G.units) {
    if (u.dead || u.d < 120) continue;
    let n = u.d / routeLen(u.route) * 2;
    for (const o of G.units) if (!o.dead && dist2(o, u) <= MIMIC_R * MIMIC_R) n++;
    if (n > bs) { bs = n; best = u; }
  }
  if (!best) return null;
  const p = pathAt(best.d + UNIT[best.type].speed * MIMIC_WARN * 0.6, best.route);
  return { x: p.x, y: p.y };
}
function mimicUpdate(dt) {
  const M = G.mimic;
  if (!M) return;
  if (M.fx) { M.fx.t -= dt; if (M.fx.t <= 0) M.fx = null; }
  if (M.cast) {
    const C = M.cast;
    C.t -= dt;
    if (C.t <= 0) { M.cast = null; shadeCast(M.last, C.x, C.y); M.last = null; }
    return;
  }
  M.t -= dt;
  if (M.t > MIMIC_WARN) return;
  M.t = M.iv;
  if (!M.last) { say('shade', '你都不用魔法嗎？……那我也休息一下好了。', 2.6); return; }
  const p = mimicSpot();
  if (!p) { M.t = 6; return; }
  M.cast = { x: p.x, y: p.y, t: MIMIC_WARN };
  say('shade', '你的「' + SPELL[M.last].name + '」，我學會了！', 2.6); SFX.warn();
  if (!G.tips.mimic) { G.tips.mimic = 1; say('owl', '小影要模仿你最後用的魔法了！三秒內換一個魔法來用，她就會改學新的咕！', 4.5); }
}
function shadeCast(id, x, y) {
  const [kind, name] = SHADE_FX[id] || ['freeze', '影子魔法'];
  M_fx(x, y, kind, name);
  const r2 = MIMIC_R * MIMIC_R;
  let n = 0, warded = 0;
  if (kind === 'tower') {                                 // 附近的塔被影子罩住：不怕魔法、射得更快
    const near = G.towers.filter(t => t.build <= 0).sort((a, b) => dist2(a, { x, y }) - dist2(b, { x, y })).slice(0, 3);
    for (const t of near) { t.shadeT = 7; t.jam = 0; n++; G.beams.push({ x0: x, y0: y - 30, x1: t.x, y1: t.y - 50, t: 0, dur: 0.5, color: '#a98bff' }); burst(t.x, t.y - 50, 10, '#c9b0ff', 120, 4, 'star'); }
  } else if (kind === 'gold') {
    const take = Math.min(Math.floor(G.gold), 40);
    G.gold -= take; G.ai.gold += take; G.stats.aiEarn += take; n = take;
    addText(VIVI.x + 30, VIVI.y - 130, '糖晶被吸走了 -' + take, '#c9b0ff', 20);
  } else for (const u of G.units) {
    if (u.dead || dist2(u, { x, y }) > r2) continue;
    if (u.warded) { warded++; continue; }
    if (kind !== 'freeze') { u.hasteT = 0; u.rallyT = 0; if (u.mistT > 0) { u.mistT = 0; if (!UNIT[u.type].phase) u.phased = false; } }
    if (kind === 'freeze') { u.sleep = Math.max(u.sleep || 0, 2.5); u.shadeT = 2.5; }
    else if (kind === 'slow') { u.shadeSlowT = 5; u.shadeT = 5; }
    else { u.back = Math.max(u.back, 130); u.shadeT = 1; }
    n++;
  }
  if (warded) addText(x, y - 100, '鏡盾擋住了影子魔法！', '#bfe8ff', 14);
  addText(x, y - 80, name + '！' + (kind === 'gold' ? '' : n ? SHADE_WHAT[kind] : '沒有打到'), '#d9c8ff', 18);
  burst(x, y - 20, 22, '#7a5cff', 180, 4, 'star');
  SFX.storm();
}
function M_fx(x, y, kind, name) { G.mimic.fx = { x, y, kind, name, t: 1 }; }

// ---------- 第十一章：瞌睡泡泡（破掉時，裡面的夥伴睡著 2.5 秒） ----------
const BUBBLE_R = 85, BUBBLE_WARN = 3, SLEEP_T = 2.5;
function sleepUpdate(dt) {
  const S = G.sleepy;
  if (!S) return;
  S.t -= dt;
  if (S.t <= 0) {
    S.t = S.iv;
    // 吹在夥伴最擠的地方前面一點
    let best = null, bn = 0;
    for (const u of G.units) {
      if (u.dead) continue;
      let n = 0; for (const o of G.units) if (!o.dead && dist2(o, u) <= 100 * 100) n++;
      if (n > bn) { bn = n; best = u; }
    }
    let p;
    if (best) p = pathAt(best.d + UNIT[best.type].speed * BUBBLE_WARN * 0.8, best.route);
    else { const r = Math.floor(Math.random() * ROUTES.length); p = pathAt(routeLen(r) * (0.35 + Math.random() * 0.4), r); }
    S.list.push({ x: p.x, y: p.y, t: BUBBLE_WARN, pop: 0 });
    if (!G.tips.bubble) { G.tips.bubble = 1; say('owl', '瞌睡泡泡！破掉的時候，裡面的夥伴會睡著。用護盾擋，或用治癒之光叫醒他們咕！', 4.5); }
    SFX.hoot();
  }
  for (const b of S.list) {
    if (b.pop > 0) { b.pop -= dt; continue; }
    b.t -= dt;
    if (b.t <= 0) {
      b.pop = 0.5;
      let n = 0;
      for (const u of G.units) {
        if (u.dead || dist2(u, b) > BUBBLE_R * BUBBLE_R) continue;
        if (u.shield > 0) { addText(u.x, u.y - 50, '擋住了！', '#c9a8ff', 13); continue; }
        u.sleep = SLEEP_T; n++;
      }
      if (n) addText(b.x, b.y - 70, '呼呼……睡著了 ' + n + ' 隻', '#e0b8ff', 16);
      burst(b.x, b.y - 30, 14, '#e8d0ff', 150, 4, 'star');
      SFX.pop();
    }
  }
  S.list = S.list.filter(b => b.t > 0 || b.pop > 0);
}

// ============================================================
//  第十章：咕咕偵察
// ============================================================
function owlReady() { return !!(G && G.owl && !G.over && G.owl.cd <= 0); }
function owlHome() { return { x: OWL.x + 6, y: OWL.y - 40 }; }
function owlScout(x, y) {
  if (!owlReady() || y < HUD_H || y > BAR_Y) return false;
  const O = G.owl, L = OWL_LV[O.lv];
  if (O.light) O.fade = { x: O.light.x, y: O.light.y, r: O.light.r, t: 0.5 };
  O.light = null; O.state = 'fly'; O.tx = x; O.ty = y; O.cd = L.cd - BAL.pOwlCd * perk('owl');
  G.stats.scouts++;
  SFX.hoot();
  return true;
}
function owlUpCost() { return G && G.owl && G.owl.lv < 3 ? Math.round(OWL_UP[G.owl.lv] * (1 - BAL.pOwlUp * perk('owl'))) : 0; }
function owlUpgrade() {
  const O = G && G.owl;
  const cost = owlUpCost();
  if (!O || G.over || O.lv >= 3 || G.gold < cost) return false;
  G.gold -= cost; G.stats.owlGold += cost;
  O.lv++;
  if (O.light) O.light.r = OWL_LV[O.lv].r;
  burst(O.x, O.y - 20, 18, '#fff0a8', 160, 5, 'star');
  say('owl', O.lv === 2 ? '咕咕升到二級！照到的塔會被我嚇一跳，停擺一下咕！' : '咕咕升到三級！月光羽毛：我照亮的地方，夥伴受到的傷害變少咕！', 3.4);
  SFX.star();
  return true;
}
function owlUpdate(dt) {
  const O = G.owl;
  if (!O) return;
  O.cd = Math.max(0, O.cd - dt);
  if (O.fade) { O.fade.t -= dt; if (O.fade.t <= 0) O.fade = null; }
  const fly = (x, y) => {
    const dx = x - O.x, dy = y - O.y, d = Math.hypot(dx, dy), step = OWL_SPEED * dt;
    if (Math.abs(dx) > 2) O.face = dx > 0 ? 1 : -1;
    if (d <= step) { O.x = x; O.y = y; return true; }
    O.x += dx / d * step; O.y += dy / d * step; return false;
  };
  if (O.state === 'fly') {
    if (fly(O.tx, O.ty - 74)) {
      const L = OWL_LV[O.lv];
      O.state = 'hover';
      O.light = { x: O.tx, y: O.ty, r: L.r, t: L.dur, max: L.dur };
      ring(O.tx, O.ty, L.r, '#fff3c0', 0.6, 0.1);
      let seen = 0;
      for (const t of G.towers) if (dist2(t, O.light) <= L.r * L.r) {
        if (t.hidden) seen++;
        if (L.scare) jamTower(t, L.scare, 'owl');
      }
      G.ai.threat.scout += BAL.scoutThreat * seen;
      if (seen) addText(O.tx, O.ty - 110, '找到 ' + seen + ' 座塔！', '#fff3c0', 17);
    }
  } else if (O.state === 'hover') {
    O.light.t -= dt;
    O.y = O.ty - 74 + Math.sin(G.t * 3) * 4;
    if (O.light.t <= 0) { O.fade = { x: O.light.x, y: O.light.y, r: O.light.r, t: 0.5 }; O.light = null; O.state = 'back'; }
  } else if (O.state === 'back') {
    const h = owlHome();
    if (fly(h.x, h.y)) O.state = 'home';
  }
}

// ---------- 沉睡森林：烏鴉喜歡亮晶晶的東西，糖晶存太多會被偷走 ----------
function thiefUpdate(dt) {
  const R = G.thief;
  if (!R) return;
  if (R.fly) { R.fly.t += dt; if (R.fly.t >= R.fly.dur) R.fly = null; }
  R.t -= dt;
  if (!R.warned && R.t <= 4) {
    R.warned = true;
    if (G.gold >= THIEF_MIN) { say('raven', '嘎嘎……好香的糖晶。孩子們，去拿過來！', 3); SFX.caw(); }
  }
  if (R.t <= 0) {
    R.t = 26; R.warned = false;
    const take = G.gold >= THIEF_MIN ? Math.round(G.gold * 0.35) : 0;
    R.fly = { t: 0, dur: 2.6, take };
    if (take) {
      G.gold -= take; G.stats.stolen += take;
      G.ai.gold += Math.round(take * 0.5); G.stats.aiEarn += Math.round(take * 0.5);
      addText(VIVI.x + 40, VIVI.y - 120, '被偷走 ' + take + ' 糖晶！', '#ff9fd8', 20);
      SFX.steal();
    }
  }
}

// ---------- 莫恩的召喚秘技：莫恩出現在營地，打開星之門，免費召喚一隻飛龍和三隻狼騎兵 ----------
const MOEN_AT = { x: 228, y: 452 }, MOEN_CD = 30;
function moenSummon() {
  if (!G || G.over || G.moen || G.moenCd > 0) return false;
  G.moen = { t: 0, sent: false }; G.moenCd = MOEN_CD;
  say('moen', '星之門，打開吧！飛龍、狼騎兵，來幫維維！', 3.2);
  SFX.star();
  return true;
}
function moenUpdate(dt) {
  G.moenCd = Math.max(0, G.moenCd - dt);
  const M = G.moen;
  if (!M) return;
  M.t += dt;
  if (!M.sent && M.t >= 1.2) {                         // 星之門打開：夥伴從門裡跑出來
    M.sent = true;
    const d0 = 150;
    const dr = makeUnit('dragon', d0, G.route); dr.summoned = true;
    for (let k = 0; k < 3; k++) { const w = makeUnit('wolf', d0 - 20 - k * 16, G.route); w.summoned = true; w.lane = (k - 1) * 16; }
    const p = pathAt(d0, G.route);
    ring(p.x, p.y, 70, '#7af0ff', 0.6, 0.2); burst(p.x, p.y - 40, 30, '#bff8ff', 200, 5, 'star');
    addText(p.x, p.y - 110, '莫恩的召喚術！', '#7af0ff', 22);
    SFX.boom();
  }
  if (M.t >= 3.2) G.moen = null;
}

// ---------- 對話與提示 ----------
function say(who, text, dur = 4.5) {
  if (!G) return;
  if ((who === 'clock' || who === 'raven') && G.toastQ.length > 1) return;
  G.toastQ.push({ who, text, dur, t: 0 });
}
function tip(key, who, text) { if (G.tips[key]) return; G.tips[key] = 1; say(who, text, 5); }
function tipsUpdate() {
  const g = G;
  const L = LV.id;
  if (g.t > 1) {
    if (L === '9-2') tip('start', 'owl', '路分成上下兩條了咕！按下面的「換路」或 T 鍵，之後出發的夥伴就會走另一條。');
    else if (L === '9-4') tip('start', 'owl', '輸送帶往前轉的時候，夥伴會跑得好快！看準時機再派大隊咕！');
    else if (L === '9-5') tip('start', 'owl', '鐘錶匠會定時「上緊發條」讓塔變快。那 6 秒先別派大隊咕！');
    else if (L === '10-1') tip('start', 'owl', '霧裡藏著看不見的塔！按右下角的「咕咕偵察」或 G 鍵，再點霧，我就飛過去照亮它咕！');
    else if (L === '10-2') tip('start', 'owl', '先派我去霧裡看看，再決定夥伴走上路還是下路咕！');
    else if (L === '10-3') tip('start', 'owl', '糖晶超過 ' + THIEF_MIN + ' 就會被烏鴉盯上！聽到「嘎」就趕快把糖晶花掉咕。');
    else if (L === '10-4') tip('start', 'owl', '黑羽風暴會把所有的塔藏起來偷襲。風暴來的時候，讓我照亮夥伴前面的路咕！');
    else if (L === '11-1') tip('start', 'owl', '捕夢網只打天上飛的！看到粉紅色的網子，就改派地上的夥伴咕。');
    else if (L === '11-2') tip('start', 'owl', '惡夢之眼看得穿幽靈。先看清楚它蓋在哪一條路，再決定幽靈走哪邊咕！');
    else if (L === '11-3') tip('start', 'owl', '紫色的圈圈是瞌睡泡泡！先用魔法護盾罩住夥伴，就不會睡著咕。');
    else if (L === '11-4') tip('start', 'owl', '夢魘會定時封印魔法 6 秒。聽到「封印吧」，就趕快把魔法用掉咕！');
    else if (L === '12-1') tip('start', 'owl', '那根尖尖的是避雷針，落雷會被它引走！先凍住它，或是把落雷劈在它碰不到的地方咕。');
    else if (L === '12-2') tip('start', 'owl', '岔路口有破魔鏡！加速術、星霧要等夥伴走過鏡子再放咕。');
    else if (L === '12-3') tip('start', 'owl', '重力錨旁邊，星之門和加速術都沒用。換一條魔法，或先把錨凍住咕！');
    else if (L === '12-4') tip('start', 'owl', '諾克斯的虛空之手會抓走跑最前面的 3 隻！被盯上時，用護盾或星霧保護他們咕。');
    else if (L === '13-1') tip('start', 'owl', '天上的流星會砸在紅圈圈裡！夥伴會受傷，被砸到的塔也會停擺，趁那時候衝咕！');
    else if (L === '13-2') tip('start', 'owl', '小影會模仿你最後用的魔法！她喊「我學會了」的三秒內，換一個比較不痛的魔法來用咕！');
    else if (L === '13-3') tip('start', 'owl', '彗星砲會先畫紅圈再砸下來。夥伴不要擠成一團，或用加速術衝出圈圈咕！');
    else if (L === '14-1') tip('start', 'owl', '雪姬會在路上蓋雪牆！地上的夥伴要敲破它，會飛的直接飛過去，星之門也能跳過去咕！');
    else if (L === '14-2') tip('start', 'owl', '暴風雪一來，夥伴就變慢！看到雪花警告就用加速術，或換另一條路咕！');
    else if (L === '14-3') tip('start', 'owl', '冰柱塔會凍住跑最前面的夥伴！讓血厚的星殼龜、魔像走前面幫大家擋咕！');
    else if (L === '14-4') tip('start', 'owl', '雪姬又蓋牆又吹風雪！巨人敲牆、加速術頂風雪，落雷可以直接劈碎雪牆咕！');
    else if (L === '15-1') tip('start', 'owl', '月蝕的時候塔都看不見！按 G 叫我飛過去照亮，我照到的塔就不能偷襲咕！');
    else if (L === '15-2') tip('start', 'owl', '毛線球塔會沿著路滾回來撞人！夥伴分散一點、派會飛的，或換條路走咕！');
    else if (L === '15-3') tip('start', 'owl', '牛奶河往前流的時候夥伴跑超快，倒流就變慢。順流的時候多派一點咕！');
    else if (L === '15-4') tip('start', 'owl', '月貓王會用貓掌把一群夥伴撥回去！看到粉紅掌印就散開或加速，最後一戰了咕！');
    else if (L === '13-4') tip('start', 'owl', '小影會一直放影子魔法，還有流星雨。最後用冰霜新星，她就只能凍住幾隻夥伴咕！');
    else tip('start', 'owl', '先派幾個強盜小弟出發！每派一隻，糖晶收入就會增加咕！');
  }
  if (g.towers.some(t => t.type === 'rewinder' && t.build <= 0 && !t.hidden)) tip('rewinder', 'vivi', tname('rewinder') + '蓋好了！先用冰霜新星把它凍住，夥伴就不會被推回去！');
  if (g.towers.some(t => t.type === 'horn' && t.build <= 0 && !t.hidden)) tip('horn', 'moen', '那是霧笛，它會把旁邊的塔藏進霧裡。讓咕咕照過去，就看得見了。');
  if (g.ambushed && g.owl) tip('ambush', 'vivi', '看不見的塔在偷襲我們！霧裡的塔傷害比較高，咕咕，照亮那邊！');
  if (g.owl && g.owl.lv === 1 && g.min >= 25 && g.gold >= owlUpCost()) tip('owlup', 'owl', '糖晶夠了的話，按「升級」讓我變強！二級會把照到的塔嚇得停擺一下咕。');
  if (g.towers.some(t => t.type === 'winder' && t.build <= 0)) tip('winder', 'moen', '上鍊塔旁邊的塔會變快。冰霜新星要連上鍊塔一起凍住。');
  if (g.towers.some(t => t.type === 'net' && t.build <= 0)) tip('net', 'vivi', '那是捕夢網！它只網得到天上的夥伴，地上的完全不怕它。');
  if (g.towers.some(t => t.type === 'eye' && t.build <= 0)) tip('eye', 'moen', '惡夢之眼盯著的地方，幽靈沒辦法隱身，治療也只剩一半。冰霜新星可以讓它閉上眼睛。');
  if (g.t > 14 && g.stats.sent < 4) tip('eco', 'owl', '上面的「+收入／6秒」越高，之後錢來得越快。多派幾隻咕！');
  if (g.stats.lost >= 14) tip('bounty', 'owl', '被打倒的夥伴會變成夢魘的金幣！點一下塔，看清楚它打得到什麼咕。');
  if (g.mp >= 98 && g.t > 30) tip('mp', 'vivi', '魔力滿了！選冰霜新星，再點塔最多的地方，把它們凍起來！');
  for (const type of TEAM()) {                          // 出戰隊伍裡的夥伴解鎖了
    const D = UNIT[type];
    if (!D.unlock || unitLocked(type)) continue;
    const line = type === 'crab' ? '鉗子蟹解鎖！它的硬殼讓' + tname('gear') + '和' + tname('pendulum') + '只剩一半傷害咕！'
      : type === 'giant' ? '薑餅巨人解鎖！它走過塔旁邊時，會一拳把塔打到停擺咕！'
      : type === 'dragon' ? '飛龍來了！牠飛過塔的時候會噴火，天上的東西只有' + tname('bolt') + '打得到咕！'
      : D.name + '解鎖！' + udesc(type).replace(/。$/, '') + '咕！';
    tip(type, 'owl', line);
  }
  if (g.min >= 150) tip('late', 'owl', '只剩 30 分鐘了咕！把糖晶全部派出去！');
  if (g.stats.breach > 0) tip('breach', 'vivi', '打中' + CH.core + '了！大家繼續加油！');
}

// ---------- 結束 ----------
// ============================================================
//  無盡挑戰：核心打壞了，下一座更硬的核心馬上出現；時間用完就結算
// ============================================================
const END_ADD = 100;                                    // 每打壞一座核心，多給的時間（遊戲裡的分鐘）
function matchLimit() { return G && G.endless ? G.endless.deadline : MATCH_MIN; }
function endlessNext() {
  const E = G.endless;
  E.cores++;
  const r = E.cores;
  E.deadline += END_ADD;
  E.tdm = Math.pow(1.15, r) * (1 + E.forge / 2500);     // 塔越來越痛（再加上鍛造）
  E.aim = Math.pow(1.2, r);                             // 對手收入越來越多
  G.core.max = G.core.hp = Math.round(E.base * Math.pow(1.4, r));   // 核心越來越硬
  G.core.flash = 0.6; G.core.shake = 12;
  const bonus = 60 + 40 * r;
  G.ai.gold += bonus; G.stats.aiEarn += bonus;
  G.mp = Math.min(G.mpMax, G.mp + 30);                  // 維維也打起精神：魔力 +30
  E.fx = 3;
  for (let i = 0; i < 4; i++) burst(CORE.x - 40 + Math.random() * 80, CORE.y - 60 - Math.random() * 140, 20, i % 2 ? '#ffd84d' : '#ff9fd8', 240, 6, 'star');
  addText(Math.min(CORE.x, W - 210), CORE.y - 190, '打壞 ' + r + ' 座！時間 +' + Math.floor(END_ADD / 60) + ':' + String(END_ADD % 60).padStart(2, '0'), '#ffe46b', 24);
  say(CH.foe, r === 1 ? '還沒完呢！新的核心馬上就好！' : r < 4 ? '第 ' + (r + 1) + ' 座核心！這次更硬了！' : '怎麼還打得動……第 ' + (r + 1) + ' 座，上！', 2.8);
  SFX.win();
}
function endlessEnd() {
  const E = G.endless, rec = save.endless[LV.id] = save.endless[LV.id] || {}, prev = rec[G.diff] || { cores: 0, min: 0 };
  const better = E.cores > prev.cores || (E.cores === prev.cores && E.cores > 0 && Math.min(G.min, E.deadline) > prev.min);
  E.prev = prev.cores; E.better = better && E.cores > 0;
  if (E.better) rec[G.diff] = { cores: E.cores, min: Math.round(Math.min(G.min, E.deadline)) };
  G.coinGain = E.cores * 2 + (E.better ? 10 + 5 * Math.max(0, E.cores - prev.cores) : 0);   // 每座 2 星幣；破紀錄再加
  save.coins += G.coinGain;
  writeSave();
  if (E.cores > 0) SFX.win(); else SFX.lose();
}
function endGame(win) {
  G.over = win ? 'win' : 'lose'; G.endT = 0;
  const achWas = achSnap();
  if (G.endless) { G.stars = 0; G.petGain = petGain(10 + 5 * G.endless.cores); endlessEnd(); G.achNew = achRecord(false, achWas); writeSave(); hold = null; aim = null; if (typeof setMusic === 'function') setMusic('title'); return; }
  G.stars = win ? (G.min <= 120 ? 3 : G.min <= 150 ? 2 : 1) : 0;
  if (win) {
    const petsWas = PETS.filter(P => petUnlocked(P.id)).map(P => P.id);
    const b = save.best[LV.id] = save.best[LV.id] || {}, prev = b[G.diff] || 0, hadSuit = chHard3(LV.ch);
    b[G.diff] = Math.max(prev, G.stars);
    const suit = OUTFITS.find(o => o.ch === LV.ch);
    G.suitNew = !hadSuit && chHard3(LV.ch) && suit ? suit.id : null;   // 這一章困難全三星：拿到章節服裝
    if (G.suitNew) { save.outfit = G.suitNew; applyOutfit(); }
    G.coinGain = Math.max(0, G.stars - prev) * STAR_COIN[G.diff] + REPLAY_COIN;   // 新星星換星幣，再加過關獎勵
    G.newStars = Math.max(0, G.stars - prev);
    save.coins += G.coinGain;
    save.unlocked = Math.max(save.unlocked, Math.min(LEVELS.length, G.level + 2));
    G.rewards = grantRewards();
    G.petGain = petGain(30 + 10 * G.stars);
    G.petNew = (PETS.find(P => !petsWas.includes(P.id) && petUnlocked(P.id)) || {}).id || null;
    G.achNew = achRecord(true, achWas);
    writeSave();
    for (const t of G.towers) { t.jam = 99; t.jamMax = 99; t.jamKind = 'star'; }
    for (let i = 0; i < 5; i++) burst(CORE.x - 40 + Math.random() * 80, CORE.y - 60 - Math.random() * 160, 24, i % 2 ? '#ffd84d' : '#ff9fd8', 260, 6, 'star');
    SFX.win();
  } else { G.petGain = petGain(10); G.achNew = achRecord(false, achWas); writeSave(); SFX.lose(); }
  hold = null; aim = null;
  if (typeof setMusic === 'function') setMusic(win ? 'title' : null);
}
