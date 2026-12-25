
// ============================================================
//  介面共用
// ============================================================
let buttons = [];
let state = 'title', story = null, demo = null;
let hold = null, aim = null, info = null, showHelp = false, lastTouch = false;
const pointer = { x: -999, y: -999, in: false, down: false };
const NAMES = { owl: '咕咕', vivi: '維維', moen: '莫恩', clock: '鐘錶匠', raven: '渡鴉', master: '師父', night: '夢魘', nox: '諾克斯', shade: '小影', yuki: '雪姬', cat: '月貓王' };
const WHO_BG = { owl: '#ffd9a8', vivi: '#bcd0ff', moen: '#d9c8ff', clock: '#ffe2a8', raven: '#c4d4f0', master: '#ffe9b8', night: '#e6c8ff', nox: '#c8f4ff', shade: '#d4c8ff', yuki: '#d8f2ff', cat: '#e8d8ff' };
const RIGHT_CHARS = ['moen', 'clock', 'raven', 'master', 'night', 'nox', 'shade', 'yuki', 'cat'];
const LOSE_TIPS = [
  '鉗子蟹不怕齒輪砲塔，可是很怕鬧鐘炸彈。先點塔看看它打得穿硬殼嗎？',
  '飛龍只有發條弩炮打得到，還會噴火讓塔停擺。弩炮少的時候，就是派飛龍的好時機！',
  '薑餅巨人走在前面，會一路把塔打到停擺，讓後面的小兵溜過去。',
  '冰霜新星放在塔最多的地方，再趁機派一大波夥伴衝過去。',
  '開場多派強盜小弟衝收入，後面才有錢派大隻的夥伴。',
  '被打倒的夥伴會變成夢魘的金幣。一次派一整群，比一隻一隻送有用！',
  '鐘錶匠在升級塔的時候，那座塔會暫時停工，趁那時衝過去！',
];
const LOSE_TIPS10 = [
  '霧裡的塔看不見，而且會偷襲（傷害比較高）。派大隊之前，先讓咕咕去照亮。',
  '咕咕升到二級，照到的塔會嚇得停擺；三級的月光，能讓夥伴少受傷害。',
  '飛龍最怕魚叉砲。魚叉砲常常躲在霧裡，先偵察再派飛龍！',
  '霧笛會把旁邊的塔藏起來。照亮霧笛附近，就能看穿它藏的塔。',
  '烏鴉只偷存很多的糖晶。聽到「嘎」的時候，把糖晶全派出去！',
  '黑羽風暴的 7 秒裡，所有的塔都會偷襲。等風暴過去再衝，或讓咕咕先照亮。',
  '被打倒的夥伴會變成渡鴉的金幣。一次派一整群，比一隻一隻送有用！',
];
// 第九章開場
const INTRO = [
  ['owl', '維維！鐘塔的指針開始走了咕！再過三個小時就是午夜！'],
  ['moen', '夢魘想在午夜鐘響的那一刻，停住所有的時間。'],
  ['moen', '到那時，被關在鐘塔裡的師父……就永遠出不來了。'],
  ['vivi', '守城已經來不及了。這一次，換我們進攻！一層一層打上去！'],
];
// 每一層開打前的對話
const STORIES = {
  '9-1': [
    ['clock', '嘿嘿嘿……鐘錶匠的發條塔，可不是那麼好闖的！'],
    ['owl', '點下面的卡片派夥伴出發。鐘錶匠會看你派什麼兵來蓋塔，先看清楚它的塔再出兵咕！'],
  ],
  '9-2': [
    ['owl', '前庭攻下來了！接下來是鐘塔一樓的齒輪迴廊咕。'],
    ['clock', '迴廊有上下兩條路，我會在兩邊都蓋滿塔！'],
    ['vivi', '那我們就挑塔比較少的那一條走！'],
    ['owl', '點叉路口的路牌，或按「換路」、T 鍵，之後出發的夥伴就會走另一條路咕！'],
  ],
  '9-3': [
    ['moen', '這一層是沙漏大廳。小心，鐘錶匠會蓋「倒帶鐘」。'],
    ['clock', '倒帶鐘一響，你的夥伴就得乖乖倒退走！誰叫你們打穿我的塔！'],
    ['vivi', '那就先用冰霜新星，把倒帶鐘凍起來！'],
  ],
  '9-4': [
    ['owl', '好多輸送帶咕！往前轉的時候，夥伴會跑得飛快！'],
    ['clock', '可是我隨時會把輸送帶倒過來轉，嘿嘿！'],
    ['moen', '還有「上鍊塔」：它旁邊的塔會射得更快，被凍住也會更快醒來。'],
    ['vivi', '看準輸送帶往前轉的時候，一口氣衝過去！'],
  ],
  '9-5': [
    ['vivi', '終於到頂樓了……師父！你在哪裡？'],
    ['clock', '不、不准過來！夢魘大人說，只要停住時間，大家就能永遠停在最快樂的那一刻……'],
    ['moen', '鐘錶匠……你也被夢魘騙了。'],
    ['clock', '少囉唆！上緊發條，全速運轉！'],
    ['owl', '鐘錶匠本人就是核心！他會定時上緊發條讓塔變快，血少的時候還會張開齒輪護盾咕！'],
  ],
};
const ENDING = [
  ['clock', '嗚……我的發條……全部鬆掉了……'],
  ['vivi', '鐘錶匠先生，你其實不想讓時間停下來，對不對？'],
  ['clock', '……我只是捨不得。捨不得那些快樂的時刻一下子就過去了。'],
  ['moen', '可是時間停住的話，明天的快樂也永遠不會來了。'],
  ['clock', '……對不起。師父不在這座塔裡，夢魘把他帶去「夢之彼岸」了。'],
  ['clock', '讓我幫你們吧。我的發條，這次要為明天而轉。'],
  ['vivi', '夢之彼岸……師父，等我！'],
  ['owl', '第九章　完。接下來，前往第十章「夢之彼岸」咕！'],
];
// 第十章開場
const INTRO10 = [
  ['owl', '這裡就是夢之彼岸……到處都是霧，什麼都看不清楚咕。'],
  ['moen', '天亮之前，如果師父還留在這片岸上，他就會忘記醒來的路。'],
  ['raven', '嘎——歡迎光臨。我是渡鴉，負責把做夢的人，送到彼岸。'],
  ['raven', '你們的師父睡得很香呢。在天亮之前，誰也別想吵醒他。'],
  ['vivi', '咕咕，我們需要你的眼睛！幫我們看穿這片霧！'],
  ['owl', '交給我咕！我飛過去的地方，霧就會散開！'],
];
Object.assign(STORIES, {
  '10-1': [
    ['owl', '霧裡藏著渡鴉的塔。看不見的塔會偷襲，傷害特別痛咕！'],
    ['owl', '按右下角的「咕咕偵察」或 G 鍵，再點地圖，我就飛過去照亮那裡！'],
    ['raven', '嘎嘎，看得見又怎樣？我的泡泡砲可是很準的。'],
  ],
  '10-2': [
    ['moen', '棧橋分成兩條，上面那條整個泡在濃霧裡。'],
    ['vivi', '先讓咕咕去看看，哪條路的塔比較少！'],
    ['raven', '霧裡那條路……也許什麼都沒有，也許全都是。嘎嘎。'],
    ['owl', '小心「回流漩渦」！它會把夥伴沖回去一段路咕。'],
  ],
  '10-3': [
    ['owl', '這座森林好安靜……樹上停滿了烏鴉咕。'],
    ['raven', '我的孩子們最喜歡亮晶晶的東西了。你身上的糖晶，看起來好好吃呢。'],
    ['moen', '糖晶存太多，烏鴉就會飛來偷。聽到「嘎」就趕快花掉。'],
    ['owl', '還有新塔「霧笛」：它會吹出濃霧，把旁邊的塔藏起來咕！'],
  ],
  '10-4': [
    ['vivi', '師父！他在那艘船上睡著了！'],
    ['raven', '嘎——再往前一步，我就把船划向彼岸的盡頭。'],
    ['moen', '渡鴉，你不是壞人。你只是在等一個再也不會醒來的人吧？'],
    ['raven', '……少囉唆！黑羽，遮住天空！'],
    ['owl', '渡鴉本人就是核心！他會颳起黑羽風暴，把所有的塔藏起來。用我的光照穿它咕！'],
  ],
});
const ENDING10 = [
  ['raven', '嘎……我的燈，熄了……'],
  ['vivi', '渡鴉先生，你為什麼要幫夢魘？'],
  ['raven', '很久以前，我載過一個不想醒來的孩子。夢魘說，只要大家都留在夢裡，就不會再有人傷心。'],
  ['moen', '可是醒來，才能遇見明天的人啊。'],
  ['master', '……嗯？是維維嗎？我好像……睡了好長的一覺。'],
  ['vivi', '師父！你終於醒了！'],
  ['master', '謝謝你，維維。不過夢魘還在更深的地方……它想讓整個世界都睡著。'],
  ['owl', '第十章　完。接下來，前往第十一章「夢魘之心」咕！'],
];
// 每一層打贏時的一句話
const WIN_LINES = {
  '9-1': ['owl', '前庭的指針停下來了！往鐘塔裡面前進咕！'],
  '9-2': ['vivi', '兩條路都攔不住我們！'],
  '9-3': ['moen', '沙漏倒轉得了時間，倒轉不了我們的決心。'],
  '9-4': ['owl', '工坊的發條全部鬆掉了咕！下一層就是頂樓！'],
  '9-5': ['clock', '……我輸了。你們，真的很努力呢。'],
  '10-1': ['owl', '霧散開了咕！海岸的霧燈熄了一盞！'],
  '10-2': ['vivi', '不管哪條路，咕咕都幫我們看清楚了！'],
  '10-3': ['moen', '烏鴉們都飛回巢了。前面就是渡口。'],
  '10-4': ['raven', '……天快亮了。帶你們的師父，回家吧。'],
  '11-1': ['owl', '糖果的惡夢醒了咕！甜甜的味道回來了！'],
  '11-2': ['vivi', '鏡子裡的我，也在幫我們加油！'],
  '11-3': ['moen', '大家都醒著。前面……就是夢魘之心了。'],
  '11-4': ['night', '……原來，天亮的光，是這麼溫暖的嗎？'],
  '12-1': ['owl', '避雷針凍住了，落雷就劈得到了咕！第一道裂縫關起來了！'],
  '12-2': ['vivi', '鏡子照不到的地方，魔法就不會被破掉！'],
  '12-3': ['moen', '魔力被吸走，就再存一次。我們不會被虛空吞掉。'],
  '12-4': ['nox', '……星光。原來，從這麼近的地方看，是這種顏色。'],
  '13-1': ['owl', '流星砸到塔的時候衝過去，真是好主意咕！山腳的流星停了！'],
  '13-2': ['vivi', '小影學什麼，我就換什麼！影子森林通過了！'],
  '13-3': ['moen', '彗星砲的紅圈圈，只要不擠在一起就不怕。山頂就在前面了。'],
  '13-4': ['shade', '……原來，站在光旁邊，影子也會變得亮亮的。'],
  '14-1': ['owl', '巨人一拳就把雪牆敲碎了咕！雪松小徑通過！'],
  '14-2': ['vivi', '風雪再大，加速術也頂得過去！冰湖過去了！'],
  '14-3': ['moen', '讓血厚的走前面擋冰柱，後面的就安全了。'],
  '14-4': ['yuki', '……好暖和。原來，融化不是消失呀。'],
  '15-1': ['owl', '天再黑，我都照得亮咕！屋頂上的路走完了！'],
  '15-2': ['vivi', '分兩條路走，毛線球就撞不到大家了！'],
  '15-3': ['moen', '順著牛奶河流過去，月亮就在前面了。'],
  '15-4': ['cat', '……喵。原來月亮不是拿來吃的，是拿來一起看的。'],
};
const LOSE_TIPS14 = [
  '雪牆要敲破才過得去：薑餅巨人、攻城槌、星殼龜敲得最快；小隻的夥伴敲很慢。',
  '落雷、大地震、流星雨魔法、炸彈哥布林爆炸，都能直接打壞雪牆！終極魔法會把雪牆通通震碎。',
  '會飛的夥伴、變透明的糖晶幽靈，可以直接越過雪牆；星之門也能把夥伴傳到牆的另一邊！',
  '暴風雪的時候夥伴走得很慢，飛的更慢。看到「暴風雪要來了」就準備加速術。',
  '冰柱塔只凍跑最前面的地面夥伴。讓血厚的夥伴走最前面，後面的就不會被凍住。',
  '雙路線的冰湖，雪牆和風雪擋在哪條路，就換另一條路走！',
];
const LOSE_TIPS15 = [
  '月蝕的時候塔看不見，還會偷襲！按 G 讓咕咕飛過去照亮，照到的塔就不能偷襲。',
  '月蝕前天空會出現倒數。趁月蝕前先派一大隊，月蝕時就讓咕咕照路。',
  '毛線球塔會沿著路往回滾，把一整排地面夥伴撞回去。派會飛的夥伴，牠就沒辦法了！',
  '牛奶河往前流的時候夥伴跑超快，倒流的時候就先別派，等它往前流再一起衝。',
  '月貓王的貓掌會把粉紅掌印裡的夥伴撥回去；星霧隱身躲得過，鏡盾騎士也擋得住。',
  '月貓王張開護盾的時候，小影和雪姬會來幫忙讓塔停擺——那就是衝鋒的好時機！',
];
const LOSE_TIPS13 = [
  '看到地上的紅圈圈，流星 2 秒多後就會砸下來。被砸到的塔會停擺 3.5 秒，趁那時候派大隊衝過去！',
  '小影只模仿你「最後一次」用的魔法。她喊「我學會了」的三秒內，改用冰霜新星，她就只能凍住幾隻夥伴。',
  '影子魔法：冰霜、落雷、星鎖會凍住夥伴；地震、星霧讓夥伴變慢；加速、星之門會把夥伴推回去；護盾、號角、治癒會讓塔變強。',
  '鏡盾騎士的鏡盾，擋得住小影的影子魔法！讓他跟在大隊中間。',
  '彗星砲喜歡打擠成一團的夥伴。一次派一隻大的、幾隻小的，不要全部擠在一起。',
  '魔法護盾可以擋住流星和彗星的傷害；星霧隱身的時候，流星也砸不到。',
  '不用魔法的話，小影就什麼都學不到！魔力可以先存著，等她施法完再用。',
];
const LOSE_TIPS11 = [
  '捕夢網只打天上飛的。看到它，就多派地上的夥伴，或先用冰霜新星凍住它再派蝙蝠。',
  '惡夢之眼盯著的地方，幽靈變不了透明。讓幽靈走沒有眼睛的那條路！',
  '瞌睡泡泡破掉前，先用魔法護盾罩住夥伴，就不會睡著；治癒之光也能叫醒他們。',
  '夢魘說「封印吧」的時候，趕快把魔法用掉，封印的 6 秒裡魔法不能用。',
  '到星星小舖幫夥伴升級！升到三星會學會星級特技，例如軟糖史萊姆會分裂成 3 隻。',
  '盾牌兵擋在大家旁邊，可以讓整隊少受傷；搭配治療小精靈更耐打（但要小心惡夢之眼）。',
  '被打倒的夥伴會變成夢魘的金幣。一次派一整群，比一隻一隻送有用！',
];
const LOSE_TIPS12 = [
  '黑洞塔會把夥伴吸成一團，旁邊的炸彈和鐘擺刀就能一次打到一大群。先凍住黑洞塔，或分批派兵。',
  '諾克斯一開始就蓋好反制塔。先用冰霜新星凍住避雷針、破魔鏡、重力錨，再放魔法！',
  '落雷會被避雷針引走。把落雷劈在避雷針罩不到的塔，或是先把它凍住。',
  '破魔鏡會照掉加速術和星霧。等夥伴走過鏡子，再對他們施法。',
  '重力錨旁邊，星之門和加速術都沒有用。換成冰霜新星、護盾或落雷吧。',
  '聽到「虛空吸魔」的警告，三秒內把魔力用掉，就不會被吸走（還會送諾克斯金幣）。',
  '虛空之手只抓跑最前面的 3 隻。被盯上時放魔法護盾或星霧，他們就抓不走！',
  '魔法書裡的魔法可以用星幣升級，升到三級會有星級效果。',
];
// 第十二章開場
const INTRO12 = [
  ['master', '維維，不好了！天上的星星，一顆一顆不見了！'],
  ['night', '……是「虛空」。比惡夢更深、什麼都沒有的地方。'],
  ['moen', '虛空魔王諾克斯……他回來了。以前的我，差一點就在他的虛空裡忘了自己是誰。'],
  ['nox', '星帽的小法師。你的落雷、你的加速術、你的星之門……我全都看過了。'],
  ['nox', '在我的虛空裡，避雷針、破魔鏡、重力錨，早就在等你了。'],
  ['vivi', '那我們就想辦法繞過去！在星光熄滅之前，關上虛空之門！'],
  ['owl', '諾克斯一開始就蓋好反制塔咕！先用冰霜新星凍住它們，再放魔法！'],
];
// 第十一章開場
const INTRO11 = [
  ['master', '維維，夢魘逃進了「夢魘之心」，那是所有惡夢開始的地方。'],
  ['moen', '它想在今晚讓永夜降臨，讓整個世界再也醒不過來。'],
  ['night', '呵呵……小小的星光，你的新夥伴們，我全都看見了。'],
  ['night', '會飛的、會隱身的、會治療的……我準備了專門對付它們的惡夢。'],
  ['vivi', '那我們就一起變得更強！師父，請看我們的反攻！'],
  ['owl', '到星星小舖幫夥伴升級咕！升到三星，就會學會「星級特技」！'],
];
Object.assign(STORIES, {
  '11-1': [
    ['owl', '這裡是……糖果做的世界？可是糖果都被染黑了咕。'],
    ['night', '甜甜的夢，最適合變成惡夢了。'],
    ['moen', '小心新塔「捕夢網」，它專門網天上飛的夥伴。'],
    ['vivi', '那就讓地上的夥伴打頭陣！'],
  ],
  '11-2': [
    ['vivi', '到處都是鏡子……哪一個才是真的路？'],
    ['night', '鏡子裡的你，也會害怕吧？'],
    ['moen', '新塔「惡夢之眼」看得穿幽靈，治療在它旁邊也會變弱。'],
    ['owl', '迷宮有上下兩條路！看清楚眼睛蓋在哪邊，再按「換路」咕！'],
  ],
  '11-3': [
    ['owl', '呼啊……這裡的雲好軟，好想睡覺咕……'],
    ['night', '睡吧、睡吧。睡著了，就不會難過了。'],
    ['moen', '是「瞌睡泡泡」！破掉的時候，裡面的夥伴會睡著。'],
    ['vivi', '魔法護盾擋得住泡泡，治癒之光可以把大家叫醒！'],
  ],
  '11-4': [
    ['vivi', '夢魘！我們來了！'],
    ['night', '為什麼要醒來？夢裡沒有分離，也沒有眼淚。'],
    ['master', '可是夢裡也沒有明天。孩子們想要的，是明天。'],
    ['night', '……那我就把你們的魔法，全部封印起來！'],
    ['owl', '夢魘本人就是核心！它會封印魔法、吹瞌睡泡泡，血少時還會張開荊棘護盾咕！'],
  ],
});
const ENDING11 = [
  ['night', '……為什麼？為什麼你們都不怕我？'],
  ['vivi', '怕呀！可是大家在一起，就沒有那麼怕了。'],
  ['night', '我只是……不想一個人待在黑漆漆的夢裡。所以想讓大家都睡著，陪我。'],
  ['master', '惡夢也是夢的一部分。你不用把大家關起來，也可以有朋友。'],
  ['clock', '我的發條會準時叫太陽起床！'],
  ['raven', '嘎，我來划船，載大家去看日出。'],
  ['moen', '要不要一起來？這是你第一次看到早晨吧。'],
  ['night', '……早晨。好亮……好溫暖。'],
  ['owl', '第十一章　完。可是……天上的星星好像少了幾顆？前往第十二章「虛空裂縫」咕！'],
];
Object.assign(STORIES, {
  '12-1': [
    ['owl', '地上全是碎掉的星星……這裡以前是星星住的地方咕？'],
    ['nox', '星光太吵了。在虛空裡，一切都會安靜下來。'],
    ['moen', '看到那根尖尖的塔了嗎？那是避雷針，維維的落雷會被它引走。'],
    ['vivi', '那就先把它凍起來，再劈別的塔！'],
  ],
  '12-2': [
    ['vivi', '路的中間……是看不到底的深淵。'],
    ['nox', '往下看吧。深淵裡的星星，比天上的還多。'],
    ['moen', '岔路口放了一面破魔鏡，加速術和星霧一照就沒了。'],
    ['owl', '路分成上下兩條！等夥伴走過鏡子再施法，或是按「換路」繞開咕！'],
  ],
  '12-3': [
    ['owl', '咕……地上的漩渦一直在轉，看得頭好暈……'],
    ['nox', '魔力也好、星光也好，最後都會流進虛空。'],
    ['moen', '是「虛空吸魔」！他會定時把維維的魔力吸走一大半。'],
    ['nox', '還有我的黑洞塔。擠成一團的星星，最好收拾了。'],
    ['vivi', '那我就在被吸走之前，先把魔力用掉！也不要讓大家擠在一起！'],
  ],
  '12-4': [
    ['vivi', '諾克斯！把星星還回來！'],
    ['nox', '還回去？星星一直在天上發光，從來沒有一顆照進虛空裡。'],
    ['moen', '……所以你才想把它們全部拉下來，對嗎？'],
    ['nox', '小法師，你的夥伴跑得再快，我的手也抓得到。'],
    ['owl', '諾克斯本人就是核心！「虛空之手」會抓走跑最前面的 3 隻，護盾和星霧可以保護他們咕！'],
  ],
});
// 第十三章開場
const INTRO13 = [
  ['master', '維維，星星都回到天上了……可是今晚，流星一直往下掉！'],
  ['owl', '咕？維維……你的影子呢？地上沒有你的影子咕！'],
  ['shade', '嘻嘻，在這裡喔。我是你的影子——小影。'],
  ['shade', '每次你放魔法，我都在後面看。現在，換我放給你看了！'],
  ['nox', '她是從虛空裂縫跑出來的影子。流星之巔的星星，全被她拉下來了。'],
  ['vivi', '小影，把流星停下來！我一定會把你帶回來！'],
  ['owl', '流星會砸在紅圈圈裡，夥伴會受傷，塔也會停擺。看準時機衝咕！'],
];
Object.assign(STORIES, {
  '13-1': [
    ['owl', '天上一直掉流星咕！地上全是坑坑洞洞！'],
    ['shade', '流星很漂亮吧？砸到誰，誰就倒楣喔。'],
    ['moen', '看地上的紅色圈圈，流星會掉在那裡。塔被砸到也會停擺。'],
    ['vivi', '那就讓大家躲開圈圈，趁塔被砸的時候衝過去！'],
  ],
  '13-2': [
    ['vivi', '這裡的樹……影子都在動，還在看我們。'],
    ['shade', '你剛剛用了什麼魔法？我全都記住了喔。'],
    ['moen', '小影會模仿你「最後一次」用的魔法，變成影子魔法還給你。'],
    ['owl', '她喊「我學會了」以後有三秒！趕快換一個魔法來用，她就會改學新的咕！'],
  ],
  '13-3': [
    ['owl', '好多望遠鏡和大砲……這裡是做流星的地方咕？'],
    ['shade', '看！我的新玩具——「彗星砲」！'],
    ['moen', '彗星砲打得很遠，會先在地上畫一個紅圈，再把彗星砸下來。'],
    ['vivi', '看到圈圈就用加速術衝出去！大家也不要擠在一起！'],
  ],
  '13-4': [
    ['vivi', '小影！我們不要再打了！'],
    ['shade', '為什麼？你站在光裡，大家都看得到你。我永遠只能跟在你後面。'],
    ['master', '孩子，影子會在，是因為有光照著她呀。'],
    ['shade', '……那我就把天上的光，全部打下來！'],
    ['owl', '小影本人就是核心！她會一直放影子魔法、叫流星雨，血少時張開影子護盾咕！'],
  ],
});
// 第十四章開場
const INTRO14 = [
  ['owl', '咕嗚……好冷！才一個晚上，整個世界都結冰了咕！'],
  ['master', '北邊的霜雪之國，有一位雪姬。她讓雪一直下，不肯讓春天來。'],
  ['yuki', '不准過來！春天一來，我的雪人朋友們就會融化不見了！'],
  ['shade', '維維，我也一起去！影子在雪地上，看得最清楚了。'],
  ['vivi', '雪姬，我們不是來搶走冬天的！可是大家都快凍僵了！'],
  ['owl', '雪姬會在路上蓋雪牆，還會吹暴風雪。大家多穿一點咕！'],
];
// 第十五章開場
const INTRO15 = [
  ['yuki', '維維！你看天上，月亮……一天比一天小了！'],
  ['owl', '咕！有一隻好大好大的黑貓，正在舔月亮！'],
  ['cat', '喵～這塊牛奶餅乾好香喔。吃完了，就再也不用一個人看月亮了。'],
  ['master', '月亮不見了，大家晚上就再也做不了好夢……這是最後的戰鬥了。'],
  ['vivi', '大家，一起出發吧！把月亮還給天空！'],
  ['owl', '月蝕的時候天會黑掉，塔會偷襲！按 G 叫我飛過去照亮咕！'],
];
Object.assign(STORIES, {
  '14-1': [
    ['owl', '雪松上都是雪……路上怎麼有一道冰牆咕？'],
    ['yuki', '雪牆，長出來！不准你們再往前走了！'],
    ['moen', '地上的夥伴要把雪牆敲破才過得去。巨人和攻城槌敲得最快。'],
    ['vivi', '會飛的夥伴可以直接飛過去！落雷也能把牆劈碎！'],
  ],
  '14-2': [
    ['vivi', '好大的冰湖……路分成兩條了。'],
    ['yuki', '呼——暴風雪，吹起來吧！'],
    ['moen', '暴風雪的時候，夥伴會走得很慢，天上飛的更慢。'],
    ['owl', '看到雪花警告就用加速術，加速的夥伴不怕風雪咕！'],
  ],
  '14-3': [
    ['owl', '洞頂上掛滿了冰柱……好像隨時會掉下來咕。'],
    ['yuki', '冰柱塔！跑最前面的，先凍起來！'],
    ['moen', '冰柱塔會凍住跑最前面的地面夥伴，巨大的夥伴只會凍一下下。'],
    ['vivi', '那就讓星殼龜、魔像走前面，幫大家擋冰柱！'],
  ],
  '14-4': [
    ['vivi', '雪姬！雪人朋友們融化以後，明年冬天還會再回來的！'],
    ['yuki', '騙人！它們每一次都不見了，只剩下我一個！'],
    ['shade', '我以前也以為，只有我一個人。可是維維一直都在。'],
    ['yuki', '……我不要聽！全部、全部凍起來！'],
    ['owl', '雪姬本人就是核心！雪牆、暴風雪一起來，血少時張開冰晶護盾咕！'],
  ],
  '15-1': [
    ['owl', '月光下的屋頂……咦，月亮怎麼一下子不見了咕？'],
    ['cat', '喵～月亮先躲起來一下。黑黑的，貓咪最喜歡了。'],
    ['moen', '月蝕的時候，塔都藏進黑暗裡，還會偷襲。'],
    ['vivi', '咕咕，看你的了！把塔照出來！'],
  ],
  '15-2': [
    ['vivi', '到處都是毛線……這裡是月貓王的遊樂場！'],
    ['cat', '毛線球滾過去喵！一整排撞回去！'],
    ['moen', '毛線球塔會沿著路往回滾，把一整排地面夥伴撞回去。'],
    ['owl', '夥伴不要排成一長條！派會飛的、或分兩條路走咕！'],
  ],
  '15-3': [
    ['owl', '天上的銀河……流出來變成牛奶河了咕！'],
    ['cat', '喵——牛奶河，倒著流！'],
    ['moen', '河水一下往前流、一下倒流，還會有月蝕。'],
    ['vivi', '順流的時候，大家一口氣衝過去！'],
  ],
  '15-4': [
    ['vivi', '月貓王！月亮不是餅乾，是大家晚上一起看的燈！'],
    ['cat', '……每天晚上，我都一個人坐在屋頂上看月亮。'],
    ['cat', '把它吃掉的話，月亮就永遠是我的，我就不會一個人了。'],
    ['nox', '我也想過把星星都拉進自己的地方。可是那樣，只會更孤單。'],
    ['owl', '月貓王本人就是核心！貓掌會把一群夥伴撥回去，最後一戰了咕！'],
  ],
});
const ENDING14 = [
  ['yuki', '……我的雪牆，全部化掉了。'],
  ['vivi', '雪姬，你看——（維維把自己的紅圍巾，圍在雪姬的脖子上）'],
  ['yuki', '好暖和……可是，我是雪做的，會融化的。'],
  ['master', '雪融化成水，水變成雲，雲到了冬天，又會變成雪。它們從來沒有離開過喔。'],
  ['shade', '就像影子一樣。天黑的時候看不見，可是一直都在。'],
  ['yuki', '……那，明年冬天，我可以再堆一次雪人嗎？大家一起？'],
  ['vivi', '當然！我們每年都來陪你堆！'],
  ['owl', '第十四章　完。春天的風吹來了……咦？天上的月亮，怎麼缺了一大塊咕？'],
];
const ENDING15 = [
  ['cat', '……喵。月亮，好亮。'],
  ['vivi', '月貓王，你為什麼想把月亮吃掉？'],
  ['cat', '因為每天晚上，只有月亮陪我。我怕哪天它也不見了。'],
  ['yuki', '我以前也是這樣，怕雪人朋友們不見。'],
  ['shade', '我也是，怕永遠只能跟在後面。'],
  ['nox', '我也是，在虛空裡一個人待了好久。'],
  ['master', '所以呀，與其把月亮吃掉，不如邀大家一起來看月亮。'],
  ['vivi', '月貓王，今天晚上，我們在屋頂上開茶會吧！月亮餅乾，大家一起吃！'],
  ['cat', '喵！……一起？真的可以嗎？'],
  ['moen', '當然。這裡的每一個人，都曾經是一個人。現在，我們是一起的。'],
  ['owl', '月亮回到天上，又圓又亮。鐘錶匠、渡鴉、夢魘、諾克斯、小影、雪姬、月貓王……大家都來了咕！'],
  ['vivi', '星帽小法師的冒險，到這裡就結束了。謝謝你，一路陪我走到這裡！'],
  ['owl', '第十五章　完。全部的關卡都打完了！你就是真正的星帽小法師咕！'],
];
const ENDING13 = [
  ['shade', '……我輸了。流星，停下來了。'],
  ['vivi', '小影，你為什麼要把流星拉下來？'],
  ['shade', '因為大家只會抬頭看星星，還有站在光裡的你。從來沒有人低頭看看影子。'],
  ['vivi', '可是，每一次我往前走，你都陪在我旁邊呀。'],
  ['nox', '我在虛空裡也一個人待了好久。後來才知道，只要有人記得你，就不是一個人。'],
  ['master', '光和影子，本來就是一起的。'],
  ['vivi', '小影，回來吧！以後我們一起冒險！'],
  ['shade', '……嗯。這次，我要站在你旁邊，不是後面。'],
  ['owl', '第十三章　完。流星雨變成了好漂亮的流星，大家一起許願咕！……咦，怎麼越來越冷了？'],
];
const ENDING12 = [
  ['nox', '……我的門，關起來了。'],
  ['vivi', '諾克斯，你為什麼要把星星拉進虛空？'],
  ['nox', '虛空裡什麼都沒有。沒有光，也沒有聲音。我只是……想看看星星長什麼樣子。'],
  ['moen', '以前的我，也在那片黑暗裡待過。可是只要抬頭，就看得到星光。'],
  ['night', '我懂的。黑漆漆的地方，一個人真的好冷。'],
  ['master', '那就讓星星每天晚上，往虛空裡也照一點光吧。'],
  ['vivi', '我也會常常來看你！帶著所有的夥伴一起！'],
  ['nox', '……好亮。原來，被星光照到，是暖暖的。'],
  ['owl', '第十二章　完。可是……維維的影子怎麼不見了？前往第十三章「流星之巔」咕！'],
];
// 章節內的第幾關（第九章叫「層」，第十章叫「站」）
function chFirst(ch) { return LEVELS.findIndex(L => L.ch === ch); }
function lvNum(i) { return i - chFirst(LEVELS[i].ch) + 1; }
function lvWord(i) { return LEVELS[i].ch === 9 ? '層' : LEVELS[i].ch === 10 ? '站' : LEVELS[i].ch >= 12 ? '關' : '重'; }
function lvTitle(i) { return '第 ' + lvNum(i) + ' ' + lvWord(i) + '・' + LEVELS[i].name; }
function hit(x, y, w, h, act) { buttons.push({ x, y, w, h, act }); }
function hovered(x, y, w, h) { return !lastTouch && pointer.in && pointer.x >= x && pointer.x <= x + w && pointer.y >= y && pointer.y <= y + h; }
function panel(x, y, w, h, r = 16) {
  rrect(x, y, w, h, r); ctx.fillStyle = 'rgba(30,22,58,.92)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke();
  rrect(x + 3, y + 3, w - 6, h - 6, r - 3); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,228,107,.35)'; ctx.stroke();
}
function bigButton(x, y, w, h, label, act, color = '#fff6e8', size = 24) {
  const hv = hovered(x, y, w, h);
  rrect(x, y + 5, w, h, h / 2.4); ctx.fillStyle = OUT; ctx.fill();
  rrect(x, y + (hv ? 2 : 0), w, h, h / 2.4); fillStroke(color, 4);
  if (hv) { rrect(x + 6, y + 6, w - 12, h * 0.4, h / 4); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); }
  txt(label, x + w / 2, y + h / 2 + (hv ? 3 : 1), size, OUT);
  hit(x, y, w, h, act); buttons[buttons.length - 1].label = label;
}
function clockAt(hour, min) { const total = hour * 60 + Math.floor(Math.max(0, min)); return Math.floor(total / 60) % 24 + ':' + String(total % 60).padStart(2, '0'); }
function fmtClock(min) { return clockAt(CH.hour, Math.min(state === 'play' && G ? matchLimit() : MATCH_MIN, min)); }
function fmtLeft(min) { const left = Math.max(0, Math.ceil((state === 'play' && G ? matchLimit() : MATCH_MIN) - min)); return Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); }
function infoTower() { return G && info != null ? G.towers.find(t => t.id === info) || null : null; }
function drawPortrait(who, x, y, r) {
  circ(x, y, r); fillStroke(WHO_BG[who], 3);
  ctx.save(); circ(x, y, r - 1.5); ctx.clip();
  if (who === 'owl') { const s = r / 22; drawOwl(x, y + 26 * s, T, 0, s); }
  else if (who === 'vivi') { const s = r / 34; drawWizard(x - 3 * s, y + 76 * s + r * 0.28, s, T, 0); }
  else if (who === 'moen') { const s = r / 30; drawMoen(x, y + 94 * s + r * 0.25, s, T); }
  else if (who === 'clock') { const s = r / 21; drawClockmaker(x, y + 64 * s + r * 0.3, s, T); }
  else if (who === 'raven') { const s = r / 22; drawRaven(x - 2 * s, y + 70 * s + r * 0.3, s, T); }
  else if (who === 'master') { const s = r / 24; drawMaster(x, y + 88 * s + r * 0.3, s, T); }
  else if (who === 'night') { const s = r / 56; drawNightmare(x, y + 176 * s + r * 0.12, s, T, { noGlow: true, sad: G && G.over === 'win' && LV.boss === 'night' || state === 'story' && story && story.lines === ENDING11 }); }
  else if (who === 'nox') { const s = r / 40; drawNox(x, y + 158 * s, s, T, { sad: G && G.over === 'win' && LV.boss === 'nox' || state === 'story' && story && story.lines === ENDING12 }); }
  else if (who === 'yuki') { const s = r / 30; drawYuki(x, y + 86 * s + r * 0.12, s, T, { noGlow: true, sad: G && G.over === 'win' && LV.boss === 'yuki' || state === 'story' && story && (story.lines === ENDING14 || story.lines === INTRO15 || story.lines === ENDING15) }); }
  else if (who === 'cat') { const s = r / 50; drawMoonCat(x, y + 132 * s + r * 0.05, s, T, { noGlow: true, sad: G && G.over === 'win' && LV.boss === 'cat' || state === 'story' && story && story.lines === ENDING15 }); }
  else if (who === 'shade') { const s = r / 34; drawShade(x + 3 * s, y + 76 * s + r * 0.28, s, T, { sad: G && G.over === 'win' && LV.boss === 'shade' || state === 'story' && story && story.lines === ENDING13 }); }
  ctx.restore();
}
// 卡片、說明用的夥伴小圖（原點在腳底，面向右）
function drawUnitIcon(type, x, y, s = 1) {
  const e = { age: T, id: ALL_UNITS.indexOf(type) * 3, walk: T * 60, moving: true, swing: 0 };
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (type === 'giant') drawGingerbread(0, 0, 0.36, 0, 1);
  else {
    ctx.scale(-1, 1);
    if (type === 'bandit') { ctx.scale(0.62, 0.62); feet(Math.sin(T * 8)); drawBandit(e); }
    else if (type === 'slime') drawSlime(e, 0.85);
    else if (type === 'crab') { ctx.scale(0.75, 0.75); drawCrab(e); }
    else if (type === 'dragon') { ctx.scale(0.3, 0.3); ctx.translate(-16, 10); drawDragon(e); }
    else if (type === 'wolf') { ctx.scale(0.56, 0.56); drawWolf(e); }
    else if (type === 'shield') { ctx.scale(0.56, 0.56); feet(Math.sin(T * 8)); drawShieldman(e); }
    else if (type === 'bats') { for (const [dx, dy, k] of [[-14, -4, 0.42], [12, -12, 0.42], [0, 4, 0.5]]) { ctx.save(); ctx.translate(dx, dy); ctx.scale(k, k); drawBat(Object.assign({}, e, { id: e.id + dx })); ctx.restore(); } }
    else if (type === 'ghost') { ctx.scale(0.66, 0.66); drawGhost(e); }
    else if (type === 'fairy') drawFairy(0, -24, 1.9, T);
    else if (type === 'ram') { ctx.scale(0.4, 0.4); ctx.translate(20, 0); drawRam(e); }
    else { e.type = type; drawNewUnit(e, true); }
  }
  ctx.restore();
}
function fakeTower(type, i) { return { id: i, x: 0, y: 0, type, lv: 1, aim: Math.PI * 0.85, spin: T + i, fire: 0, swing: 0, jam: 0, build: 0, cd: 1 }; }

// ============================================================
//  上方狀態列
// ============================================================
function roundBtn(x, y, r, icon, act, on) {
  const hv = hovered(x - r, y - r, r * 2, r * 2);
  circ(x, y, r); fillStroke(on ? '#ffe46b' : hv ? '#ffffff' : '#fff6e8', 3);
  ctx.fillStyle = OUT; ctx.strokeStyle = OUT; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (icon === 'pause') { ctx.fillRect(x - 7, y - 8, 5, 16); ctx.fillRect(x + 2, y - 8, 5, 16); }
  else if (icon === 'speed') {
    for (const dx of [-7, 2]) { ctx.beginPath(); ctx.moveTo(x + dx, y - 8); ctx.lineTo(x + dx + 9, y); ctx.lineTo(x + dx, y + 8); ctx.closePath(); ctx.fill(); }
  } else if (icon === 'help') {
    txt('?', x, y + 1, 22, OUT);
  } else if (icon === 'sound') {
    ctx.beginPath(); ctx.moveTo(x - 10, y - 4); ctx.lineTo(x - 5, y - 4); ctx.lineTo(x + 2, y - 10); ctx.lineTo(x + 2, y + 10); ctx.lineTo(x - 5, y + 4); ctx.lineTo(x - 10, y + 4); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 2.5;
    if (save.muted) { ctx.beginPath(); ctx.moveTo(x + 6, y - 5); ctx.lineTo(x + 12, y + 5); ctx.moveTo(x + 12, y - 5); ctx.lineTo(x + 6, y + 5); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(x + 3, y, 6, -0.9, 0.9); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 3, y, 10, -0.9, 0.9); ctx.stroke(); }
  }
  hit(x - r, y - r, r * 2, r * 2, act);
}
function toggleSound() { save.muted = !save.muted; save.musicOff = save.muted; writeSave(); audio(); SFX.click(); }
// ============================================================
//  密技：看不見的按鈕，要在同一個地方連點 3 下（每下間隔 0.6 秒內）才有作用
//  戰鬥：時鐘＝夥伴全部解鎖、糖晶＝+300 糖晶、魔力條＝魔力全滿＋魔法冷卻歸零、
//        維維＝免費再放一次星辰隕落、對手頭像＝對手的金幣歸零
//  商店：星幣＝+100 星幣　　選關：月亮＝開放所有關卡
// ============================================================
const TAP_N = 3, TAP_GAP = 600;
let tapRun = { id: '', n: 0, t: 0 };
function secret(id, x, y, w, h, fn) {
  if (!PARENT.cheats) return;                           // 家長把密技關掉了
  hit(x, y, w, h, () => {
    const now = performance.now();
    tapRun = tapRun.id === id && now - tapRun.t < TAP_GAP ? { id, n: tapRun.n + 1, t: now } : { id, n: 1, t: now };
    if (tapRun.n >= TAP_N) { tapRun = { id: '', n: 0, t: 0 }; if (G) G.cheated = true; fn(); }
  });
}
function cheatFx(x, y, text, color = '#ffe46b') {
  if (G) { burst(x, y, 16, color, 170, 5, 'star'); addText(x, y - 18, text, color, 20); }
  else secretFx.push({ x, y, text, color, t: 0 });
  SFX.star();
}
let secretFx = [];
function drawSecretFx() {
  for (const f of secretFx) { f.t += 1 / 60; ctx.globalAlpha = Math.max(0, 1 - f.t / 1.2); txt(f.text, f.x, f.y - f.t * 40, 22, f.color, 'center', 5); }
  ctx.globalAlpha = 1;
  secretFx = secretFx.filter(f => f.t < 1.2);
}
function battleSecrets() {
  const g = G;
  if (g.over || g.paused) return;
  secret('clock', 14, 10, 56, 52, () => { g.unlockAll = true; cheatFx(42, 90, '密技：夥伴全部解鎖！'); });
  secret('gold', 180, 10, 150, 52, () => { g.gold += 300; cheatFx(230, 90, '密技：+300 糖晶！'); SFX.coin(); });
  secret('mana', 340, 10, 162, 52, () => { g.mp = g.mpMax; for (const k in g.cd) g.cd[k] = 0; cheatFx(420, 90, '密技：魔力全滿！', '#7ad7ff'); });
  secret('vivi', VIVI.x - 30, VIVI.y - 80, 64, 86, () => { const had = g.ult; g.ult = true; if (castSpell('ult')) lastSpellColor = ULT.color; g.ult = had; cheatFx(VIVI.x, VIVI.y - 100, '密技：星辰隕落！'); });
  secret('moen', 148, VIVI.y - 100, 60, 104, () => {      // 營地的黃色旗子：莫恩的召喚秘技
    if (!moenSummon()) cheatFx(178, VIVI.y - 120, '莫恩還在休息（' + Math.ceil(g.moenCd) + ' 秒）', '#c9e8ff');
  });
  secret('foe', 783, 15, 44, 44, () => { g.ai.gold = 0; cheatFx(900, 90, '密技：' + NAMES[CH.foe] + '的金幣沒了！', '#d9b8ff'); });
}
function drawHUD() {
  const g = G;
  panel(10, 8, 500, 56);
  drawClockFace(42, 36, 21, g.min, 3);
  txt(fmtClock(g.min), 72, 27, 24, '#ffffff', 'left', 4);
  const left = matchLimit() - g.min;
  txt((g.endless ? '時間用完倒數 ' : CH.end + '倒數 ') + fmtLeft(g.min), 72, 50, 13, left < 30 && Math.sin(T * 8) > 0 ? '#ff6a8a' : '#ffc2e8', 'left');
  ctx.beginPath(); ctx.arc(198, 36, 19, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - g.incomeT / INCOME_IV));
  ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(255,159,216,.85)'; ctx.stroke();
  drawCrystal(198, 36, 1.1 + g.incomePulse * 0.6);
  const thiefEye = g.thief && g.gold >= THIEF_MIN;            // 沉睡森林：糖晶太多，烏鴉在盯著
  txt(String(Math.floor(g.gold)), 226, 27, 24, thiefEye && Math.sin(T * 8) > 0 ? '#ff9fd8' : '#ffe46b', 'left', 4);
  if (thiefEye) txt('烏鴉在看！', 226 + 16 + String(Math.floor(g.gold)).length * 14, 27, 12, '#ff9fd8', 'left', 3);
  txt('收入 +' + Math.round(BAL.income + g.eco) + '／6秒', 226, 50, 13, '#b8f0c0', 'left');
  txt('魔力', 346, 24, 13, '#bfe8ff', 'left');
  txt(Math.floor(g.mp) + ' / ' + g.mpMax, 496, 24, 13, '#bfe8ff', 'right');
  rrect(346, 34, 150, 16, 8); ctx.fillStyle = '#16102a'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = OUT; ctx.stroke();
  rrect(348, 36, 146 * g.mp / g.mpMax, 12, 6); ctx.fillStyle = '#7ad7ff'; ctx.fill();
  for (const s of LOADOUT().map(id => SPELL[id])) { const x = 348 + 146 * s.cost / g.mpMax; ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x - 1, 36, 2, 12); }
  panel(770, 8, 500, 56);
  drawPortrait(CH.foe, 804, 36, 21);
  const B = g.boss, busy = B && (B.shield > 0 || B.wind > 0 || B.storm > 0 || (B.kind === 'night' && g.seal > 0) || !!B.hand || (B.kind === 'shade' && g.mimic && !!g.mimic.cast) || (B.kind === 'cat' && !!B.paw) || (B.kind === 'yuki' && g.bliz && g.bliz.on > 0));
  let label = CH.core;
  if (B && B.kind === 'clock') label = B.shield > 0 ? '鐘錶匠・齒輪護盾中！' : B.wind > 0 ? '鐘錶匠・上緊發條中！' : '鐘錶匠';
  else if (B && B.kind === 'raven') label = B.shield > 0 ? '渡鴉・夜帆護盾中！' : B.storm > 0 ? '渡鴉・黑羽風暴中！' : '渡鴉';
  else if (B && B.kind === 'nox') label = B.shield > 0 ? '諾克斯・虛空護盾中！' : B.hand ? '諾克斯・虛空之手！' : '諾克斯';
  else if (B && B.kind === 'yuki') label = B.shield > 0 ? '雪姬・冰晶護盾中！' : g.bliz && g.bliz.on > 0 ? '雪姬・暴風雪！' : '雪姬';
  else if (B && B.kind === 'cat') label = B.shield > 0 ? '月貓王・月光護盾中！' : B.paw ? '月貓王・貓貓拳！' : '月貓王';
  else if (B && B.kind === 'shade') label = B.shield > 0 ? '小影・影子護盾中！' : g.mimic && g.mimic.cast ? '小影・影子魔法！' : '小影';
  else if (B) label = B.shield > 0 ? '夢魘・荊棘護盾中！' : g.seal > 0 ? '夢魘・封印魔法中！' : '夢魘';
  if (g.endless) label = '無盡・第 ' + (g.endless.cores + 1) + ' 座' + CH.core + (g.endless.tdm > 1.01 ? '・塔 ×' + g.endless.tdm.toFixed(1) : '');
  txt(label, 836, 23, 13, busy || (g.endless && g.endless.fx > 0 && Math.sin(T * 10) > 0) ? '#ffd88a' : '#ffffff', 'left');
  txt(Math.ceil(g.core.hp) + ' / ' + g.core.max, 1126, 23, 13, '#ffc2e8', 'right');
  rrect(836, 33, 290, 18, 9); ctx.fillStyle = '#16102a'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = OUT; ctx.stroke();
  rrect(838, 35, 286 * g.core.hp / g.core.max, 14, 7); ctx.fillStyle = g.core.flash > 0 ? '#ffffff' : g.boss && g.boss.shield > 0 ? '#e0c07a' : '#ff6a8a'; ctx.fill();
  if (g.boss) for (const f of g.boss.phases) { const x = 838 + 286 * f; ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 1, 35, 2, 14); }
  drawNightCoin(1152, 30, 1.05);
  txt(String(Math.floor(g.ai.gold)), 1168, 30, 18, '#d9b8ff', 'left', 4);
  const seen = g.towers.filter(t => !t.hidden).length, hid = g.towers.length - seen;
  txt((CH.n === 10 ? '渡鴉金幣・' : CH.n === 12 ? '虛空金幣・' : '夢魘金幣・') + seen + ' 座塔' + (hid ? '＋霧裡 ?' : ''), 1142, 52, 11, '#c9b8e8', 'left');
  if (!g.over) {
    roundBtn(556, 36, 21, 'pause', () => { g.paused = true; aim = null; SFX.click(); });
    roundBtn(612, 36, 21, 'speed', () => { g.speed = g.speed === 1 ? 2 : 1; SFX.click(); }, g.speed === 2);
    roundBtn(668, 36, 21, 'help', () => { showHelp = true; aim = null; SFX.click(); });
    roundBtn(724, 36, 21, 'sound', toggleSound);
  }
  battleSecrets();
  if (petUltReady() && !G.paused) { hit(PET_POS.x - 32, PET_POS.y - 100, 56, 124, () => { if (!petUlt()) SFX.fizzle(); }); buttons[buttons.length - 1].label = '合體技'; }
}

// ============================================================
//  下方：出兵卡與魔法按鈕
// ============================================================
// 下方的魔法按鈕：帶上場的魔法（最多 4 種，鍵盤 Q W E A）＋星辰隕落（R）
function spellBtns() {
  const L = LOADOUT(), n = L.length, four = n >= 4, step = four ? 80 : 92, x0 = four ? 710 : 722, r = four ? 36 : 38;
  const out = L.map((id, i) => ({ id, x: x0 + i * step, r, key: SLOT_KEYS[i] }));
  out.push({ id: 'ult', x: x0 + n * step + (four ? 4 : 8), r: four ? 39 : 42, key: 'R' });
  return out;
}
function cardAt(i) { const n = TEAM().length, step = Math.min(130, 666 / Math.max(5, n)); return { x: 10 + i * step, y: BAR_Y + 8, w: step - 8, h: 104 }; }
function drawCard(type, i) {
  const D = UNIT[type], c = cardAt(i), { x, w, h } = c, fl = cardFlash[type] || 0, y = c.y + (fl > 0 ? 3 : 0);
  const locked = unitLocked(type), afford = G.gold >= D.cost, hv = hovered(c.x, c.y, w, h);
  rrect(x, y, w, h, 14); fillStroke(locked ? '#9a90b0' : '#fff6e8', 3.5);
  ctx.save(); rrect(x + 5, y + 5, w - 10, 62, 10); ctx.clip();
  ctx.fillStyle = locked ? '#7a7090' : '#ffe6f2'; ctx.fillRect(x, y, w, 70);
  drawGlow(x + w / 2, y + 44, 40, '#ffffff', 0.6);
  drawUnitIcon(type, x + w / 2, y + 66, 1);
  ctx.restore();
  txt(D.name, x + w / 2, y + 79, 15, OUT);
  drawCrystal(x + w / 2 - 20, y + 95, 0.7);
  txt(String(D.cost), x + w / 2 - 8, y + 96, 17, afford ? OUT : '#e8484f', 'left');
  rrect(x + w - 44, y + 8, 38, 18, 9); ctx.fillStyle = '#7be38a'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = OUT; ctx.stroke();
  txt('+' + D.eco, x + w - 25, y + 17.5, 12, OUT);
  circ(x + 16, y + 17, 10); ctx.fillStyle = OUT; ctx.fill();
  txt(String(i + 1), x + 16, y + 17.5, 12, '#ffffff');
  const lv = ulv(type);
  if (lv > 1) for (let k = 0; k < lv; k++) drawStar(x + 14 + k * 15, y + 56, 6.5, lv >= 3 ? '#ffe46b' : '#fff6c0', OUT, 1.5);
  if (D.copy && !locked) {                              // 小影：右下角顯示會變成誰
    const to = G.lastSent || 'bandit';
    circ(x + w - 20, y + 48, 15); fillStroke('#efe6ff', 2);
    ctx.save(); circ(x + w - 20, y + 48, 13); ctx.clip(); ctx.globalAlpha = 0.85; drawUnitIcon(to, x + w - 20, y + 60, 0.42); ctx.restore();
  }
  if (!locked && !afford) { rrect(x, y, w, h, 14); ctx.fillStyle = 'rgba(40,28,70,.28)'; ctx.fill(); }
  if (locked) {
    rrect(x, y, w, h, 14); ctx.fillStyle = 'rgba(30,22,58,.7)'; ctx.fill();
    drawLock(x + w / 2, y + 38, 1.1);
    txt(fmtClock(D.unlock) + ' 解鎖', x + w / 2, y + 80, 15, '#ffffff', 'center', 4);
  }
  if (hv && !locked) { rrect(x, y, w, h, 14); ctx.lineWidth = 4; ctx.strokeStyle = '#ffe46b'; ctx.stroke(); }
  if (fl > 0) { rrect(x, y, w, h, 14); ctx.fillStyle = `rgba(255,255,255,${fl * 2})`; ctx.fill(); }
  hit(c.x, c.y, w, h, () => {
    if (G.paused || G.over) return;
    if (send(type)) hold = { type, t: 0.42 };
    else if (unitLocked(type)) { SFX.fizzle(); say('owl', D.name + '要到 ' + fmtClock(D.unlock) + ' 才會來幫忙咕！', 2.5); }
    else SFX.fizzle();
  });
}
function drawSpellBtn(b) {
  const isUlt = b.id === 'ult', S = isUlt ? ULT : SPELL[b.id], r = b.r, y = BAR_Y + 56;
  const ready = spellReady(b.id), aiming = aim === b.id, hv = hovered(b.x - r, y - r, r * 2, r * 2);
  if (aiming) drawGlow(b.x, y, r + 34, S.color, 0.9 + Math.sin(T * 8) * 0.1);
  circ(b.x, y, r); fillStroke(isUlt ? '#fff2b0' : '#fff6e8', aiming ? 5 : 3.5);
  if (hv && ready) { circ(b.x, y, r - 4); ctx.lineWidth = 3; ctx.strokeStyle = S.color; ctx.stroke(); }
  drawSpellIcon(S.icon, b.x, y - 5, 1.3);
  if (!isUlt && slv(b.id) > 1) for (let k = 0; k < slv(b.id); k++) drawStar(b.x + r - 10 - k * 11, y - r + 8, 5, sStar(b.id) ? '#ffe46b' : '#fff6c0', OUT, 1.2);
  if (!isUlt && G.cd[b.id] > 0) {
    ctx.beginPath(); ctx.moveTo(b.x, y); ctx.arc(b.x, y, r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * G.cd[b.id] / spellCd(b.id)); ctx.closePath();
    ctx.fillStyle = 'rgba(30,22,58,.6)'; ctx.fill();
    txt(String(Math.ceil(G.cd[b.id])), b.x, y - 4, 22, '#ffffff', 'center', 5);
  } else if (!ready) { circ(b.x, y, r - 2); ctx.fillStyle = 'rgba(30,22,58,.5)'; ctx.fill(); }
  if (!isUlt && G.seal > 0) {                           // 夢魘的封印：鎖鏈纏住魔法
    ctx.save(); ctx.strokeStyle = '#ff9fd8'; ctx.lineWidth = 4;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(b.x - r * 0.75, y - r * 0.75 * sd); ctx.lineTo(b.x + r * 0.75, y + r * 0.75 * sd); ctx.stroke(); }
    ctx.restore();
    drawLock(b.x, y - 4, 0.9);
    txt(Math.ceil(G.seal) + '', b.x + r - 8, y - r + 10, 14, '#ffffff', 'center', 4);
  }
  const label = isUlt ? (G.ult ? '每場一次' : '用過了') : S.cost + ' 魔力';
  rrect(b.x - 30, y + r - 16, 60, 20, 10); ctx.fillStyle = isUlt ? '#ffd84d' : (G.mp >= S.cost ? '#7ad7ff' : '#9a90b0'); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = OUT; ctx.stroke();
  txt(label, b.x, y + r - 5.5, 12, OUT);
  circ(b.x - r + 6, y - r + 8, 10); ctx.fillStyle = OUT; ctx.fill();
  txt(b.key, b.x - r + 6, y - r + 8.5, 12, '#ffffff');
  hit(b.x - r, y - r, r * 2, r * 2, () => {
    if (G.paused || G.over) return;
    if (isUlt) { if (castSpell('ult')) { lastSpellColor = ULT.color; aim = null; } else SFX.fizzle(); return; }
    if (aim === b.id) { aim = null; SFX.click(); return; }
    if (!ready) { SFX.fizzle(); return; }
    aim = b.id; info = null; SFX.click();
  });
}
function drawBar() {
  ctx.fillStyle = 'rgba(30,22,58,.97)'; ctx.fillRect(0, BAR_Y, W, H - BAR_Y);
  ctx.fillStyle = 'rgba(255,228,107,.55)'; ctx.fillRect(0, BAR_Y, W, 3);
  TEAM().forEach((type, i) => drawCard(type, i));
  for (const b of spellBtns()) drawSpellBtn(b);
  const hx = 1080;
  if (G.owl) { drawOwlPanel(); return; }
  if (ROUTES.length > 1) {
    bigButton(hx, BAR_Y + 8, 186, 40, '怎麼玩', () => { showHelp = true; aim = null; SFX.click(); }, '#fff6e8', 17);
    bigButton(hx, BAR_Y + 56, 186, 46, '換路：' + (G.route === 0 ? '上路' : '下路') + '（T）', () => { if (setRoute()) SFX.click(); }, G.routeFlash > 0 ? '#ffffff' : '#ffe46b', 17);
  } else {
    bigButton(hx, BAR_Y + 14, 186, 44, '怎麼玩', () => { showHelp = true; aim = null; SFX.click(); }, '#fff6e8', 18);
    txt('場上夥伴 ' + G.units.length + '　待出發 ' + G.queue.length, hx + 93, BAR_Y + 84, 13, '#c9b8e8');
  }
}
// 第十章：右下角是咕咕（偵察、升級；雙路線的關卡再加換路）
const OWL_BTN = { x: 1116, y: BAR_Y + 54, r: 38 };
function owlAim() {
  if (G.paused || G.over) return;
  if (aim === 'owl') { aim = null; SFX.click(); return; }
  if (!owlReady()) { SFX.fizzle(); return; }
  aim = 'owl'; info = null; SFX.click();
}
function owlUpBtn() { if (G.paused || G.over) return; if (!owlUpgrade()) SFX.fizzle(); }
function drawOwlPanel() {
  const O = G.owl, L = OWL_LV[O.lv], b = OWL_BTN, ready = owlReady(), aiming = aim === 'owl', hv = hovered(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
  if (aiming) drawGlow(b.x, b.y, b.r + 34, '#fff3c0', 0.9 + Math.sin(T * 8) * 0.1);
  circ(b.x, b.y, b.r); fillStroke('#fff6e8', aiming ? 5 : 3.5);
  if (hv && ready) { circ(b.x, b.y, b.r - 4); ctx.lineWidth = 3; ctx.strokeStyle = '#ffd88a'; ctx.stroke(); }
  ctx.save(); circ(b.x, b.y, b.r - 2); ctx.clip();
  ctx.fillStyle = '#ffe9c8'; ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
  drawOwl(b.x, b.y + 24, T, O.state === 'home' ? 0 : 1, 1.15);
  ctx.restore();
  if (O.cd > 0) {
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.arc(b.x, b.y, b.r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * O.cd / L.cd); ctx.closePath();
    ctx.fillStyle = 'rgba(30,22,58,.6)'; ctx.fill();
    txt(String(Math.ceil(O.cd)), b.x, b.y - 4, 22, '#ffffff', 'center', 5);
  }
  rrect(b.x - 34, b.y + b.r - 16, 68, 20, 10); ctx.fillStyle = ready ? '#ffd88a' : '#9a90b0'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = OUT; ctx.stroke();
  txt('偵察', b.x, b.y + b.r - 5.5, 12, OUT);
  circ(b.x - b.r + 6, b.y - b.r + 8, 10); ctx.fillStyle = OUT; ctx.fill();
  txt('G', b.x - b.r + 6, b.y - b.r + 8.5, 12, '#ffffff');
  for (let i = 0; i < 3; i++) drawStar(b.x - 4 + i * 13, b.y - b.r - 1, 6, i < O.lv ? '#ffe46b' : '#5a5078', OUT, 1.5);
  hit(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2, owlAim);
  // 升級
  const ux = 1164, uw = 104, two = ROUTES.length > 1, uh = two ? 44 : 56, uy = BAR_Y + 10;
  const cost = owlUpCost(), can = cost && G.gold >= cost, uhv = hovered(ux, uy, uw, uh);
  rrect(ux, uy, uw, uh, 14); fillStroke(!cost ? '#d9cfe8' : can ? (uhv ? '#fff2b0' : '#ffe46b') : '#bfb4d4', 3);
  if (cost) {
    txt('升級 Lv' + (O.lv + 1), ux + uw / 2, uy + (two ? 14 : 18), 14, OUT);
    drawCrystal(ux + uw / 2 - 18, uy + (two ? 32 : 39), 0.6);
    txt(String(cost), ux + uw / 2 - 8, uy + (two ? 32 : 39), 15, can ? OUT : '#c0304a', 'left');
    circ(ux + uw - 10, uy + 10, 9); ctx.fillStyle = OUT; ctx.fill(); txt('U', ux + uw - 10, uy + 10.5, 11, '#ffffff');
  } else txt('咕咕滿級！', ux + uw / 2, uy + uh / 2, 14, OUT);
  hit(ux, uy, uw, uh, owlUpBtn);
  if (two) bigButton(ux, BAR_Y + 62, uw, 42, '換路（T）', () => { if (setRoute()) SFX.click(); }, G.routeFlash > 0 ? '#ffffff' : '#bfe8ff', 15);
  else txt('場上 ' + G.units.length + '・待出發 ' + G.queue.length, ux + uw / 2, BAR_Y + 88, 12, '#c9b8e8');
}
function drawTooltip() {
  if (lastTouch || !pointer.in || pointer.y < BAR_Y) return;
  let title = '', sub = '', body = '', foot = '', x = 0, extra = '';
  TEAM().forEach((type, i) => {
    const c = cardAt(i);
    if (hovered(c.x, c.y, c.w, c.h)) {
      const D = UNIT[type];
      const lv = ulv(type), n = D.group || 0, kid = D.kid ? UNIT[D.kid] : D;
      title = D.name + (lv > 1 ? '  Lv' + lv : ''); sub = D.from; x = c.x;
      body = udesc(type);
      if (starOn(type)) extra = '★ ' + STAR_SKILL[type].name + '：' + sdesc(type);
      foot = `費用 ${D.cost}・收入 +${D.eco}・血量 ${Math.round(kid.hp * ULV_HP[lv - 1])}${n ? ' ×' + n : ''}・打到核心 -${D.breach + (type === 'ram' && starOn('ram') ? 6 : 0)}`;
    }
  });
  for (const b of spellBtns()) {
    const r = b.r;
    if (hovered(b.x - r, BAR_Y + 56 - r, r * 2, r * 2)) {
      const S = b.id === 'ult' ? ULT : SPELL[b.id];
      title = S.name; sub = '按 ' + b.key; body = S.desc; x = b.x - 160;
      foot = b.id === 'ult' ? '不用魔力，每場只能用一次' : `Lv${slv(b.id)}・消耗 ${S.cost} 魔力・冷卻 ${spellCd(b.id)} 秒・選好後點地圖施放`;
      if (b.id !== 'ult' && sStar(b.id)) extra = '★ ' + SPELL_STAR[b.id].name + '：' + SPELL_STAR[b.id].desc;
    }
  }
  if (G.owl) {
    const b = OWL_BTN, L = OWL_LV[G.owl.lv];
    if (hovered(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2)) {
      title = '咕咕偵察'; sub = '按 G・Lv' + G.owl.lv; x = b.x - 300;
      body = '點地圖，咕咕會飛過去照亮一圈，看穿霧裡的塔' + (L.scare ? '，還會把它們嚇得停擺 ' + L.scare + ' 秒' : '') + (L.moon ? '；照亮的地方夥伴少受 25% 傷害' : '') + '。';
      foot = `照亮半徑 ${L.r}・持續 ${L.dur} 秒・冷卻 ${L.cd} 秒`;
    }
    if (hovered(1164, BAR_Y + 10, 104, ROUTES.length > 1 ? 44 : 56)) {
      const n = G.owl.lv, nx = OWL_LV[n + 1];
      title = '升級咕咕'; sub = n < 3 ? '按 U' : '已經滿級'; x = W - 350;
      body = n === 1 ? '二級：照得更大更久，照到的塔會嚇一跳、停擺 1.5 秒。' : n === 2 ? '三級：月光羽毛，照亮的地方夥伴少受 25% 傷害；驚嚇變成 2.5 秒。' : '咕咕已經是最強的貓頭鷹了！';
      foot = nx ? `花 ${owlUpCost()} 糖晶（不會增加收入）` : '';
    }
  }
  if (!title) return;
  x = Math.max(10, Math.min(W - 350, x));
  const nLines = str => { if (!str) return 0; ctx.font = `900 14px ${FONT}`; let n = 1, line = ''; for (const ch of str) { if (ctx.measureText(line + ch).width > 310 && line) { n++; line = ''; } line += ch; } return n; };
  const nb = Math.max(1, nLines(body)), ne = nLines(extra), h = 66 + (nb + ne) * 18;
  const y = BAR_Y - 10 - h;
  panel(x, y, 340, h);
  txt(title, x + 16, y + 22, 18, '#ffe46b', 'left');
  ctx.font = `900 18px ${FONT}`;
  txt(sub, x + 26 + ctx.measureText(title).width, y + 23, 13, '#c9b8e8', 'left');
  wrapText(body, x + 16, y + 48, 310, 18, 14, '#ffffff');
  if (extra) wrapText(extra, x + 16, y + 48 + nb * 18, 310, 18, 14, '#ffe9a0');
  txt(foot, x + 16, y + h - 14, 12, '#b8f0c0', 'left');
}

// ============================================================
//  戰場上的提示：施法預覽、塔的資訊、對話、警告
// ============================================================
function drawAimPreview() {
  if (!aim || aim === 'ult') return;
  if (aim === 'owl') return drawOwlAim();
  const S = SPELL[aim], SR = spellR(aim);
  if (pointer.in && !lastTouch && pointer.y > HUD_H && pointer.y < BAR_Y) {
    const { x, y } = pointer;
    circ(x, y, SR); ctx.fillStyle = S.color + '22'; ctx.fill();
    ctx.setLineDash([12, 8]); ctx.lineDashOffset = -T * 30; ctx.lineWidth = 3; ctx.strokeStyle = S.color; ctx.stroke(); ctx.setLineDash([]);
    if (aim === 'thunder') {
      let best = null, bd = (SR + 30) * (SR + 30);
      for (const t of G.towers) { const d = dist2(t, { x, y }); if (!t.hidden && d < bd) { bd = d; best = t; } }
      const rod = best && coveredBy('rod', best);
      if (rod) { ell(rod.x, rod.y - 2, 34, 12); ctx.lineWidth = 3; ctx.strokeStyle = '#ff8a8a'; ctx.stroke(); txt('會被避雷針引走！', rod.x, rod.y - 130, 14, '#ff9f9f', 'center', 4); }
      else if (best) { ell(best.x, best.y - 2, 34, 12); ctx.lineWidth = 3; ctx.strokeStyle = S.color; ctx.stroke(); }
    } else if (TOWER_SPELLS.includes(aim)) {
      for (const t of G.towers) if (!t.hidden && (aim !== 'starlock' || LOCK_T.includes(t.type)) && dist2(t, { x, y }) <= (SR + 20) * (SR + 20)) { ell(t.x, t.y - 2, 34, 12); ctx.lineWidth = 3; ctx.strokeStyle = S.color; ctx.stroke(); }
    } else {
      for (const u of G.units) {
        const D = UNIT[u.type], dy = D.air ? Math.min(Math.abs(u.y - y), Math.abs(u.y - FLY - y)) : Math.abs(u.y - y);
        if ((u.x - x) * (u.x - x) + dy * dy <= SR * SR) { circ(u.x, u.y - (D.air ? FLY : 0) - D.h * 0.5, D.h * 0.6 + 4); ctx.lineWidth = 2; ctx.strokeStyle = S.color; ctx.stroke(); }
      }
    }
  }
  const msg = '點地圖施放「' + S.name + '」・再點一次按鈕取消';
  ctx.font = `900 16px ${FONT}`;
  const w = ctx.measureText(msg).width + 40;
  rrect(W / 2 - w / 2, BAR_Y - 44, w, 34, 17); fillStroke('rgba(30,22,58,.9)', 2.5, S.color);
  txt(msg, W / 2, BAR_Y - 26, 16, '#ffffff');
}
function drawOwlAim() {
  const r = OWL_LV[G.owl.lv].r;
  if (pointer.in && !lastTouch && pointer.y > HUD_H && pointer.y < BAR_Y) {
    const { x, y } = pointer;
    circ(x, y, r); ctx.fillStyle = 'rgba(255,243,192,.12)'; ctx.fill();
    ctx.setLineDash([12, 8]); ctx.lineDashOffset = -T * 30; ctx.lineWidth = 3; ctx.strokeStyle = '#fff3c0'; ctx.stroke(); ctx.setLineDash([]);
  }
  const msg = '點地圖，咕咕會飛過去照亮那裡・再點一次按鈕取消';
  ctx.font = `900 16px ${FONT}`;
  const w = ctx.measureText(msg).width + 40;
  rrect(W / 2 - w / 2, BAR_Y - 44, w, 34, 17); fillStroke('rgba(30,22,58,.9)', 2.5, '#fff3c0');
  txt(msg, W / 2, BAR_Y - 26, 16, '#ffffff');
}
function drawInfo() {
  const t = infoTower();
  if (!t) return;
  if (t.hidden) { info = null; return; }
  const D = tdef(t.type), w = 256, h = 132;
  let x = t.x + 46, y = t.y - 150;
  if (x + w > W - 10) x = t.x - 46 - w;
  y = Math.max(HUD_H + 6, Math.min(BAR_Y - h - 6, y));
  panel(x, y, w, h);
  txt(D.name, x + 16, y + 22, 19, '#ffe46b', 'left');
  for (let i = 0; i < 3; i++) drawStar(x + w - 58 + i * 18, y + 22, 7, i < t.lv ? '#ffe46b' : '#4a3d6b', OUT, 1.5);
  txt('・' + D.hits, x + 16, y + 50, 14, '#ffffff', 'left');
  txt('・' + D.shell, x + 16, y + 72, 14, '#ffffff', 'left');
  wrapText(D.desc, x + 16, y + 96, w - 30, 18, 13, '#c9b8e8');
  let st = '';
  if (t.build > 0) st = t.upgrading ? '升級中，暫時不會攻擊' : '施工中';
  else if (t.jam > 0 && t.jamMax < 50) st = '停擺中，還剩 ' + t.jam.toFixed(1) + ' 秒';
  else if (t.fog || t.type === 'horn') st = '霧裡的塔：沒被照到時會偷襲（傷害 ×' + BAL.ambush + '）';
  if (st) txt(st, x + 16, y + 120, 12, '#9fe6ff', 'left');
}
function toastTick(dt) {
  if (!G.toast && G.toastQ.length) G.toast = G.toastQ.shift();
  if (G.toast) { G.toast.t += dt; if (G.toast.t >= G.toast.dur) G.toast = null; }
}
function drawToast() {
  const q = G.toast;
  if (!q) return;
  const a = Math.max(0, Math.min(1, q.t * 6, (q.dur - q.t) * 4));
  ctx.save(); ctx.globalAlpha = a;
  const w = 640, x = W / 2 - w / 2, y = HUD_H + 8 - (1 - Math.min(1, q.t * 6)) * 10;
  ctx.font = `900 17px ${FONT}`;
  const lines = [];
  let line = '';
  for (const ch of q.text) { if (ctx.measureText(line + ch).width > w - 110 && line) { lines.push(line); line = ''; } line += ch; }
  if (line) lines.push(line);
  const h = 30 + lines.length * 22;
  rrect(x, y, w, h, 18); fillStroke('#fff6e8', 3.5);
  drawPortrait(q.who, x + 36, y + h / 2, 24);
  txt(NAMES[q.who], x + 72, y + 16, 12, '#8a6a9a', 'left');
  lines.forEach((l, i) => txt(l, x + 72, y + 36 + i * 22, 17, OUT, 'left'));
  ctx.restore();
}
function drawWarn() {
  if (G.over) return;
  const r = G.rewind, R = G.thief;
  if (r.warned && r.list.length) {
    const sec = Math.max(0, (r.list[0] - G.min) * MIN_SEC);
    ctx.save(); ctx.globalAlpha = 0.85 + Math.sin(T * 10) * 0.15;
    if (CH.n === 10) {
      rrect(W / 2 - 240, 166, 480, 60, 20); fillStroke('rgba(30,70,140,.92)', 3, '#bfe8ff');
      ctx.strokeStyle = '#bfe8ff'; ctx.lineWidth = 4;
      for (let k = 0; k < 2; k++) { ctx.beginPath(); for (let i = 0; i <= 8; i++) ctx.lineTo(W / 2 - 222 + i * 5, 190 + k * 12 + Math.sin(T * 8 + i) * 3); ctx.stroke(); }
      txt('夜潮要來了！夥伴會被沖回去 ' + sec.toFixed(1), W / 2 + 20, 197, 20, '#ffffff', 'center', 5);
    } else {
      rrect(W / 2 - 240, 166, 480, 60, 20); fillStroke('rgba(90,40,150,.92)', 3, '#e0ccff');
      drawClockFace(W / 2 - 200, 196, 20, -T * 400, 2.5);
      txt('夢魘要倒轉時間了！夥伴會被拉回去 ' + sec.toFixed(1), W / 2 + 20, 197, 20, '#ffffff', 'center', 5);
    }
    ctx.restore();
  } else if (G.boss && G.boss.kind === 'night' && G.boss.warned) {
    ctx.save(); ctx.globalAlpha = 0.85 + Math.sin(T * 10) * 0.15;
    rrect(W / 2 - 250, 166, 500, 60, 20); fillStroke('rgba(70,20,90,.94)', 3, '#ff9fd8');
    drawSpellIcon('barrier', W / 2 - 212, 196, 0.9);
    txt('夢魘要封印魔法了！快把魔法用掉 ' + Math.max(0, G.boss.sealT).toFixed(1), W / 2 + 20, 197, 20, '#ffffff', 'center', 5);
    ctx.restore();
  } else if (R && R.warned && G.gold >= THIEF_MIN) {
    ctx.save(); ctx.globalAlpha = 0.85 + Math.sin(T * 10) * 0.15;
    rrect(W / 2 - 250, 166, 500, 60, 20); fillStroke('rgba(40,30,70,.94)', 3, '#ff9fd8');
    drawCrystal(W / 2 - 212, 196, 1.2);
    txt('烏鴉要來偷糖晶了！快把糖晶派出去 ' + Math.max(0, R.t).toFixed(1), W / 2 + 20, 197, 20, '#ffffff', 'center', 5);
    ctx.restore();
  }
}

// ============================================================
//  暫停、結算、說明
// ============================================================
function startGame(level = G ? G.level : save.sel, endless = !!(G && G.endless)) {
  newGame(level, save.diff, endless);
  G.tipIdx = Math.floor(Math.random() * LOSE_TIPS.length);
  state = 'play'; aim = null; info = null; hold = null; showHelp = false;
  setMusic(LV.boss ? 'boss' : CH.music);
}
// 進入某一層：第一次來先看這層的對話
function enterLevel(i) {
  save.sel = i; writeSave();
  loadLevel(i);
  const id = LEVELS[i].id;
  const go = () => { if (!save.seen[id]) playStory(STORIES[id], () => { save.seen[id] = true; writeSave(); startGame(i); }); else startGame(i); };
  // 第一次進第十章，先看第十章的開場
  if (LEVELS[i].ch === 10 && !save.seenIntro10) playStory(INTRO10, () => { save.seenIntro10 = true; writeSave(); go(); });
  else if (LEVELS[i].ch === 11 && !save.seenIntro11) playStory(INTRO11, () => { save.seenIntro11 = true; writeSave(); go(); });
  else if (LEVELS[i].ch === 12 && !save.seenIntro12) playStory(INTRO12, () => { save.seenIntro12 = true; writeSave(); go(); });
  else if (LEVELS[i].ch === 13 && !save.seenIntro13) playStory(INTRO13, () => { save.seenIntro13 = true; writeSave(); go(); });
  else if (LEVELS[i].ch === 14 && !save.seenIntro14) playStory(INTRO14, () => { save.seenIntro14 = true; writeSave(); go(); });
  else if (LEVELS[i].ch === 15 && !save.seenIntro15) playStory(INTRO15, () => { save.seenIntro15 = true; writeSave(); go(); });
  else go();
}
function goTitle() {
  state = 'title'; aim = null; info = null; hold = null; showHelp = false; G = null;
  if (LV_IDX !== 0) loadLevel(0);
  demo = null;
  setMusic('title');
}
function goLevels() {
  state = 'levels'; aim = null; info = null; hold = null; showHelp = false; G = null; savePanel = null;
  setMusic('title');
}
function drawPause() {
  buttons = [];
  ctx.fillStyle = 'rgba(16,10,34,.62)'; ctx.fillRect(0, 0, W, H);
  rrect(440, 130, 400, 460, 28); fillStroke('#fff6e8', 5);
  txt('暫停中', W / 2, 184, 38, OUT);
  txt((G.endless ? '無盡挑戰・' + LV.name : lvTitle(G.level)) + '・' + DIFF[G.diff].name, W / 2, 222, 15, '#8a6a9a');
  txt(fmtClock(G.min) + (G.endless ? '・已經打壞 ' + G.endless.cores + ' 座・還剩 ' : '・離' + CH.end + '還有 ') + fmtLeft(G.min), W / 2, 246, 15, '#8a6a9a');
  bigButton(490, 276, 300, 60, '繼續進攻', () => { G.paused = false; SFX.click(); }, '#ffe46b');
  bigButton(490, 352, 300, 60, '重新開始', () => { SFX.click(); startGame(); });
  bigButton(490, 428, 300, 60, '怎麼玩', () => { showHelp = true; SFX.click(); });
  bigButton(490, 504, 300, 60, G.endless ? '結束挑戰' : '回選關', () => { SFX.click(); if (G.endless) { G.paused = false; endGame(false); } else goLevels(); });
  if (PARENT.on) txt('這一輪還可以玩 ' + fmtMS(playLeft()), W / 2, 574, 13, '#8a6a9a');
}
function drawResult() {
  if (G.endT < 1.4) return;
  buttons = [];
  if (G.endless) { drawEndlessResult(); return; }
  const a = Math.min(1, (G.endT - 1.4) * 3), win = G.over === 'win';
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(16,10,34,.62)'; ctx.fillRect(0, 0, W, H);
  const x = 320, y = 96, w = 640, h = 520;
  rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5);
  const title = win ? (LV.boss ? '打敗' + NAMES[LV.boss] + '！' : '攻下第 ' + lvNum(G.level) + ' ' + lvWord(G.level) + '！') : CH.n === 10 ? '天亮了……' : CH.n === 11 ? '永夜降臨了……' : CH.n === 12 ? '星光熄滅了……' : CH.n === 13 ? '流星雨落完了……' : CH.n === 14 ? '大雪封山了……' : CH.n === 15 ? '月亮被吃掉了……' : '午夜鐘響了……';
  txt(title, W / 2, y + 56, 44, win ? '#ff8fb8' : '#a89ad8', 'center', 9);
  if (win && G.suitNew && G.rewards && G.rewards.length) txt('還拿到了章節服裝「' + OUTFITS.find(o => o.id === G.suitNew).name + '」！', W / 2, y + 92, 14, '#d0508a');
  for (let i = 0; i < 3; i++) {
    const got = i < G.stars, pop = got ? Math.min(1, Math.max(0, (G.endT - 1.6 - i * 0.25) * 4)) : 1;
    const s = got ? 0.6 + pop * 0.4 + Math.sin(Math.min(1, pop) * Math.PI) * 0.2 : 1;
    drawStar(W / 2 + (i - 1) * 86, y + 128, 32 * s, got ? '#ffe46b' : '#ddd4e6', OUT, 4);
  }
  drawPetGainBadge(x + 104, y + 128);
  if (win && G.coinGain) {
    const cx = x + w - 92, cy = y + 128, pop = Math.min(1, Math.max(0, (G.endT - 2.4) * 3));
    ctx.save(); ctx.globalAlpha *= pop;
    rrect(cx - 62, cy - 24, 124, 48, 24); fillStroke('#fff2b0', 3);
    drawCoin(cx - 36, cy, 14); txt('+' + G.coinGain, cx + 18, cy + 1, 20, OUT);
    txt(G.newStars ? '新星星 ×' + G.newStars : '過關獎勵', cx, cy + 38, 12, '#8a6a9a');
    ctx.restore();
  }
  txt(fmtClock(120) + ' 前攻破 ★★★・' + fmtClock(150) + ' 前 ★★・' + CH.end + '前 ★', W / 2, y + 178, 13, '#8a6a9a');
  const rows = [
    ['攻破時間', win ? fmtClock(G.min) : '沒有攻破'],
    ['派出夥伴', G.stats.sent + ' 隻'],
    ['最高收入', '+' + Math.round(BAL.income + G.stats.maxEco) + '／6秒'],
    ['打中核心', G.stats.breach + ' 點'],
    [NAMES[CH.foe] + '蓋了', G.ai.built + ' 座塔'],
    ['關卡', LV.name + '・' + DIFF[G.diff].name],
  ];
  rows.forEach(([k, v], i) => {
    const cx = i % 2 ? x + w / 2 + 20 : x + 50, cy = y + 214 + (i >> 1) * 36;
    txt(k, cx, cy, 16, '#8a6a9a', 'left');
    txt(v, cx + 250, cy, 18, OUT, 'right');
  });
  rrect(x + 40, y + 318, w - 80, 92, 16); ctx.fillStyle = win ? '#ffeef6' : '#efeaff'; ctx.fill();
  const rw = win && G.rewards && G.rewards[0], suit = win && G.suitNew && OUTFITS.find(o => o.id === G.suitNew);
  if (suit && !rw) {                                     // 章節服裝：困難全三星
    const cx = x + 92, cy = y + 364, pop = Math.min(1, Math.max(0, (G.endT - 2.6) * 3));
    drawGlow(cx, cy, 60 + Math.sin(T * 4) * 6, '#ffb0d0', 0.8 * pop);
    circ(cx, cy, 38 * (0.6 + 0.4 * pop)); fillStroke('#ffe6f2', 3.5);
    ctx.save(); circ(cx, cy, 36); ctx.clip(); drawWizard(cx - 4, cy + 58, 0.4, T, 0, null, Object.assign({}, WIZ_BASE, suit.pal)); ctx.restore();
    txt('第' + ['九', '十', '十一', '十二', '十三', '十四', '十五'][suit.ch - 9] + '章困難全三星！得到「' + suit.name + '」！', x + 148, y + 340, 19, '#d0508a', 'left');
    wrapText(suit.desc, x + 148, y + 366, w - 210, 18, 14, OUT);
    txt('已經幫維維換上了！到星星小舖的「強化與服裝」可以換回來。', x + 148, y + 398, 13, '#8a6a9a', 'left');
  } else if (rw) {                                              // 過關獎勵：新夥伴、新魔法
    const pop = Math.min(1, Math.max(0, (G.endT - 2.6) * 3)), cx = x + 92, cy = y + 364;
    drawGlow(cx, cy, 60 + Math.sin(T * 4) * 6, rw.unit ? '#ffb0d0' : '#9fe6ff', 0.8 * pop);
    circ(cx, cy, 38 * (0.6 + 0.4 * pop)); fillStroke('#ffffff', 3.5);
    ctx.save(); circ(cx, cy, 36); ctx.clip();
    if (rw.unit) { ctx.translate(cx, cy + 32); ctx.scale(0.7, 0.7); drawUnitIcon(rw.unit, 0, 0, 1); } else drawSpellIcon(SPELL[rw.spell].icon, cx, cy, 1.3);
    ctx.restore();
    const name = rw.unit ? UNIT[rw.unit].name : SPELL[rw.spell].name;
    txt(rw.unit ? '新夥伴加入：' + name + '！' : '學會新魔法：' + name + '！', x + 148, y + 340, 21, '#d0508a', 'left');
    wrapText(rw.unit ? udesc(rw.unit) : SPELL[rw.spell].desc, x + 148, y + 363, w - 210, 16, 13.5, OUT);
    const inUse = rw.unit ? save.team.includes(rw.unit) : save.spells.includes(rw.spell);
    txt(inUse ? '已經自動' + (rw.unit ? '放進出戰隊伍' : '帶上場') + '了！' : '到星星小舖的「' + (rw.unit ? '冒險夥伴」換上牠吧！' : '魔法書」帶它上場吧！'), x + 148, y + 401, 13, '#8a6a9a', 'left');
  } else if (win) {
    const [who, line] = WIN_LINES[LV.id];
    drawPortrait(who, x + 84, y + 364, 30);
    wrapText('「' + line + '」', x + 128, y + 350, w - 190, 22, 17, OUT);
    const next = LEVELS[G.level + 1];
    txt(next && next.ch === LV.ch ? '下一' + lvWord(G.level) + '：' + lvTitle(G.level + 1) : '第' + (CH.n === 9 ? '九' : CH.n === 10 ? '十' : CH.n === 11 ? '十一' : CH.n === 12 ? '十二' : CH.n === 13 ? '十三' : CH.n === 14 ? '十四' : '十五') + '章的最後一關！', x + 128, y + 392, 13, '#8a6a9a', 'left');
  } else {
    const tips = CH.n === 10 ? LOSE_TIPS10 : CH.n === 11 ? LOSE_TIPS11 : CH.n === 12 ? LOSE_TIPS12 : CH.n === 13 ? LOSE_TIPS13 : CH.n === 14 ? LOSE_TIPS14 : CH.n === 15 ? LOSE_TIPS15 : LOSE_TIPS;
    drawPortrait('moen', x + 84, y + 364, 30);
    wrapText('小提示：' + tips[(G.tipIdx || 0) % tips.length], x + 128, y + 350, w - 190, 22, 16, OUT);
  }
  const by = y + h - 86;
  if (win && LV.boss) {
    bigButton(x + 40, by, 270, 62, '看結局', () => {
      SFX.click();
      if (CH.n === 9) playStory(ENDING, () => { save.seenEnd = true; save.sel = chFirst(10); writeSave(); goLevels(); });
      else if (CH.n === 10) playStory(ENDING10, () => { save.seenEnd10 = true; save.sel = chFirst(11); writeSave(); goLevels(); });
      else if (CH.n === 11) playStory(ENDING11, () => { save.seenEnd11 = true; save.sel = chFirst(12); writeSave(); goLevels(); });
      else if (CH.n === 12) playStory(ENDING12, () => { save.seenEnd12 = true; save.sel = chFirst(13); writeSave(); goLevels(); });
      else if (CH.n === 13) playStory(ENDING13, () => { save.seenEnd13 = true; save.sel = chFirst(14); writeSave(); goLevels(); });
      else if (CH.n === 14) playStory(ENDING14, () => { save.seenEnd14 = true; save.sel = chFirst(15); writeSave(); goLevels(); });
      else playStory(ENDING15, () => { save.seenEnd15 = true; writeSave(); goLevels(); });
    }, '#ffe46b');
    bigButton(x + w - 310, by, 270, 62, '再玩一次', () => { SFX.click(); startGame(); });
  } else if (win) {
    bigButton(x + 30, by, 220, 62, '下一' + lvWord(G.level), () => { SFX.click(); enterLevel(G.level + 1); }, '#ffe46b');
    bigButton(x + 262, by, 170, 62, '再玩一次', () => { SFX.click(); startGame(); }, '#fff6e8', 20);
    bigButton(x + 444, by, 166, 62, '選關', () => { SFX.click(); goLevels(); }, '#fff6e8', 20);
  } else {
    bigButton(x + 60, by, 250, 62, '再玩一次', () => { SFX.click(); startGame(); }, '#ffe46b');
    bigButton(x + w - 310, by, 250, 62, '選關', () => { SFX.click(); goLevels(); });
  }
  ctx.restore();
}
function drawHelp() {
  buttons = [];
  ctx.fillStyle = 'rgba(16,10,34,.78)'; ctx.fillRect(0, 0, W, H);
  rrect(34, 18, 1212, 684, 26); fillStroke('#fff6e8', 5);
  txt('怎麼玩', W / 2, 52, 30, OUT);
  txt(CH.n === 10
    ? '派夥伴沿著海岸衝向霧燈，在天亮 6:00 前把它打壞。霧裡的塔看不見又會偷襲，先讓咕咕去照亮！'
    : CH.n === 12 ? '派夥伴衝向虛空之門，在 24:00 星光熄滅前把它打壞。諾克斯一開始就蓋好反制塔，先凍住它們再放魔法！'
    : CH.n === 11 ? '派夥伴衝向惡夢水晶，在永夜 21:00 降臨前把它打碎。夢魘的新塔專門對付新夥伴，記得看清楚再出兵！'
    : '派夥伴沿著石板路衝進鐘塔，在午夜 12:00 前把核心打壞。派得越多，糖晶收入越高；但被打倒的夥伴會變成夢魘的金幣。', W / 2, 88, 15, '#6a5a7a');
  txt('我方夥伴', 64, 122, 20, '#e8484f', 'left');
  txt('這一' + lvWord(LV_IDX) + '的' + (CH.n === 10 ? '渡鴉的塔' : CH.n === 11 ? '夢魘的塔' : CH.n === 12 ? '諾克斯的塔' : '發條塔') + '（點戰場上的塔，也能看它的弱點）', 656, 122, 20, '#6a4ab0', 'left');
  const owl = !!LV.owl, team = TEAM(), uh = Math.min(owl ? 76 : 92, Math.floor((owl ? 380 : 460) / team.length)), small = uh < 72;
  team.forEach((type, i) => {
    const D = UNIT[type], y = 140 + i * uh;
    rrect(54, y, 570, uh - 8, 14); ctx.fillStyle = '#ffeef6'; ctx.fill();
    ctx.save(); ctx.translate(108, y + uh - 16); const ks = small ? 0.72 : owl ? 0.85 : 1; ctx.scale(ks, ks); drawUnitIcon(type, 0, 0, 1); ctx.restore();
    txt(D.name, 168, y + 22, 18, OUT, 'left');
    ctx.font = `900 18px ${FONT}`;
    txt(D.from, 178 + ctx.measureText(D.name).width, y + 23, 12, '#8a6a9a', 'left');
    txt(`${D.cost} 糖晶・收入 +${D.eco}` + (D.unlock ? `・${fmtClock(D.unlock)} 解鎖` : ''), 612, y + 22, 12, '#3f9a45', 'right');
    wrapText(udesc(type), 168, y + (small ? 42 : owl ? 46 : 50), 440, small ? 16 : 20, small ? 13 : 15, '#5a4a6a');
  });
  if (owl) {
    const y = 140 + team.length * uh;
    rrect(54, y, 570, 600 - y, 14); ctx.fillStyle = '#fff3d6'; ctx.fill();
    drawOwl(108, y + 66, T, 0, 1.1);
    txt('咕咕偵察（G）', 168, y + 22, 18, OUT, 'left');
    txt('升級：U', 612, y + 22, 12, '#b5733f', 'right');
    wrapText('點地圖讓咕咕飛去照亮一圈，看穿霧裡的塔。二級：照到的塔嚇得停擺；三級：照亮處夥伴少受 25% 傷害。', 168, y + 46, 440, 20, 14, '#5a4a6a');
  }
  const types = [...new Set([...LV.towers, ...COUNTER_T.filter(k => G.towers.some(t => t.type === k))])];
  if (types.length > 10) {
    // 塔太多（第十二章）：排成兩欄，只寫名字和打得到什麼
    const rows = Math.ceil(types.length / 2), rh = Math.min(92, Math.floor(460 / rows)), sc = Math.min(0.62, rh / 112);
    types.forEach((type, i) => {
      const D = tdef(type), x = 646 + (i % 2) * 296, y = 140 + Math.floor(i / 2) * rh;
      rrect(x, y, 290, rh - 6, 12); ctx.fillStyle = '#f1ecff'; ctx.fill();
      ctx.save(); ctx.translate(x + 36, y + rh - 12); ctx.scale(sc, sc); drawTower(fakeTower(type, i), false); ctx.restore();
      txt(D.name, x + 74, y + 18, 16, OUT, 'left');
      wrapText(D.hits + '・' + D.shell, x + 74, y + 37, 206, 14, 12, '#6a4ab0');
    });
  } else {
  const rh = Math.min(92, Math.floor(460 / types.length)), sc = Math.min(0.8, rh / 112);
  types.forEach((type, i) => {
    const D = tdef(type), y = 140 + i * rh;
    rrect(646, y, 586, rh - 8, 14); ctx.fillStyle = '#f1ecff'; ctx.fill();
    ctx.save(); ctx.translate(700, y + rh - 12); ctx.scale(sc, sc); drawTower(fakeTower(type, i), false); ctx.restore();
    txt(D.name, 758, y + 20, 18, OUT, 'left');
    txt(D.hits + '・' + D.shell, 1220, y + 20, 12, '#6a4ab0', 'right');
    if (rh < 60) wrapText(D.desc, 758, y + 38, 460, 15, 13, '#5a4a6a');
    else wrapText(D.desc, 758, y + (rh > 80 ? 50 : 44), 450, 20, 15, '#5a4a6a');
  });
  }
  txt('操作：點卡片出兵（按住連續派）・點魔法再點地圖施放・點塔看它打得到什麼　鍵盤：1～6 出兵、Q W E A 魔法、R 終極、' + (LV.owl ? 'G 偵察、U 升級咕咕、' : '') + 'T 換路、空白鍵暫停、F 兩倍速', W / 2, 618, 13, '#6a5a7a');
  bigButton(W / 2 - 110, 638, 220, 50, '知道了', () => { showHelp = false; SFX.click(); }, '#ffe46b', 20);
}
// 開場時的樓層名稱
function drawBanner() {
  if (!G.banner || G.over) return;
  const a = Math.min(1, G.banner * 2, (3 - G.banner) * 4);
  ctx.save(); ctx.globalAlpha = a;
  rrect(W / 2 - 330, 250, 660, 112, 26); fillStroke('rgba(30,22,58,.9)', 3, '#ffe46b');
  txt(G.endless ? '無盡挑戰・' + LV.name : lvTitle(G.level), W / 2, 288, 36, '#ffe46b', 'center', 7);
  txt(G.endless ? '打壞一座核心，更硬的下一座就會出現（時間 +1:40）。看你能打壞幾座！' : LV.special, W / 2, 334, 16, '#ffffff', 'center', 4);
  ctx.restore();
}

// ============================================================
//  標題、選關與劇情
// ============================================================
function totalStars() { let n = 0; for (const L of LEVELS) for (const k of DIFF_KEYS) n += bestOf(L.id, k); return n; }
function drawTitle() {
  drawBg();
  if (!demo) demo = [[2, 'sand', 1], [3, 'gear', 2], [6, 'bomb', 1], [7, 'pendulum', 2], [9, 'bolt', 1], [10, 'gear', 1]]
    .map(([s, type, lv], i) => Object.assign(fakeTower(type, i), { x: SLOTS[s].x, y: SLOTS[s].y, lv, aim: Math.PI * (0.8 + i * 0.1) }));
  const list = demo.map(t => ({ y: t.y, f: () => { t.spin = T + t.id; drawTower(t, false); } }));
  list.push({ y: CORE.y, f: drawCore });
  list.sort((a, b) => a.y - b.y).forEach(o => o.f());
  drawMotes();
  ctx.fillStyle = 'rgba(20,12,40,.5)'; ctx.fillRect(0, 0, W, H);
  drawOwl(118, 664, T, 0, 1.5);
  drawWizard(262, 672, 1.6, T, Math.sin(T * 0.8) > 0.6 ? 1 : 0, '#ffd84d');
  drawClockmaker(1060, 668, 2.5, T);
  txt('星帽小法師', W / 2, 118, 34, '#ffc2e8', 'center', 9);
  txt('午夜前的反攻', W / 2, 192, 76, '#ffe46b', 'center', 13);
  drawStar(W / 2 - 262, 168, 16, '#fff6c0', OUT, 3); drawStar(W / 2 + 268, 214, 12, '#fff6c0', OUT, 3);
  txt(save.unlocked > chFirst(15) ? '第九章～第十五章・從發條鐘塔一路打到月亮奶盤' : save.unlocked > chFirst(14) ? '第九章～第十四章・從發條鐘塔一路打到霜雪之國' : save.unlocked > chFirst(13) ? '第九章～第十三章・從發條鐘塔一路打到流星之巔' : save.unlocked > chFirst(12) ? '第九章　發條鐘塔・第十章　夢之彼岸・第十一章　夢魘之心・第十二章　虛空裂縫' : save.unlocked > chFirst(11) ? '第九章　發條鐘塔・第十章　夢之彼岸・第十一章　夢魘之心' : save.unlocked > chFirst(10) ? '第九章　發條鐘塔・第十章　夢之彼岸' : '第九章　發條鐘塔', W / 2, 258, 20, '#ffffff', 'center', 6);
  bigButton(W / 2 - 170, 318, 340, 84, '開始進攻！', () => {
    SFX.click();
    if (!save.seenIntro) playStory(INTRO, () => { save.seenIntro = true; writeSave(); goLevels(); });
    else goLevels();
  }, '#ffe46b', 34);
  const n = totalStars();
  drawStar(W / 2 - 74, 436, 11, '#ffe46b', OUT, 2);
  txt('收集到 ' + n + ' / ' + LEVELS.length * 9 + ' 顆星', W / 2 + 10, 437, 17, '#ffffff', 'center', 4);
  bigButton(W / 2 - 290, 476, 180, 54, '怎麼玩', () => { showHelp = true; SFX.click(); }, '#fff6e8', 20);
  bigButton(W / 2 - 90, 476, 180, 54, '看劇情', () => { SFX.click(); playStory(INTRO, goLevels); }, '#fff6e8', 20);
  bigButton(W / 2 + 110, 476, 180, 54, '圖鑑', () => { SFX.click(); goCodex('title'); }, '#ffe46b', 20);
  codexBadge(W / 2 + 284, 478);
  txt('沿用《星帽小法師》的角色・塔防反過來玩的攻塔對戰', W / 2, 590, 14, 'rgba(255,255,255,.75)');
  roundBtn(1236, 40, 24, 'sound', toggleSound);
  bigButton(1060, 636, 180, 50, '家長設定', () => { SFX.click(); openParent(); }, '#fff6e8', 18);
  if (PARENT.on) txt('這一輪還可以玩 ' + fmtMS(playLeft()), 1150, 702, 13, '#e8dcff', 'center', 4);
}
// 選關：第九章是鐘塔的剖面（一層一層往上爬），第十章是通往燈塔的棧橋
function floorRect(i) { return { x: 450, y: 524 - i * 86, w: 380, h: 76 }; }
// 第十章的選關背景：夜晚的海、通往燈塔小島的棧橋，燈塔的光一圈一圈轉
function drawLighthouseMap() {
  const sea = ctx.createLinearGradient(0, 200, 0, H);
  sea.addColorStop(0, '#1c3a6a'); sea.addColorStop(1, '#0c1838');
  ctx.fillStyle = sea; ctx.fillRect(0, 200, W, H - 200);
  ctx.strokeStyle = 'rgba(190,230,255,.12)'; ctx.lineWidth = 2;
  for (let y = 214; y < H; y += 18) { ctx.beginPath(); for (let x = 0; x <= W; x += 12) ctx.lineTo(x, y + Math.sin(x * 0.02 + y + T) * 2.5); ctx.stroke(); }
  // 燈塔的光束
  const a = T * 0.8;
  ctx.save(); ctx.translate(640, 56); ctx.globalAlpha = 0.18 + 0.1 * Math.cos(a);
  for (const s of [1, -1]) {
    const d = Math.cos(a) * s;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(560 * d, -40); ctx.lineTo(560 * d, 40); ctx.closePath();
    ctx.fillStyle = '#fff3c0'; ctx.fill();
  }
  ctx.restore();
  // 棧橋
  ctx.beginPath(); ctx.moveTo(436, 640); ctx.lineTo(844, 640); ctx.lineTo(712, 214); ctx.lineTo(568, 214); ctx.closePath(); fillStroke('#6a4430', 4);
  ctx.strokeStyle = 'rgba(40,20,20,.45)'; ctx.lineWidth = 2;
  for (let y = 226; y < 640; y += 14) { const k = (y - 214) / 426, hw = 72 + k * 132; ctx.beginPath(); ctx.moveTo(640 - hw, y); ctx.lineTo(640 + hw, y); ctx.stroke(); }
  // 小島與燈塔
  ell(640, 214, 150, 28); fillStroke('#3c4a70', 4);
  ctx.beginPath(); ctx.moveTo(606, 206); ctx.lineTo(616, 76); ctx.lineTo(664, 76); ctx.lineTo(674, 206); ctx.closePath(); fillStroke('#fff6e8', 4);
  ctx.save(); ctx.clip();
  ctx.fillStyle = '#ff8fb8'; for (const y of [96, 140, 184]) ctx.fillRect(590, y, 100, 20);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(606, 206); ctx.lineTo(616, 76); ctx.lineTo(664, 76); ctx.lineTo(674, 206); ctx.closePath(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke();
  rrect(626, 182, 28, 24, 6); fillStroke('#3b3a6b', 3);
  drawGlow(640, 56, 70, '#fff3c0', 0.6 + Math.sin(T * 3) * 0.1);
  rrect(618, 40, 44, 36, 6); fillStroke('#fff3c0', 4);
  ctx.beginPath(); ctx.moveTo(612, 42); ctx.lineTo(640, 14); ctx.lineTo(668, 42); ctx.closePath(); fillStroke('#3b3a6b', 4);
  drawCrow(652, 12, 0.55, T * 0.2, -1);
}
// 第十一章的選關背景：夜空裡漂著一顆黑色的大心臟，雲做的階梯一路往上
// 第十二章的選關背景：天空裂開一道虛空之門，星星被一顆顆吸進去
function drawVoidMap() {
  ctx.save(); ctx.translate(640, 150);
  drawGlow(0, 0, 240, '#7a5cff', 0.25 + Math.sin(T * 2) * 0.05);
  ctx.rotate(-T * 0.4);
  for (let arm = 0; arm < 4; arm++) {
    ctx.beginPath(); for (let k = 0; k < 60; k++) { const r = 6 + k * 2.2, a = arm * Math.PI / 2 + k * 0.12; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.55); }
    ctx.lineWidth = 3; ctx.strokeStyle = arm % 2 ? 'rgba(122,240,255,.45)' : 'rgba(190,160,255,.45)'; ctx.stroke();
  }
  ctx.restore();
  ell(640, 150, 30, 16); ctx.fillStyle = '#000008'; ctx.fill();
  for (let i = 0; i < 14; i++) {
    const k = (T * 0.15 + rnd(i + 210)) % 1, a = rnd(i + 230) * Math.PI * 2 + k * 3, r = (1 - k) * 330;
    ctx.globalAlpha = (1 - k) * Math.min(1, k * 4); drawStar(640 + Math.cos(a) * r, 150 + Math.sin(a) * r * 0.5, 3 + (1 - k) * 4, '#fff0b8', OUT, 1);
  }
  ctx.globalAlpha = 1;
  // 漂浮的碎石平台
  for (const [x, y, r] of [[420, 560, 60], [870, 600, 50], [640, 640, 80]]) {
    ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.lineTo(x + r * 0.4, y + r * 0.6); ctx.lineTo(x - r * 0.5, y + r * 0.5); ctx.closePath(); fillStroke('#2a2c58', 4);
    ell(x, y, r, r * 0.22); fillStroke('#4a4e8a', 4);
  }
}
// 第十三章的選關背景：一座高高的山，山頂是影之王座，流星一直往下掉
function drawPeakMap() {
  drawGlow(640, 110, 200, '#a98bff', 0.25 + Math.sin(T * 2) * 0.05);
  ctx.beginPath(); ctx.moveTo(300, 660); ctx.lineTo(560, 170); ctx.lineTo(610, 120); ctx.lineTo(670, 110); ctx.lineTo(720, 160); ctx.lineTo(980, 660); ctx.closePath(); fillStroke('#2a2450', 5);
  ctx.beginPath(); ctx.moveTo(560, 170); ctx.lineTo(610, 120); ctx.lineTo(670, 110); ctx.lineTo(720, 160); ctx.lineTo(690, 190); ctx.lineTo(650, 170); ctx.lineTo(610, 200); ctx.closePath(); ctx.fillStyle = '#4a3e80'; ctx.fill();
  // 山頂的王座
  rrect(612, 84, 56, 30, 8); fillStroke('#1e1840', 3);
  ctx.beginPath(); ctx.arc(640, 70, 18, 0.5 * Math.PI, 1.5 * Math.PI); ctx.arc(646, 70, 15, 1.5 * Math.PI, 0.5 * Math.PI, true); ctx.closePath(); fillStroke(save.seenEnd13 ? '#ffe46b' : '#c9b0ff', 3);
  // 流星
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const k = (T * 0.3 + rnd(i + 2101)) % 1, x0 = 300 + rnd(i + 2111) * 800, x = x0 - k * 300, y = 40 + k * 260;
    ctx.globalAlpha = Math.sin(k * Math.PI) * 0.9;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 50, y - 44); ctx.lineWidth = 3; ctx.strokeStyle = '#fff0c8'; ctx.stroke();
    drawStar(x, y, 4, '#fff6d8', OUT, 0);
  }
  ctx.globalAlpha = 1;
}
// 第十四章的選關背景：雪山上的冰晶宮，一直在下雪
function drawSnowMap() {
  ctx.beginPath(); ctx.moveTo(260, 660); ctx.lineTo(520, 220); ctx.lineTo(640, 120); ctx.lineTo(760, 220); ctx.lineTo(1020, 660); ctx.closePath(); fillStroke('#c8dcf2', 5);
  ctx.beginPath(); ctx.moveTo(520, 220); ctx.lineTo(640, 120); ctx.lineTo(760, 220); ctx.lineTo(700, 240); ctx.lineTo(640, 210); ctx.lineTo(580, 245); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
  drawGlow(640, 92, 120, '#9fe6ff', 0.3 + Math.sin(T * 2) * 0.05);
  for (const [x, h, w] of [[-30, 60, 10], [30, 60, 10], [0, 90, 13]]) { ctx.beginPath(); ctx.moveTo(640 + x - w, 128); ctx.lineTo(640 + x - w, 128 - h + w); ctx.lineTo(640 + x, 128 - h); ctx.lineTo(640 + x + w, 128 - h + w); ctx.lineTo(640 + x + w, 128); ctx.closePath(); fillStroke(save.seenEnd14 ? '#fff6d8' : '#e8f8ff', 3); }
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  for (let i = 0; i < 50; i++) { const k = (T * (0.05 + rnd(i + 3201) * 0.05) + rnd(i + 3211)) % 1; circ((rnd(i + 3221) * W + k * 80) % W, k * H, 1.4 + rnd(i) * 1.6); ctx.fill(); }
}
// 第十五章的選關背景：屋頂上的大月亮，月貓王的影子坐在月亮前面
function drawMoonMap() {
  const full = !!save.seenEnd15;
  drawGlow(640, 150, 220, '#fff0b8', 0.35);
  circ(640, 150, 90); fillStroke('#fff0b8', 5);
  if (!full) { circ(700, 120, 70); ctx.fillStyle = '#100a2a'; ctx.fill(); }
  ctx.save(); ctx.globalAlpha = 0.9; drawMoonCat(600, 240, 0.55, T, { noGlow: true, sad: full }); ctx.restore();
  ctx.fillStyle = '#1a1438'; ctx.beginPath(); ctx.moveTo(300, 260); ctx.lineTo(980, 260); ctx.lineTo(1040, 660); ctx.lineTo(240, 660); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,240,.08)'; ctx.lineWidth = 3;
  for (let y = 280; y < 660; y += 34) { ctx.beginPath(); ctx.moveTo(300 - (y - 260) * 0.15, y); ctx.lineTo(980 + (y - 260) * 0.15, y); ctx.stroke(); }
}
function drawHeartMap() {
  const beat = 1 + Math.max(0, Math.sin(T * 3)) * 0.04;
  drawGlow(640, 110, 230, '#ff4aa8', 0.22 + Math.sin(T * 3) * 0.05);
  ctx.save(); ctx.translate(640, 112); ctx.scale(beat, beat);
  ctx.beginPath(); ctx.moveTo(0, 70); ctx.bezierCurveTo(-120, -10, -80, -90, 0, -40); ctx.bezierCurveTo(80, -90, 120, -10, 0, 70); ctx.closePath();
  fillStroke('#3a1a50', 5);
  ctx.strokeStyle = 'rgba(255,110,200,.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-50, -30); ctx.quadraticCurveTo(-20, 0, -30, 30); ctx.moveTo(40, -36); ctx.quadraticCurveTo(14, 4, 26, 34); ctx.stroke();
  drawGlow(0, 0, 30, '#ff8ad8', 0.7);
  ctx.restore();
  // 荊棘
  ctx.strokeStyle = OUT; ctx.lineWidth = 6;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(640 + sd * 60, 150); ctx.quadraticCurveTo(640 + sd * 190, 170, 640 + sd * 230, 90); ctx.stroke(); }
  // 雲階梯
  for (let i = 0; i < 4; i++) {
    const r = floorRect(i);
    ctx.fillStyle = 'rgba(230,220,255,.16)';
    for (const [dx, rr] of [[-30, 34], [40, 42], [r.w + 10, 34], [r.w - 60, 40]]) { circ(r.x + dx, r.y + r.h * 0.7, rr); ctx.fill(); }
  }
}
function chLevels(ch) { return LEVELS.map((L, i) => i).filter(i => LEVELS[i].ch === ch); }
function drawLevels() {
  const L = LEVELS[save.sel], chN = L.ch, C = CHAPTERS[chN], list = chLevels(chN), ten = chN === 10, ele = chN === 11, vd = chN === 12, pk = chN === 13, sn = chN === 14, mn = chN === 15;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, sn ? '#1a2a50' : mn ? '#08061e' : ten ? '#0d1a3a' : ele ? '#1a0a2a' : vd ? '#04041a' : pk ? '#0e0a24' : '#120d30'); sky.addColorStop(1, sn ? '#5a7aa8' : mn ? '#2a1e4a' : ten ? '#1f3a5c' : ele ? '#3a1848' : vd ? '#1a1a4a' : pk ? '#3a2a5a' : '#2b2150');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.6})`; circ(rnd(i + 40) * W, rnd(i + 90) * H * (ten ? 0.45 : 0.8), 1 + rnd(i) * 1.2); ctx.fill(); }
  ctx.beginPath(); ctx.arc(1150, 110, 40, 0.5 * Math.PI, 1.5 * Math.PI); ctx.arc(1164, 110, 34, 1.5 * Math.PI, 0.5 * Math.PI, true); ctx.closePath(); ctx.fillStyle = '#fff0b8'; ctx.fill();
  if (sn) drawSnowMap();
  else if (mn) drawMoonMap();
  else if (pk) drawPeakMap();
  else if (vd) drawVoidMap();
  else if (ele) drawHeartMap();
  else if (!ten) {
    // 鐘塔外牆與屋頂
    rrect(430, 150, 420, 470, 18); fillStroke('#3d3270', 5);
    ctx.beginPath(); ctx.moveTo(410, 158); ctx.lineTo(640, 40); ctx.lineTo(870, 158); ctx.closePath(); fillStroke('#2b1f48', 5);
    circ(640, 112, 34); fillStroke('#fff6e8', 4); drawClockFace(640, 112, 28, (T * 10) % 720, 3);
    ell(640, 624, 300, 26); ctx.fillStyle = 'rgba(10,4,30,.5)'; ctx.fill();
  } else drawLighthouseMap();
  // 章節分頁
  [9, 10, 11, 12, 13, 14, 15].forEach((n, k) => {
    const x = 60 + k * 68, y = 26, w = 63, h = 44, on = n === chN, locked = save.unlocked <= chFirst(n), hv = !locked && hovered(x, y, w, h);
    rrect(x, y, w, h, 16); fillStroke(on ? '#ffe46b' : locked ? '#5a5078' : hv ? '#ffffff' : '#d9cfe8', on ? 4 : 3);
    const CN = ['九', '十', '十一', '十二', '十三', '十四', '十五'][k];
    if (locked) { drawLock(x + w / 2, y + h / 2 - 4, 0.6); txt(CN, x + w / 2, y + h - 8, 11, '#d0c8e0'); }
    else { txt('第' + CN + '章', x + w / 2, y + h / 2 + 1, CN.length > 1 ? 13 : 15, OUT); }
    hit(x, y, w, h, () => {
      if (locked) { SFX.fizzle(); return; }
      if (n === chN) return;
      const ids = chLevels(n).filter(i => i < save.unlocked);
      save.sel = ids[ids.length - 1]; writeSave(); SFX.click();
    });
  });
  { // 無盡挑戰的入口
    const x = 536, y = 26, w = 100, h = 44, open = endlessOpen(), hv = open && hovered(x, y, w, h);
    rrect(x, y, w, h, 16); fillStroke(!open ? '#5a5078' : hv ? '#ffffff' : '#ffd0e8', 3);
    if (!open) { drawLock(x + 20, y + h / 2, 0.55); txt('無盡挑戰', x + 60, y + h / 2 + 1, 13, '#d0c8e0'); }
    else { txt('∞', x + 18, y + h / 2, 22, '#d0508a'); txt('無盡挑戰', x + 60, y + h / 2 + 1, 14, OUT); }
    hit(x, y, w, h, () => { if (!open) { SFX.fizzle(); return; } SFX.click(); goEndless(); });
    buttons[buttons.length - 1].label = '無盡挑戰';
  }
  txt(C.name, 60, 106, 44, '#ffe46b', 'left', 9);
  txt(C.sub, 60, 146, 16, '#ffffff', 'left', 4);
  // 難度
  txt('難度', 60, 196, 18, '#c9b8e8', 'left');
  DIFF_KEYS.forEach((k, i) => {
    const x = 60, y = 216 + i * 66, w = 300, h = 54, on = save.diff === k, hv = hovered(x, y, w, h);
    rrect(x, y, w, h, 20); fillStroke(on ? '#ffe46b' : hv ? '#ffffff' : '#d9cfe8', 4);
    txt(DIFF[k].name, x + 70, y + h / 2 + 1, 22, OUT);
    txt(k === 'easy' ? '慢慢學' : k === 'normal' ? '剛剛好' : sn ? '雪姬全力' : mn ? '月貓全力' : ten ? '渡鴉全力' : ele ? '永夜模式' : vd ? '虛空全力' : pk ? '影子全力' : '夢魘全力', x + 210, y + h / 2 + 1, 14, '#6a5a7a');
    hit(x, y, w, h, () => { save.diff = k; writeSave(); SFX.click(); });
  });
  drawOwl(110, 600, T, 0, 1.2);
  drawWizard(236, 610, 1.2, T, Math.sin(T * 0.8) > 0.6 ? 1 : 0, '#ffd84d');
  bigButton(60, 420, 118, 42, '換裝室', () => { SFX.click(); goWardrobe('levels'); }, '#fff6e8', 16);
  bigButton(60, 472, 118, 42, '寵物小屋', () => { SFX.click(); goPets('levels'); }, '#d8ffe8', 16);
  if (save.pet && petUnlocked(save.pet) && save.useShop !== false) drawPet(save.pet, petStage(petLv(save.pet)), 318, 600 + Math.sin(T * 2) * 3, 1.1, T);
  // 樓層／站
  const selK = list.indexOf(save.sel);
  { const r = floorRect(selK); drawGlow(r.x + r.w / 2, r.y + r.h / 2, 230, '#ffe46b', 0.35 + Math.sin(T * 3) * 0.08); }
  const names = sn ? ['雪松林', '湖邊', '洞窟深處'] : mn ? ['屋頂', '迷宮', '銀河'] : ten ? ['海岸', '棧橋', '森林'] : ele ? ['夢境第一重', '夢境第二重', '夢境第三重'] : vd ? ['第一道裂縫', '第二道裂縫', '第三道裂縫'] : pk ? ['山腳', '半山腰', '快到山頂'] : ['前庭', '一樓', '二樓', '三樓'];
  list.forEach((i, k) => {
    const Li = LEVELS[i], r = floorRect(k), locked = i >= save.unlocked, sel = save.sel === i, hv = !locked && hovered(r.x, r.y, r.w, r.h);
    rrect(r.x, r.y, r.w, r.h, 16); fillStroke(locked ? '#5a5078' : sel ? '#fff2b0' : hv ? '#ffffff' : '#fff6e8', sel ? 5 : 3.5);
    circ(r.x + 40, r.y + r.h / 2, 26); fillStroke(locked ? '#7a7090' : Li.boss ? '#ff8fb8' : sn ? '#bfe8ff' : mn ? '#fff0b8' : ten ? '#9fd8ff' : ele ? '#e0a8ff' : vd ? '#7af0ff' : pk ? '#ffd08a' : '#c9a8ff', 3);
    txt(String(k + 1), r.x + 40, r.y + r.h / 2 + 1, 24, locked ? '#d0c8e0' : OUT);
    if (locked) {
      drawLock(r.x + r.w - 50, r.y + r.h / 2, 1);
      txt(Li.name, r.x + 82, r.y + r.h / 2 + 1, 22, '#d0c8e0', 'left');
    } else {
      txt(Li.name, r.x + 82, r.y + 28, 22, OUT, 'left');
      txt(Li.boss ? '頭目關' : names[k] || '', r.x + 82, r.y + 56, 13, '#8a6a9a', 'left');
      const b = bestOf(Li.id, save.diff);
      for (let j = 0; j < 3; j++) drawStar(r.x + r.w - 96 + j * 30, r.y + r.h / 2, 11, j < b ? '#ffe46b' : '#ddd4e6', OUT, 2);
    }
    if (sel) drawStar(r.x - 22, r.y + r.h / 2, 14, '#ffe46b', OUT, 3);
    hit(r.x, r.y, r.w, r.h, () => {
      if (locked) { SFX.fizzle(); return; }
      if (save.sel === i) { SFX.click(); enterLevel(i); return; }
      save.sel = i; writeSave(); SFX.click();
    });
  });
  // 右邊：這一關的資訊
  const px = 880, py = 170, pw = 370, ph = 430;
  panel(px, py, pw, ph, 22);
  txt('第 ' + lvNum(save.sel) + ' ' + lvWord(save.sel), px + 24, py + 32, 16, '#c9b8e8', 'left');
  txt(L.name, px + 24, py + 68, 32, '#ffe46b', 'left', 6);
  wrapText(L.special, px + 24, py + 108, pw - 48, 22, 16, '#ffffff');
  txt(ten ? '渡鴉的塔' : vd ? '諾克斯的塔' : pk ? '小影的塔' : sn ? '雪姬的塔' : mn ? '月貓王的塔' : '夢魘的塔', px + 24, py + 168, 14, '#c9b8e8', 'left');
  const tstep = Math.min(46, (pw - 70) / Math.max(1, L.towers.length - 1)), tsc = tstep < 46 ? 0.42 : 0.48;
  L.towers.forEach((type, i) => {
    ctx.save(); ctx.translate(px + 40 + i * tstep, py + 230); ctx.scale(tsc, tsc);
    drawTower(Object.assign(fakeTower(type, i), { skin: L.skin }), false); ctx.restore();
  });
  DIFF_KEYS.forEach((k, i) => {
    const y = py + 266 + i * 26;
    txt(DIFF[k].name, px + 24, y, 14, save.diff === k ? '#ffe46b' : '#c9b8e8', 'left');
    const b = bestOf(L.id, k);
    for (let s = 0; s < 3; s++) drawStar(px + 92 + s * 20, y, 7, s < b ? '#ffe46b' : 'rgba(255,255,255,.2)', OUT, b ? 1.5 : 0);
  });
  { // 章節服裝：這一章困難全三星的進度
    const suit = OUTFITS.find(o => o.ch === L.ch), [n, m] = chHardCount(L.ch), done = n >= m, bx = px + 170, by = py + 250, bw = pw - 190;
    if (suit) {
      rrect(bx, by, bw, 66, 14); ctx.fillStyle = done ? 'rgba(255,176,208,.28)' : 'rgba(255,255,255,.08)'; ctx.fill();
      hatSwatch(Object.assign({}, WIZ_BASE, suit.pal), bx + 26, by + 36, 0.75);
      txt(suit.name, bx + 50, by + 22, 14, done ? '#ffd0e8' : '#ffffff', 'left');
      txt(done ? '服裝到手了！' : '困難三星 ' + n + '/' + m, bx + 50, by + 46, 12, done ? '#ffb0d0' : '#c9b8e8', 'left');
    }
  }
  bigButton(px + 24, py + ph - 88, pw - 140, 66, '出發！', () => { SFX.click(); enterLevel(save.sel); }, '#ffe46b', 28);
  bigButton(px + pw - 104, py + ph - 88, 80, 66, '劇情', () => {
    SFX.click(); loadLevel(save.sel); playStory(STORIES[L.id], goLevels);
  }, '#fff6e8', 18);
  bigButton(40, 34 + 600, 150, 50, '回標題', () => { SFX.click(); goTitle(); }, '#fff6e8', 18);
  bigButton(202, 634, 136, 50, '商店', () => { SFX.click(); goShop(); }, '#ffe46b', 20);
  bigButton(350, 634, 100, 50, '存檔', () => { SFX.click(); savePanel = { msg: '' }; }, '#fff6e8', 18);
  bigButton(1110, 634, 130, 50, '圖鑑', () => { SFX.click(); goCodex('levels'); }, '#fff6e8', 18);
  codexBadge(1234, 636);
  bigButton(966, 634, 132, 50, '成就', () => { SFX.click(); goAch('levels'); }, '#ffe9b8', 18);
  achBadge(1092, 636);
  coinPill(650, 26);
  drawTeamStrip(470, 636);
  const msg = mn ? (save.seenEnd15 ? '全部完成！你就是真正的星帽小法師！' : '') : sn ? (save.seenEnd14 ? '第十四章完成！上面的「第十五章」可以前往月蝕之夜' : '') : pk ? (save.seenEnd13 ? '第十三章完成！上面的「第十四章」可以前往霜雪之國' : '') : vd ? (save.seenEnd12 ? '第十二章完成！上面的「第十三章」可以前往流星之巔' : '') : ele ? (save.seenEnd11 ? '第十一章完成！上面的「第十二章」可以前往虛空裂縫' : '') : ten ? (save.seenEnd10 ? '第十章完成！上面的「第十一章」可以前往夢魘之心' : '') : save.seenEnd ? '第九章完成！上面的「第十章」可以前往夢之彼岸' : '';
  if (msg) txt(msg, 655, 702, 14, '#ffc2e8', 'center', 4);
  roundBtn(1236, 40, 24, 'sound', toggleSound);
  secret('moon', 1100, 64, 96, 96, () => {
    if (save.unlocked >= LEVELS.length) { cheatFx(1150, 180, '所有關卡都已經開放了！'); return; }
    save.unlocked = LEVELS.length; writeSave(); cheatFx(1150, 180, '密技：所有關卡開放！');
  });
  drawSecretFx();
  if (savePanel) drawSavePanel();
}

// ============================================================
//  無盡挑戰：選地圖、看最高紀錄
// ============================================================
function endlessMaps() { return LEVELS.map((L, i) => i).filter(i => !LEVELS[i].boss); }
function endlessOpen() { return endlessMaps().some(i => clearedLevel(LEVELS[i].id)); }
function endlessRec(id, diff) { return (save.endless[id] && save.endless[id][diff]) || null; }
function endlessSel() {
  const maps = endlessMaps().filter(i => clearedLevel(LEVELS[i].id));
  const cur = LEVELS.findIndex(L => L.id === save.endSel);
  return maps.includes(cur) ? cur : maps[maps.length - 1];
}
function goEndless() {
  state = 'endless'; aim = null; info = null; hold = null; showHelp = false; G = null; savePanel = null;
  setMusic('title');
}
function drawEndless() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#140a30'); sky.addColorStop(1, '#3a1e50');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.55})`; circ(rnd(i + 11) * W, rnd(i + 61) * H, 1 + rnd(i) * 1.2); ctx.fill(); }
  txt('∞', 78, 64, 46, '#ff9fd8', 'center', 8);
  txt('無盡挑戰', 108, 64, 42, '#ffe46b', 'left', 9);
  txt('打壞一座核心，下一座更硬的核心馬上出現；塔也會越來越痛。時間用完就結算，看你能打壞幾座！', 60, 108, 15, '#ffffff', 'left', 4);
  coinPill(1080, 30, 160, 48);
  const sel = endlessSel(), SL = LEVELS[sel];
  // 地圖：一章一排（頭目關不能選）
  const chs = [...new Set(endlessMaps().map(i => LEVELS[i].ch))];
  chs.forEach((ch, row) => {
    const y = 140 + row * 64;
    txt('第' + ['九', '十', '十一', '十二', '十三', '十四', '十五'][ch - 9] + '章', 60, y + 27, 15, '#c9b8e8', 'left');
    endlessMaps().filter(i => LEVELS[i].ch === ch).forEach((i, k) => {
      const L = LEVELS[i], x = 140 + k * 162, w = 154, h = 54, open = clearedLevel(L.id), on = i === sel, hv = open && hovered(x, y, w, h);
      rrect(x, y, w, h, 16); fillStroke(!open ? '#5a5078' : on ? '#fff2b0' : hv ? '#ffffff' : '#fff6e8', on ? 4.5 : 3);
      if (!open) { drawLock(x + 24, y + h / 2, 0.55); txt(L.name, x + 44, y + h / 2 + 1, 14, '#d0c8e0', 'left'); }
      else {
        txt(L.id, x + 12, y + 17, 11, '#8a6a9a', 'left');
        txt(L.name, x + 12, y + 37, 16, OUT, 'left');
        const r = endlessRec(L.id, save.diff);
        if (r) { rrect(x + w - 50, y + 8, 42, 20, 10); ctx.fillStyle = '#ffd0e8'; ctx.fill(); txt('∞' + r.cores, x + w - 29, y + 18.5, 12, '#a0306a'); }
      }
      if (on) drawStar(x - 2, y + 4, 9, '#ffe46b', OUT, 2);
      hit(x, y, w, h, () => {
        if (!open) { SFX.fizzle(); return; }
        if (on) { SFX.click(); startGame(i, true); return; }
        save.endSel = L.id; writeSave(); SFX.click();
      });
      buttons[buttons.length - 1].label = (open ? '地圖' : '鎖') + L.name;
    });
  });
  // 右邊：選好的地圖
  const px = 820, py = 140, pw = 430, ph = 460;
  panel(px, py, pw, ph, 22);
  txt(SL.id + '・' + CHAPTERS[SL.ch].name, px + 24, py + 30, 15, '#c9b8e8', 'left');
  txt(SL.name, px + 24, py + 64, 30, '#ffe46b', 'left', 6);
  wrapText(SL.special, px + 24, py + 100, pw - 48, 20, 14, '#ffffff');
  txt('難度', px + 24, py + 168, 15, '#c9b8e8', 'left');
  DIFF_KEYS.forEach((k, i) => {
    const x = px + 80 + i * 112, y = py + 150, w = 102, h = 36, on = save.diff === k, hv = hovered(x, y, w, h);
    rrect(x, y, w, h, 15); fillStroke(on ? '#ffe46b' : hv ? '#ffffff' : '#d9cfe8', on ? 3.5 : 2.5);
    txt(DIFF[k].name, x + w / 2, y + h / 2 + 1, 16, OUT);
    hit(x, y, w, h, () => { save.diff = k; writeSave(); SFX.click(); });
    buttons[buttons.length - 1].label = '難度' + DIFF[k].name;
  });
  txt('最高紀錄', px + 24, py + 222, 15, '#c9b8e8', 'left');
  DIFF_KEYS.forEach((k, i) => {
    const y = py + 250 + i * 28, r = endlessRec(SL.id, k);
    txt(DIFF[k].name, px + 40, y, 15, save.diff === k ? '#ffe46b' : '#c9b8e8', 'left');
    txt(r ? '打壞 ' + r.cores + ' 座・撐到 ' + clockAt(CHAPTERS[SL.ch].hour, r.min) : '還沒有紀錄', px + 110, y, 15, r ? '#ffffff' : 'rgba(255,255,255,.4)', 'left');
  });
  rrect(px + 20, py + 330, pw - 40, 42, 14); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
  txt('每打壞一座 +2 星幣，破紀錄再加 10＋多打的每座 5', px + pw / 2, py + 351, 13, '#ffd0e8');
  bigButton(px + 24, py + ph - 80, pw - 48, 62, '開始挑戰！', () => { SFX.click(); startGame(sel, true); }, '#ffe46b', 26);
  buttons[buttons.length - 1].label = '開始挑戰';
  bigButton(40, 634, 150, 50, '回選關', () => { SFX.click(); goLevels(); }, '#fff6e8', 18);
  bigButton(202, 634, 136, 50, '商店', () => { SFX.click(); goShop(); }, '#ffe46b', 20);
  drawTeamStrip(470, 636);
  roundBtn(1236, 112, 24, 'sound', toggleSound);
}
function drawEndlessResult() {
  const E = G.endless, a = Math.min(1, (G.endT - 1.4) * 3);
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(16,10,34,.62)'; ctx.fillRect(0, 0, W, H);
  const x = 320, y = 96, w = 640, h = 520;
  rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5);
  txt(E.cores ? '打壞了 ' + E.cores + ' 座核心！' : '時間到了……', W / 2, y + 56, 42, E.cores ? '#ff8fb8' : '#a89ad8', 'center', 9);
  const pop = Math.min(1, Math.max(0, (G.endT - 1.6) * 3));
  circ(W / 2, y + 130, 42 * (0.7 + 0.3 * pop)); fillStroke('#ffe0f0', 4);
  txt('∞', W / 2 - 18, y + 128, 26, '#d0508a'); txt(String(E.cores), W / 2 + 12, y + 131, 34, OUT);
  if (E.better) { ctx.save(); ctx.translate(W / 2 + 120, y + 110); ctx.rotate(-0.15); rrect(-60, -18, 120, 36, 18); fillStroke('#ff8fb8', 3); txt('新紀錄！', 0, 1, 18, '#ffffff', 'center', 3); ctx.restore(); }
  drawPetGainBadge(x + 104, y + 128);
  if (G.coinGain) {
    const cx = x + w - 92, cy = y + 128;
    rrect(cx - 62, cy - 24, 124, 48, 24); fillStroke('#fff2b0', 3);
    drawCoin(cx - 36, cy, 14); txt('+' + G.coinGain, cx + 18, cy + 1, 20, OUT);
  }
  const rec = endlessRec(LV.id, G.diff);
  txt(rec ? '這張地圖的最高紀錄（' + DIFF[G.diff].name + '）：打壞 ' + rec.cores + ' 座・撐到 ' + clockAt(CH.hour, rec.min) : '還沒有紀錄：下次打壞一座核心就有了！', W / 2, y + 196, 13, '#8a6a9a');
  const rows = [
    ['撐到', fmtClock(G.min)],
    ['派出夥伴', G.stats.sent + ' 隻'],
    ['最高收入', '+' + Math.round(BAL.income + G.stats.maxEco) + '／6秒'],
    ['打中核心', G.stats.breach + ' 點'],
    [NAMES[CH.foe] + '蓋了', G.ai.built + ' 座塔'],
    ['地圖', LV.name + '・' + DIFF[G.diff].name],
  ];
  rows.forEach(([k, v], i) => {
    const cx = i % 2 ? x + w / 2 + 20 : x + 50, cy = y + 232 + (i >> 1) * 36;
    txt(k, cx, cy, 16, '#8a6a9a', 'left');
    txt(v, cx + 250, cy, 18, OUT, 'right');
  });
  rrect(x + 40, y + 340, w - 80, 70, 16); ctx.fillStyle = '#ffeef6'; ctx.fill();
  drawPortrait(E.cores >= 3 ? 'vivi' : 'moen', x + 84, y + 375, 26);
  wrapText(E.cores >= 5 ? '「太厲害了！' + NAMES[CH.foe] + '的核心都被打光了，下次挑戰更高的紀錄吧！」'
    : E.cores >= 3 ? '「越來越順手了！記得用魔法對付變強的塔。」'
    : E.cores ? '「打得好！前面先多派小兵衝收入，後面才打得動更硬的核心。」'
    : '「小提示：先把第一座核心打壞，時間就會多 1 小時 40 分鐘！」', x + 124, y + 362, w - 190, 20, 15, OUT);
  const by = y + h - 86;
  bigButton(x + 30, by, 220, 62, '再挑戰一次', () => { SFX.click(); startGame(G.level, true); }, '#ffe46b', 20);
  bigButton(x + 262, by, 170, 62, '換地圖', () => { SFX.click(); goEndless(); }, '#fff6e8', 20);
  bigButton(x + 444, by, 166, 62, '選關', () => { SFX.click(); goLevels(); }, '#fff6e8', 20);
  ctx.restore();
}

// ============================================================
//  星幣、商店、存檔檔案
// ============================================================
let savePanel = null;            // 存檔視窗：{ msg, pending:{save,savedAt}, err }
let shopFlash = {}, shopTab = 'units', shopPage = {};
// 冒險夥伴、魔法書太多了：分兩頁（每頁的數量）
const ADV_PER = 7, SPELL_PER = 10;
function pageCount(tab) { return Math.ceil((tab === 'adv' ? REWARD_UNITS.length / ADV_PER : SPELLS.length / SPELL_PER)) || 1; }
function curPage(tab) {
  if (shopPage[tab] == null) {                            // 第一次打開：跳到最新拿到的那一頁
    const per = tab === 'adv' ? ADV_PER : SPELL_PER, list = tab === 'adv' ? REWARD_UNITS : SPELLS.map(S => S.id);
    let last = 0; list.forEach((id, i) => { if (tab === 'adv' ? save.units.includes(id) : spellOwned(id)) last = i; });
    shopPage[tab] = Math.floor(last / per);
  }
  return Math.max(0, Math.min(pageCount(tab) - 1, shopPage[tab]));
}
function drawPager(tab, x, y) {
  const n = pageCount(tab), p = curPage(tab);
  if (n < 2) return;
  const per = tab === 'adv' ? ADV_PER : SPELL_PER, list = tab === 'adv' ? REWARD_UNITS : SPELLS.map(S => S.id);
  const hasNew = k => list.slice(k * per, k * per + per).some(id => (tab === 'adv' ? save.units.includes(id) : spellOwned(id) && !BASE_SPELLS.includes(id)) && !save.seenNew.includes(id));
  for (let k = 0; k < n; k++) {
    const bx = x + k * 112, on = k === p, hv = hovered(bx, y, 104, 34);
    rrect(bx, y, 104, 34, 15); fillStroke(on ? '#ffe46b' : hv ? '#ffffff' : '#d9cfe8', on ? 3.5 : 2.5);
    txt('第 ' + (k + 1) + ' 頁', bx + 52, y + 18, 15, OUT);
    if (!on && hasNew(k)) { circ(bx + 98, y + 4, 8); fillStroke('#ff5a8a', 2); txt('!', bx + 98, y + 4.5, 11, '#ffffff'); }
    hit(bx, y, 104, 34, () => { shopPage[tab] = k; SFX.click(); });
    buttons[buttons.length - 1].label = '頁' + (k + 1);
  }
}
function drawCoin(x, y, r) {
  circ(x, y, r); fillStroke('#ffd84d', Math.max(2, r * 0.18));
  circ(x, y, r * 0.72); ctx.lineWidth = Math.max(1, r * 0.1); ctx.strokeStyle = '#e0a820'; ctx.stroke();
  drawStar(x, y + r * 0.04, r * 0.48, '#fff6c0', '#c98a10', Math.max(1, r * 0.1));
}
function coinPill(x, y, w = 150, h = 44) {
  rrect(x, y, w, h, h / 2); fillStroke('#fff6e8', 3);
  drawCoin(x + 24, y + h / 2, 15);
  txt(String(save.coins), x + w - 18, y + h / 2 + 1, 20, OUT, 'right');
  txt('星幣', x + 46, y + h / 2 + 1, 13, '#8a6a9a', 'left');
}
// 選關畫面下方：目前的出戰隊伍（點一下去夥伴商店編隊）
function drawTeamStrip(x, y) {
  const w = 396, h = 56, hv = hovered(x, y, w, h);
  rrect(x, y, w, h, 18); fillStroke(hv ? '#ffffff' : '#efe6ff', 3);
  txt('出戰', x + 30, y + h / 2 + 1, 15, '#6a4ab0');
  for (let i = 0; i < TEAM_MAX; i++) {
    const type = save.team[i], cx = x + 80 + i * 48;
    circ(cx, y + h / 2, 21); ctx.fillStyle = type ? '#ffe6f2' : 'rgba(90,70,130,.15)'; ctx.fill();
    if (type) { ctx.save(); circ(cx, y + h / 2, 21); ctx.clip(); ctx.translate(cx, y + h / 2 + 19); ctx.scale(0.5, 0.5); drawUnitIcon(type, 0, 0, 1); ctx.restore(); }
  }
  txt('編隊 ▶', x + w - 12, y + h / 2 + 1, 14, '#d0508a', 'right');
  hit(x, y, w, h, () => { SFX.click(); shopTab = 'units'; goShop(); });
  buttons[buttons.length - 1].label = '編隊';
}
function goShop() { state = 'shop'; aim = null; info = null; hold = null; showHelp = false; savePanel = null; upPanel = null; spUpPanel = null; staffPanel = false; }
// 法杖收藏面板：8 支法杖，達成條件就能換上
let staffPanel = false;
const STAFF_STAMP = { rainbow: '一道彩虹', clock: '一個大齒輪', frost: '一朵冰晶', paw: '一個貓掌印', comet: '一顆爆開的流星', moon: '一彎月亮', star: '一顆大星星' };
function drawStaffIcon(st, x, y, s, lit) {
  const pal = Object.assign({}, WIZ_BASE, (OUTFITS.find(o => o.id === save.outfit) || OUTFITS[0]).pal, { top: '' }, staffPal(st));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.3); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  drawStaff(pal, T, lit ? 1 : 0, lit ? '#ffe46b' : null);
  ctx.restore();
}
function drawStaffPanel() {
  markSeen(STAVES.filter(s => s.id !== 'base' && staffOwned(s.id)).map(s => 'staff_' + s.id));
  buttons = [];
  ctx.fillStyle = 'rgba(16,10,34,.75)'; ctx.fillRect(0, 0, W, H);
  hit(0, 0, W, H, () => {});
  const x = 150, y = 60, w = 980, h = 600;
  rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5);
  txt('維維的法杖收藏', x + 40, y + 46, 28, '#5a3f7a', 'left');
  txt('收集 ' + STAVES.filter(s => staffOwned(s.id)).length + ' / ' + STAVES.length + '・達成條件就能換上，跟每一套服裝都能搭', x + 290, y + 48, 14, '#8a6a9a', 'left');
  STAVES.forEach((st, i) => {
    const cw = 222, ch = 236, cx = x + 28 + (i % 4) * (cw + 8), cy = y + 82 + Math.floor(i / 4) * (ch + 10);
    const own = staffOwned(st.id), on = save.staff === st.id, hv = own && hovered(cx, cy, cw, ch), [n, m] = staffProg(st);
    rrect(cx, cy, cw, ch, 18); fillStroke(on ? '#fff2b0' : hv ? '#ffffff' : own ? '#fffaf2' : '#e4dcef', on ? 4 : 2.5);
    ctx.save(); rrect(cx + 3, cy + 3, cw - 6, 128, 15); ctx.clip();
    ctx.fillStyle = own ? '#efe6ff' : '#cfc4e0'; ctx.fillRect(cx, cy, cw, 132);
    if (!own) { ctx.filter = 'brightness(0)'; ctx.globalAlpha = 0.6; }
    drawStaffIcon(st, cx + cw / 2 - 4, cy + 122, 0.95, on);
    const sf = own && STAFF_FX[st.id];
    if (sf && (on || hv)) for (let k = 0; k < 6; k++) {    // 預覽：杖頭旁邊飄著這支法杖的粒子
      const f = (T * 0.6 + k / 6) % 1, an = k * 1.05 + T;
      ctx.globalAlpha = Math.sin(f * Math.PI);
      drawSuitPart({ x: cx + cw / 2 + 22 + Math.cos(an) * (16 + f * 34), y: cy + 44 + Math.sin(an) * 20 - f * 20, size: 4.5, rot: T * 2 + k, color: sf.colors[k % sf.colors.length], shape: sf.shape });
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    if (!own) drawLock(cx + cw - 22, cy + 22, 0.6);
    txt(st.name, cx + cw / 2, cy + 152, 18, OUT);
    if (own) { wrapText(st.desc, cx + 14, cy + 178, cw - 28, 17, 12, '#6a4f8a'); if (STAFF_FX[st.id]) txt('施法會在落點蓋' + STAFF_STAMP[st.id], cx + 14, cy + 220, 11, '#d0508a', 'left'); }
    else {
      wrapText(st.cond, cx + 14, cy + 176, cw - 28, 17, 12, '#a0306a');
      rrect(cx + 14, cy + 208, cw - 28, 12, 6); ctx.fillStyle = '#d8cce8'; ctx.fill();
      if (n > 0) { rrect(cx + 14, cy + 208, Math.max(12, (cw - 28) * n / m), 12, 6); ctx.fillStyle = '#ff8fb8'; ctx.fill(); }
      txt(n + ' / ' + m, cx + cw / 2, cy + 226, 11, '#8a6a9a');
    }
    if (on) txt('使用中', cx + cw - 14, cy + 150, 12, '#d0508a', 'right');
    hit(cx, cy, cw, ch, () => {
      if (!own) { SFX.fizzle(); return; }
      if (!on) { save.staff = st.id; applyOutfit(); writeSave(); SFX.star(); }
    });
    buttons[buttons.length - 1].label = (own ? '選' : '鎖') + st.name;
  });
  bigButton(x + w - 160, y + 18, 130, 46, '關閉', () => { staffPanel = false; SFX.click(); }, '#ffe46b', 20);
}
function shopIcon(id, x, y) {
  if (id === 'hp') drawSpellIcon('heal', x, y, 1.3);
  else if (id === 'gold') drawCrystal(x, y, 1.8);
  else if (id === 'mana') drawSpellIcon('starfall', x, y, 1.2);
  else if (id === 'owl') drawOwl(x, y + 22, T, 0, 0.85);
}
function hatSwatch(pal, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 8, 26, 8); fillStroke(pal.brim, 3);
  ctx.beginPath(); ctx.moveTo(-17, 6); ctx.quadraticCurveTo(-6, -14, 4, -28); ctx.quadraticCurveTo(10, -14, 17, 6); ctx.closePath(); fillStroke(pal.hat, 3);
  drawStar(-1, -6, 5, pal.trim, OUT, 1.5);
  ctx.restore();
}
function drawShop() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#1c1240'); sky.addColorStop(1, '#3a2458');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.5})`; circ(rnd(i + 7) * W, rnd(i + 70) * H, 1 + rnd(i) * 1.2); ctx.fill(); }
  txt('咕咕的星星小舖', 60, 64, 42, '#ffe46b', 'left', 9);
  txt('過關拿到「新」星星就有星幣：簡單 10、普通 15、困難 20（每顆），每次過關再 +3。', 60, 108, 15, '#ffffff', 'left', 4);
  coinPill(1080, 36, 160, 48);
  secret('coins', 1080, 36, 160, 48, () => { save.coins += 100; writeSave(); cheatFx(1120, 112, '密技：+100 星幣！'); SFX.coin(); });
  [['units', '夥伴'], ['adv', '冒險夥伴'], ['spells', '魔法書'], ['perks', '強化與服裝']].forEach(([id, label], k) => {
    const x = 470 + k * 152, y = 38, w = 142, h = 46, on = shopTab === id, hv = hovered(x, y, w, h);
    rrect(x, y, w, h, 20); fillStroke(on ? '#ffe46b' : hv ? '#ffffff' : '#d9cfe8', on ? 4 : 3);
    txt(label, x + w / 2, y + h / 2 + 1, 18, OUT);
    if (newBadge(id)) { circ(x + w - 8, y + 6, 9); fillStroke('#ff5a8a', 2.5); txt('!', x + w - 8, y + 6.5, 12, '#ffffff'); }
    hit(x, y, w, h, () => { shopTab = id; SFX.click(); });
    buttons[buttons.length - 1].label = '分頁' + label;
  });
  if (shopTab === 'adv' || shopTab === 'spells') drawPager(shopTab, 1000, 88);
  if (shopTab === 'units' || shopTab === 'adv') { drawShopUnits(shopTab === 'adv' ? REWARD_UNITS : [...BASE_UNITS, ...SHOP_UNITS]); shopFooter(); if (upPanel) drawUpPanel(); return; }
  if (shopTab === 'spells') { drawSpellBook(); shopFooter(); if (spUpPanel) drawSpellUpPanel(); return; }
  // 永久強化
  SHOP.forEach((it, i) => {
    const x = 60 + (i % 2) * 390, y = 140 + (i >> 1) * 182, w = 372, h = 166, n = save.shop[it.id] | 0, full = n >= it.max, cost = full ? 0 : it.cost[n];
    const fl = shopFlash[it.id] > 0 ? shopFlash[it.id] : 0;
    rrect(x, y, w, h, 20); fillStroke(fl ? '#fffbe0' : '#fff6e8', 4);
    circ(x + 52, y + 58, 36); fillStroke('#efe6ff', 3);
    shopIcon(it.id, x + 52, y + 58);
    txt(it.name, x + 104, y + 34, 22, OUT, 'left');
    for (let k = 0; k < it.max; k++) drawStar(x + 112 + k * 24, y + 64, 9, k < n ? '#ffe46b' : '#ddd4e6', OUT, 2);
    txt(n ? '現在：' + it.desc(n) : '還沒買', x + 104, y + 92, 14, n ? '#5a3f7a' : '#8a6a9a', 'left');
    txt(full ? '已經滿級了！' : '下一級：' + it.desc(n + 1), x + 24, y + 128, 14, full ? '#d0508a' : '#8a6a9a', 'left');
    if (!full) {
      const can = save.coins >= cost, bx = x + w - 128, by = y + 108, hv = hovered(bx, by, 112, 44);
      rrect(bx, by + 4, 112, 44, 18); ctx.fillStyle = OUT; ctx.fill();
      rrect(bx, by + (hv && can ? 2 : 0), 112, 44, 18); fillStroke(can ? '#ffe46b' : '#ddd4e6', 3);
      drawCoin(bx + 24, by + 22, 11);
      txt(String(cost), bx + 74, by + 23, 18, can ? OUT : '#8a7a9a');
      hit(bx, by, 112, 44, () => {
        if (buyShop(it.id)) { SFX.star(); shopFlash[it.id] = 0.4; }
        else SFX.fizzle();
      });
      buttons[buttons.length - 1].label = '買' + it.name;
    }
  });
  // 強化開關
  {
    const x = 60, y = 512, w = 762, h = 56, on = save.useShop !== false, hv = hovered(x, y, w, h);
    rrect(x, y, w, h, 22); fillStroke(hv ? '#ffffff' : '#efe6ff', 3);
    rrect(x + 18, y + 13, 64, 30, 15); fillStroke(on ? '#7be38a' : '#c9c0d8', 3);
    circ(x + (on ? 66 : 34), y + 28, 11); fillStroke('#ffffff', 3);
    txt(on ? '強化：開啟' : '強化：關閉（挑戰原本的難度）', x + 100, y + 29, 18, OUT, 'left');
    txt('關掉也不會退星幣，隨時可以再打開', x + w - 20, y + 29, 13, '#8a6a9a', 'right');
    hit(x, y, w, h, () => { save.useShop = !on; writeSave(); SFX.click(); });
    buttons[buttons.length - 1].label = '強化開關';
  }
  // 服裝
  const px = 856, py = 110, pw = 384, ph = 520;
  panel(px, py, pw, ph, 22);
  txt('維維的服裝', px + 214, py + 56, 20, '#ffe46b', 'left', 5);
  { const bx = px + 16, by = py + 14, hv = hovered(bx, by, 96, 30);
    rrect(bx, by, 96, 30, 15); fillStroke(hv ? '#ffffff' : '#ffe46b', 2.5); txt('換裝室', bx + 48, by + 16, 14, OUT);
    hit(bx, by, 96, 30, () => { SFX.click(); goWardrobe('shop'); }); buttons[buttons.length - 1].label = '進換裝室'; }
  ell(px + 110, py + 192, 66, 13); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fill();
  drawWizard(px + 110, py + 192, 0.95, T, Math.sin(T * 0.8) > 0.6 ? 1 : 0, '#ffd84d');
  { const fx = SUIT_FX[save.outfit];                     // 章節服裝：預覽施法特效
    if (fx) for (let i = 0; i < 7; i++) {
      const f = (T * 0.45 + i / 7) % 1, a = i * 2.4;
      ctx.globalAlpha = Math.sin(f * Math.PI);
      drawSuitPart({ x: px + 110 + Math.cos(a) * (30 + f * 50), y: py + 140 - f * 60 * (fx.g < 0.3 ? 0.4 : -0.6) + Math.sin(a) * 30, size: 4.5, rot: T * (i % 2 ? 2 : -2) + i, color: fx.colors[i % fx.colors.length], shape: fx.shape });
    }
    ctx.globalAlpha = 1; }
  markSeen(OUTFITS.filter(o => (o.ch || o.codex) && outfitOwned(o)).map(o => 'suit_' + o.id));
  // 服裝格子：一排 4 個（滑鼠移上去，上面會顯示那一套的介紹）
  const cols = 4, tw = 82, th = 92;
  let show = OUTFITS.find(o => o.id === save.outfit) || OUTFITS[0], showHv = false;
  OUTFITS.forEach((o, i) => {
    const x = px + 18 + (i % cols) * (tw + 4), y = py + 210 + Math.floor(i / cols) * (th + 6), owned = outfitOwned(o), wearing = save.outfit === o.id;
    const hv = hovered(x, y, tw, th), can = owned || (!o.ch && !o.codex && save.coins >= o.cost);
    if (hv) { show = o; showHv = true; }
    rrect(x, y, tw, th, 14); fillStroke(wearing ? '#fff2b0' : hv ? '#ffffff' : owned ? '#fff6e8' : '#e4dcef', wearing ? 4 : 2.5);
    ctx.save(); rrect(x + 3, y + 3, tw - 6, th - 30, 11); ctx.clip();
    ctx.fillStyle = o.codex ? '#e2f0ff' : o.ch ? '#ffe6f2' : '#efe6ff'; ctx.fillRect(x, y, tw, th);
    if (!owned && (o.ch || o.codex)) ctx.globalAlpha = 0.35;
    drawWizard(x + tw / 2 - 4, y + th - 8, 0.36, T + i, 0, null, Object.assign({}, WIZ_BASE, o.pal));
    ctx.restore();
    if ((o.ch || o.codex) && !owned) drawLock(x + tw - 16, y + 16, 0.5);
    if (o.codex) { circ(x + 14, y + 14, 10); fillStroke('#5a8ad8', 2); txt('鑑', x + 14, y + 14.5, 10, '#ffffff'); }
    if (o.ch) { circ(x + 14, y + 14, 10); fillStroke('#ff8fb8', 2); txt(String(o.ch), x + 14, y + 14.5, 10, '#ffffff'); }
    txt(o.name, x + tw / 2, y + th - 17, o.name.length > 4 ? 11 : 12, OUT);
    if (wearing) txt('穿著中', x + tw / 2, y + th - 5, 10, '#d0508a');
    else if (owned) txt('點一下穿上', x + tw / 2, y + th - 5, 9.5, '#8a6a9a');
    else if (o.codex) { const [n, m] = codexCount(); txt('圖鑑 ' + n + '/' + m, x + tw / 2, y + th - 5, 9.5, '#2f5a9a'); }
    else if (o.ch) { const [n, m] = chHardCount(o.ch); txt('困難三星 ' + n + '/' + m, x + tw / 2, y + th - 5, 9.5, '#a0306a'); }
    else { drawCoin(x + tw / 2 - 16, y + th - 6, 6); txt(String(o.cost), x + tw / 2 + 6, y + th - 5, 11, can ? OUT : '#a89ab8'); }
    hit(x, y, tw, th, () => {
      if (wearing) return;
      if (buyOutfit(o.id)) owned ? SFX.click() : SFX.star(); else SFX.fizzle();
    });
    buttons[buttons.length - 1].label = (owned ? '穿上' : o.ch || o.codex ? '鎖' : '買') + o.name;
  });
  txt((showHv ? '' : '穿著：') + show.name, px + 214, py + 100, 18, '#ffffff', 'left');
  wrapText(show.desc, px + 214, py + 126, 156, 18, 13, '#c9b8e8');
  if (SUIT_FX[show.id]) txt('出戰特效：' + SUIT_FX[show.id].name, px + 214, py + 166, 12, '#ffe46b', 'left');
  if (!(showHv && !outfitOwned(show))) {                  // 法杖收藏：打開選法杖的面板
    const cur = STAVES.find(s => s.id === save.staff) || STAVES[0], bx = px + 214, by = py + 180, hv = hovered(bx, by, 156, 30);
    rrect(bx, by, 156, 30, 15); fillStroke(hv ? '#ffffff' : '#fff2b0', 2.5);
    txt('法杖：' + cur.name, bx + 78, by + 16, 13, OUT);
    if (STAVES.some(s => s.id !== 'base' && staffOwned(s.id) && !save.seenNew.includes('staff_' + s.id))) { circ(bx + 150, by + 2, 9); fillStroke('#ff5a7a', 2); txt('!', bx + 150, by + 3, 12, '#ffffff'); }
    hit(bx, by, 156, 30, () => { staffPanel = true; SFX.click(); });
    buttons[buttons.length - 1].label = '換法杖';
  }
  if (show.codex && !outfitOwned(show)) wrapText('冒險圖鑑全部收集完就會得到！', px + 214, py + 186, 156, 15, 12, '#a8d8ff');
  if (show.ch && !outfitOwned(show)) wrapText('第' + ['九', '十', '十一', '十二', '十三', '十四', '十五'][show.ch - 9] + '章的每一關都用「困難」拿到三星就會得到！', px + 214, py + 186, 156, 15, 12, '#ffb0d0');
  shopFooter();
  if (staffPanel) drawStaffPanel();
}
function shopFooter() {
  drawSecretFx();
  bigButton(40, 634, 170, 50, '回選關', () => { SFX.click(); goLevels(); }, '#fff6e8', 18);
  if (shopTab === 'perks') txt('星星總數 ' + totalStars() + '／' + LEVELS.length * 9, 230, 660, 15, '#c9b8e8', 'left');
  roundBtn(1236, 680, 22, 'sound', toggleSound);
  for (const k in shopFlash) shopFlash[k] -= 1 / 60;
}
// ============================================================
//  圖鑑：夥伴、塔、魔法、人物、劇情（看過、拿到的才會顯示）
// ============================================================
const CODEX_TABS = [['units', '夥伴'], ['towers', '塔'], ['spells', '魔法'], ['people', '人物'], ['story', '劇情']];
const CN_NUM = { 9: '九', 10: '十', 11: '十一', 12: '十二', 13: '十三', 14: '十四', 15: '十五' };
const PEOPLE = [
  { id: 'vivi',   role: '主角', bio: '戴著星帽、拿著棒棒糖法杖的見習小法師。這次不守城了，換她帶著夥伴們一路反攻，把大家救回來！' },
  { id: 'owl',    role: '搭檔', bio: '維維的貓頭鷹搭檔，什麼都知道一點，負責提醒和偵察。最喜歡點心，看到糖晶眼睛會發亮。' },
  { id: 'master', role: '師父', bio: '維維的師父，溫柔又有智慧。被困在鐘塔、又被拉進夢裡，等著維維來叫醒他。' },
  { id: 'moen',   role: '大法師', bio: '曾經在黑暗裡待過很久的大法師，後來成了維維的好夥伴。緊要關頭會被召喚出來幫忙。' },
  { id: 'clock',  ch: 9,  boss: '9-5',  role: '第九章的對手', bio: '發條鐘塔的主人，滿屋子都是齒輪和鬧鐘。會倒轉時間，把夥伴往回拉。被打敗後，答應用發條準時叫太陽起床。' },
  { id: 'raven',  ch: 10, boss: '10-4', role: '第十章的對手', bio: '夢之彼岸的渡鴉，喜歡躲在霧裡，還會偷走存太多的糖晶。後來負責划船，載大家去看日出。' },
  { id: 'night',  ch: 11, boss: '11-4', role: '第十一章的對手', bio: '夢魘之心的主人，會封印維維的魔法。其實只是不想一個人待在黑漆漆的夢裡。' },
  { id: 'nox',    ch: 12, boss: '12-4', role: '第十二章的對手', bio: '從虛空裂縫來的諾克斯，會蓋黑洞塔把夥伴吸過去。他只是想看看星星長什麼樣子。' },
  { id: 'shade',  ch: 13, boss: '13-4', role: '第十三章的對手', bio: '維維的影子。因為大家只抬頭看星星，從來沒人低頭看看影子，就把流星拉了下來。後來變成了夥伴。' },
  { id: 'yuki',   ch: 14, boss: '14-4', role: '第十四章的對手', bio: '霜雪之國的雪姬，會蓋雪牆擋住夥伴。她是雪做的，很怕朋友們會融化不見。' },
  { id: 'cat',    ch: 15, boss: '15-4', role: '最終章的對手', bio: '住在月亮奶盤上的月貓王，想把月亮吃掉。因為每天晚上只有月亮陪他，他怕哪天月亮也不見了。' },
];
let codexTab = 'units', codexFrom = 'title';
const codexSel = {};
function goCodex(from) { if (from) codexFrom = from; state = 'codex'; aim = null; info = null; showHelp = false; savePanel = null; G = null; setMusic('title'); }
function codexBack() { SFX.click(); if (codexFrom === 'levels') goLevels(); else goTitle(); }
function seenIntroCh(ch) { return !!save[ch === 9 ? 'seenIntro' : 'seenIntro' + ch]; }
function seenEndCh(ch) { return !!save[ch === 9 ? 'seenEnd' : 'seenEnd' + ch]; }
function towerLevels(type) { return LEVELS.filter(L => L.towers.includes(type)); }
function towerSeen(type) { return towerLevels(type).some(L => clearedLevel(L.id)); }
function personMet(p) { return !p.ch || seenIntroCh(p.ch); }
function levelName(id) { const L = LEVELS.find(L => L.id === id); return L ? '第' + CN_NUM[L.ch] + '章「' + L.name + '」' : ''; }
// 每個分頁的條目：{ id, known, name, hint }
function codexItems(tab) {
  if (tab === 'units') return ALL_UNITS.map(id => {
    const r = rewardOf('unit', id), known = save.units.includes(id);
    return { id, known, name: UNIT[id].name, hint: SHOP_UNITS.includes(id) ? '在星星小舖用星幣買就會加入。' : r ? '打過' + levelName(r.at) + '就會加入。' : '' };
  });
  if (tab === 'towers') return TOWER_TYPES.map(id => {
    const L = towerLevels(id)[0];
    return { id, known: towerSeen(id), name: TOWER[id].name, hint: L ? '打過' + levelName(L.id) + '就會記下來。' : '' };
  });
  if (tab === 'spells') return SPELLS.map(S => {
    const r = rewardOf('spell', S.id);
    return { id: S.id, known: spellOwned(S.id), name: S.name, hint: r ? '打過' + levelName(r.at) + '就會學會。' : '' };
  });
  if (tab === 'people') return PEOPLE.map(p => ({ id: p.id, known: personMet(p), name: NAMES[p.id], hint: p.ch ? '打到第' + CN_NUM[p.ch] + '章就會遇到。' : '' }));
  return [];
}
function codexCount() {
  let n = 0, m = 0;
  for (const [tab] of CODEX_TABS) for (const it of codexItems(tab)) { m++; if (it.known) n++; }
  return [n, m];
}
function drawCodexThumb(tab, id, x, y, s) {   // (x, y) 是格子的中心
  if (tab === 'units') drawUnitIcon(id, x, y + 26 * s, s * (UNIT[id].big ? 0.8 : 1.1));
  else if (tab === 'towers') {
    const L = towerLevels(id)[0];
    ctx.save(); ctx.translate(x, y + 18 * s); ctx.scale(0.62 * s, 0.62 * s); drawTower(Object.assign(fakeTower(id, 0), { skin: (L && L.skin) || 'base' }), false); ctx.restore();
  } else if (tab === 'spells') drawSpellIcon(SPELL[id].icon, x, y, 1.25 * s);
  else if (tab === 'people') drawPortrait(id, x, y, 30 * s);
}
function drawCodex() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#1c1240'); sky.addColorStop(1, '#3a2458');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.5})`; circ(rnd(i + 7) * W, rnd(i + 70) * H, 1 + rnd(i) * 1.2); ctx.fill(); }
  txt('維維的冒險圖鑑', 60, 64, 40, '#ffe46b', 'left', 9);
  const [cn, cm] = codexCount();
  txt('收集 ' + cn + ' / ' + cm, 60, 104, 16, '#c9b8e8', 'left');
  CODEX_TABS.forEach(([id, label], i) => {
    const x = 470 + i * 150, y = 36, on = codexTab === id, hv = hovered(x, y, 138, 48);
    rrect(x, y + 4, 138, 48, 20); ctx.fillStyle = OUT; ctx.fill();
    rrect(x, y + (hv && !on ? 2 : 0), 138, 48, 20); fillStroke(on ? '#ffe46b' : '#e4dcef', 3);
    txt(label, x + 69, y + 25, 19, OUT);
    if (id !== 'story') { const its = codexItems(id); txt(its.filter(t => t.known).length + '/' + its.length, x + 124, y + 40, 10, '#8a6a9a', 'right'); }
    hit(x, y, 138, 48, () => { codexTab = id; SFX.click(); });
    buttons[buttons.length - 1].label = '圖鑑' + label;
  });
  if (codexTab === 'story') drawCodexStory(); else drawCodexGrid();
  bigButton(40, 634, 170, 50, codexFrom === 'levels' ? '回選關' : '回標題', codexBack, '#fff6e8', 18);
  drawCodexRewards();
  roundBtn(1236, 680, 22, 'sound', toggleSound);
}
// 收集獎勵的進度條：25%、50%、75%、100%
function drawCodexRewards() {
  const [n, m] = codexCount(), x0 = 250, x1 = 1170, y = 652;
  rrect(x0, y - 7, x1 - x0, 14, 7); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fill();
  if (n > 0) { rrect(x0, y - 7, Math.max(14, (x1 - x0) * n / m), 14, 7); ctx.fillStyle = '#ffe46b'; ctx.fill(); }
  txt('收集獎勵', x0, y - 22, 13, '#c9b8e8', 'left');
  CODEX_MS.forEach((M, i) => {
    const x = x0 + (x1 - x0) * M.p - (i === 3 ? 22 : 0), got = save.codexGot.includes(i), ready = codexReady(i), need = codexNeed(i);
    if (ready) drawGlow(x, y, 34 + Math.sin(T * 5) * 4, '#ffe46b', 0.8);
    circ(x, y, 22); fillStroke(got ? '#7be38a' : ready ? '#ffe46b' : '#5a4a78', 3);
    if (got) { ctx.strokeStyle = OUT; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x - 2, y + 7); ctx.lineTo(x + 10, y - 7); ctx.stroke(); }
    else if (M.suit) hatSwatch(Object.assign({}, WIZ_BASE, OUTFITS.find(o => o.id === M.suit).pal), x, y + 4, 0.55);
    else if (M.staff) { ctx.save(); ctx.translate(x, y); ctx.rotate(0.6); rrect(-2.5, -4, 5, 22, 2); fillStroke('#ffffff', 2); circ(0, -8, 8); ctx.fillStyle = (() => { const g = ctx.createLinearGradient(-8, -16, 8, 0); ['#ff6a8a', '#ffe46b', '#7be38a', '#7ad7ff', '#a98bff'].forEach((c, k) => g.addColorStop(k / 4, c)); return g; })(); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    else drawCoin(x, y, 12);
    txt(ready ? '領取！' : got ? '已領取' : need + ' 個', x, y - 32, 12, ready ? '#ffe46b' : got ? '#7be38a' : '#c9b8e8');
    txt(M.gift, x, y + 36, 11, got ? '#a898c8' : '#ffffff');
    hit(x - 24, y - 24, 48, 48, () => {
      if (codexClaim(i)) { SFX.star(); codexToast = { i, t: 2.2 }; }
      else SFX.fizzle();
    });
    buttons[buttons.length - 1].label = '獎勵' + (i + 1);
  });
  if (codexToast && codexToast.t > 0) {
    const M = CODEX_MS[codexToast.i], a = Math.min(1, codexToast.t * 2);
    ctx.globalAlpha = a;
    rrect(W / 2 - 230, 300, 460, 90, 22); fillStroke('#fff6e8', 4);
    drawCoin(W / 2 - 180, 345, 18);
    txt('收集到 ' + Math.round(M.p * 100) + '%！', W / 2 + 20, 330, 22, '#d0508a');
    txt('得到 ' + M.gift + (M.staff ? '（已經換上）' : M.suit ? '（已經換上）' : ''), W / 2 + 20, 362, 15, OUT);
    ctx.globalAlpha = 1;
    codexToast.t -= 1 / 60;
  }
}
let codexToast = null;
// 標題、選關的「圖鑑」按鈕：有獎勵可以領的時候畫一個驚嘆號
function codexBadge(x, y) { if (codexClaimable()) { circ(x, y, 11); fillStroke('#ff5a7a', 2.5); txt('!', x, y + 1, 14, '#ffffff'); } }
function drawCodexGrid() {
  const tab = codexTab, items = codexItems(tab), people = tab === 'people';
  const cols = people ? 4 : 7, cw = people ? 182 : 104, ch = people ? 150 : 112, gap = people ? 10 : 6, gx = 40, gy = 134;
  if (!items.some(t => t.id === codexSel[tab])) codexSel[tab] = (items.find(t => t.known) || items[0]).id;
  items.forEach((it, i) => {
    const x = gx + (i % cols) * (cw + gap), y = gy + Math.floor(i / cols) * (ch + gap), sel = codexSel[tab] === it.id, hv = hovered(x, y, cw, ch);
    rrect(x, y, cw, ch, 16); fillStroke(sel ? '#fff2b0' : hv ? '#ffffff' : it.known ? '#fff6e8' : '#4a3a6a', sel ? 4 : 2.5);
    const cx = x + cw / 2, cy = y + ch / 2 - 12;
    ctx.save(); rrect(x + 2, y + 2, cw - 4, ch - 26, 14); ctx.clip();
    if (it.known) drawCodexThumb(tab, it.id, cx, cy, people ? 1.3 : 1);
    else {                                                  // 還沒遇到：只看得到剪影
      ctx.save(); ctx.globalAlpha = 0.85; ctx.filter = 'brightness(0)'; drawCodexThumb(tab, it.id, cx, cy, people ? 1.3 : 1); ctx.restore();
      txt('？', cx, cy, 24, '#c9b8e8', 'center', 4);
    }
    ctx.restore();
    txt(it.known ? it.name : '？？？', cx, y + ch - 14, it.known && it.name.length > 5 ? 12 : 14, it.known ? OUT : '#c9b8e8');
    hit(x, y, cw, ch, () => { codexSel[tab] = it.id; SFX.click(); });
    buttons[buttons.length - 1].label = '條目' + (it.known ? it.name : it.id);
  });
  drawCodexDetail(tab, items.find(t => t.id === codexSel[tab]));
}
function statRow(label, val, x, y, w) {
  txt(label, x, y, 14, '#c9b8e8', 'left');
  txt(String(val), x + w, y, 15, '#ffffff', 'right');
}
function drawCodexDetail(tab, it) {
  const px = 820, py = 120, pw = 420, ph = 496;
  panel(px, py, pw, ph, 22);
  const cx = px + pw / 2, top = py + 20;
  circ(cx, top + 92, 82); ctx.fillStyle = it.known ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.25)'; ctx.fill();
  if (it.known) drawCodexThumb(tab, it.id, cx, top + 86, tab === 'people' ? 2.4 : 2);
  else { ctx.save(); ctx.filter = 'brightness(0)'; ctx.globalAlpha = 0.85; drawCodexThumb(tab, it.id, cx, top + 86, tab === 'people' ? 2.4 : 2); ctx.restore(); txt('？', cx, top + 86, 48, '#c9b8e8', 'center', 6); }
  const tx = px + 28, tw = pw - 56;
  if (!it.known) {
    txt('？？？', cx, top + 210, 28, '#ffe46b', 'center', 6);
    txt('還沒遇到', cx, top + 248, 16, '#c9b8e8');
    if (it.hint) wrapText(it.hint, cx - tw / 2, top + 290, tw, 22, 16, '#ffb0d0');
    return;
  }
  let y = top + 204;
  txt(it.name, cx, y, 28, '#ffe46b', 'center', 6); y += 34;
  if (tab === 'units') {
    const U = UNIT[it.id], lv = (save.ulv && save.ulv[it.id]) || 1, tags = [U.air && '會飛', U.armor && '硬殼', U.big && '巨型'].filter(Boolean);
    txt(U.from + (tags.length ? '・' + tags.join('・') : '') + (lv > 1 ? '・Lv' + lv : ''), cx, y, 14, '#ffd0e8'); y += 26;
    y += wrapText(typeof U.desc === 'function' ? U.desc() : U.desc, tx, y, tw, 20, 15, '#ffffff') * 20 + 4;
    const half = (tw - 24) / 2;
    [['價格', U.cost + ' 糖晶'], ['血量', U.hp], ['速度', U.speed], ['收入', '+' + U.eco], ['打核心', U.breach], ['能派出', U.unlock ? '開打 ' + U.unlock + ' 分後' : '一開始']].forEach(([a, b], i) =>
      statRow(a, b, tx + (i % 2) * (half + 24), y + Math.floor(i / 2) * 26, half));
  } else if (tab === 'towers') {
    const D = TOWER[it.id], L = towerLevels(it.id)[0];
    txt('第' + CN_NUM[L.ch] + '章開始出現', cx, y, 14, '#ffd0e8'); y += 26;
    y += wrapText(D.desc, tx, y, tw, 20, 15, '#ffffff') * 20;
    if (D.hits || D.shell) { txt([D.hits, D.shell].filter(Boolean).join('・'), tx, y, 13, '#c9b8e8', 'left'); y += 24; }
    const half = (tw - 24) / 2, rows = [['價格', D.cost + ' 金幣'], ['射程', D.range]];
    if (D.dmg) rows.push(['傷害', D.dmg], ['間隔', D.rate + ' 秒']);
    rows.forEach(([a, b], i) => statRow(a, b, tx + (i % 2) * (half + 24), y + Math.floor(i / 2) * 26, half));
    y += Math.ceil(rows.length / 2) * 26 + 6;
    const alt = Object.keys(SKIN).filter(k => SKIN[k][it.id]).map(k => '「' + SKIN[k][it.id].name + '」');
    if (alt.length) wrapText('在夢之彼岸的樣子叫做' + alt.join('、') + '。', tx, y, tw, 18, 13, '#a8e8ff');
  } else if (tab === 'spells') {
    const S = SPELL[it.id], lv = (save.slv && save.slv[it.id]) || 1;
    txt('快捷鍵 ' + S.key + (lv > 1 ? '・Lv' + lv : ''), cx, y, 14, '#ffd0e8'); y += 26;
    y += wrapText(S.desc, tx, y, tw, 20, 15, '#ffffff') * 20 + 4;
    const half = (tw - 24) / 2;
    [['魔力', S.cost], ['冷卻', S.cd + ' 秒'], ['範圍', S.r || '全場']].forEach(([a, b], i) => statRow(a, b, tx + (i % 2) * (half + 24), y + Math.floor(i / 2) * 26, half));
  } else if (tab === 'people') {
    const p = PEOPLE.find(p => p.id === it.id), beat = p.boss && clearedLevel(p.boss);
    txt(p.role + (beat ? '・已經打敗' : ''), cx, y, 14, beat ? '#7be38a' : '#ffd0e8'); y += 28;
    wrapText(p.bio, tx, y, tw, 22, 15, '#ffffff');
  }
}
// 劇情：每一章的開場、每一關的關前劇情、結局
function storyFor(ch, kind, L) {
  if (kind === 'intro') return ch === 9 ? INTRO : { 10: INTRO10, 11: INTRO11, 12: INTRO12, 13: INTRO13, 14: INTRO14, 15: INTRO15 }[ch];
  if (kind === 'end') return ch === 9 ? ENDING : { 10: ENDING10, 11: ENDING11, 12: ENDING12, 13: ENDING13, 14: ENDING14, 15: ENDING15 }[ch];
  return STORIES[L.id];
}
function replayStory(lines, lvIdx) { SFX.click(); loadLevel(lvIdx); playStory(lines, () => goCodex()); }
function drawCodexStory() {
  const chs = Object.keys(CHAPTERS).map(Number);
  chs.forEach((ch, r) => {
    const y = 132 + r * 68, C = CHAPTERS[ch], idx = chLevels(ch), met = seenIntroCh(ch);
    rrect(40, y, 1200, 60, 18); ctx.fillStyle = met ? 'rgba(255,255,255,.1)' : 'rgba(0,0,0,.2)'; ctx.fill();
    drawPortrait(C.foe, 76, y + 30, 22);
    if (!met) { ctx.save(); circ(76, y + 30, 22); ctx.fillStyle = 'rgba(20,12,40,.85)'; ctx.fill(); ctx.restore(); txt('？', 76, y + 30, 18, '#c9b8e8'); }
    txt('第' + CN_NUM[ch] + '章', 110, y + 20, 13, '#c9b8e8', 'left');
    txt(met ? C.name : '？？？', 110, y + 42, 19, met ? '#ffe46b' : '#8a7aa8', 'left');
    const btns = [['開場', 'intro', null, met, idx[0]]];
    idx.forEach((i, k) => btns.push([String(k + 1) + '・' + LEVELS[i].name, 'level', LEVELS[i], i < save.unlocked && met, i]));
    btns.push(['結局', 'end', null, seenEndCh(ch), idx[idx.length - 1]]);
    let x = 260;
    for (const [label, kind, L, ok, li] of btns) {
      const w = kind === 'level' ? Math.max(110, label.length * 15 + 24) : 80, hv = ok && hovered(x, y + 10, w, 40);
      rrect(x, y + 10, w, 40, 16); fillStroke(!ok ? '#5a4a78' : kind === 'level' ? (hv ? '#ffffff' : '#fff6e8') : (hv ? '#fff2b0' : '#ffe46b'), 2.5);
      txt(ok ? label : kind === 'level' ? label.split('・')[0] + '・？？？' : '？？？', x + w / 2, y + 31, 14, ok ? OUT : '#a898c8');
      if (ok) {
        const lines = storyFor(ch, kind, L);
        hit(x, y + 10, w, 40, () => replayStory(lines, li));
        buttons[buttons.length - 1].label = '劇情' + ch + '-' + (kind === 'level' ? L.id : kind);
      }
      x += w + 8;
    }
  });
  txt('還沒看過的劇情會顯示「？？？」，打到那裡就能重看。', 640, 612, 13, '#c9b8e8');
}

// ============================================================
//  成就畫面：24 枚獎章，達成就能領星幣
// ============================================================
const achUI = { from: 'levels', toast: null, cat: 'all' };
function goAch(from) { achUI.from = from; achUI.toast = null; state = 'ach'; aim = null; info = null; showHelp = false; savePanel = null; staffPanel = false; G = null; setMusic('title'); }
function achBadge(x, y) { if (achClaimable().length) { circ(x, y, 11); fillStroke('#ff5a7a', 2.5); txt('!', x, y + 1, 14, '#ffffff'); } }
function drawAchIcon(icon, x, y, r) {
  const [k, v] = icon.split(':');
  ctx.save(); circ(x, y, r - 2); ctx.clip();
  if (k === 'u') drawUnitIcon(v, x, y + r * 0.62, r / 40);
  else if (k === 's') drawSpellIcon(v, x, y, r / 26);
  else if (k === 'p') { ctx.restore(); drawPortrait(v, x, y, r - 3); return; }
  else if (k === 'pet') drawPet(v, 2, x, y + r * 0.7, r / 34, T);
  else if (k === 'star') drawStar(x, y, r * 0.6, '#ffe46b', OUT, 3);
  else if (k === 'stars') { drawStar(x - r * 0.3, y + r * 0.15, r * 0.38, '#ffe46b', OUT, 2.5); drawStar(x + r * 0.32, y + r * 0.2, r * 0.32, '#ffb0d0', OUT, 2.5); drawStar(x, y - r * 0.35, r * 0.3, '#bff0ff', OUT, 2.5); }
  else if (k === 'hard') { drawStar(x, y + 2, r * 0.58, '#ff6a8a', OUT, 3); txt('難', x, y + 4, r * 0.42, '#ffffff', 'center', 3); }
  else if (k === 'flag') { ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - r * 0.3, y + r * 0.6); ctx.lineTo(x - r * 0.3, y - r * 0.6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - r * 0.3, y - r * 0.6); ctx.lineTo(x + r * 0.5, y - r * 0.35); ctx.lineTo(x - r * 0.3, y - r * 0.08); ctx.closePath(); fillStroke('#ff8fb8', 2.5); drawStar(x + r * 0.02, y - r * 0.34, r * 0.13, '#ffe46b', OUT, 1); }
  else if (k === 'nospell') { drawSpellIcon('haste', x, y, r / 30); ctx.strokeStyle = '#ff5a7a'; ctx.lineWidth = 5; circ(x, y, r * 0.62); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - r * 0.44, y - r * 0.44); ctx.lineTo(x + r * 0.44, y + r * 0.44); ctx.stroke(); }
  else if (k === 'clock') { circ(x, y, r * 0.6); fillStroke('#fff6e8', 3); ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - r * 0.4); ctx.moveTo(x, y); ctx.lineTo(x + r * 0.3, y + r * 0.1); ctx.stroke();
    ctx.fillStyle = '#ffe46b'; ctx.strokeStyle = OUT; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + r * 0.55, y - r * 0.7); ctx.lineTo(x + r * 0.3, y - r * 0.25); ctx.lineTo(x + r * 0.5, y - r * 0.25); ctx.lineTo(x + r * 0.3, y + r * 0.15); ctx.lineTo(x + r * 0.72, y - r * 0.38); ctx.lineTo(x + r * 0.52, y - r * 0.38); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (k === 'ult') { drawGlow(x, y, r, '#ffe46b', 0.7); drawStar(x, y, r * 0.55, '#fff2b0', OUT, 3); for (let i = 0; i < 3; i++) drawStar(x - r * 0.5 + i * r * 0.5, y - r * 0.62 + (i % 2) * 6, r * 0.13, '#ffe46b', OUT, 1); }
  else if (k === 'suit') drawWizard(x - 2, y + r * 1.35, r / 52, T, 0, null, Object.assign({}, WIZ_BASE, (OUTFITS.find(o => o.id === 'comet') || OUTFITS[0]).pal, { top: '' }));
  else if (k === 'staff') drawStaffIcon(STAVES.find(s => s.id === 'moon') || STAVES[0], x - 2, y + r * 0.72, r / 46, true);
  else if (k === 'book') { rrect(x - r * 0.5, y - r * 0.5, r, r, 5); fillStroke('#8fd0ff', 3); rrect(x - r * 0.38, y - r * 0.4, r * 0.76, r * 0.8, 3); fillStroke('#ffffff', 2); drawStar(x, y, r * 0.22, '#ffe46b', OUT, 1.5); }
  else if (k === 'inf' || k === 'inf2') { txt('∞', x, y - 2, r * (k === 'inf2' ? 1.1 : 0.9), k === 'inf2' ? '#d0508a' : '#ff8fb8', 'center', 4); if (k === 'inf2') { drawStar(x - r * 0.5, y - r * 0.45, r * 0.15, '#ffe46b', OUT, 1); drawStar(x + r * 0.5, y + r * 0.45, r * 0.15, '#ffe46b', OUT, 1); } }
  else if (k === 'up') { ctx.fillStyle = '#a8f0c8'; ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - r * 0.62); ctx.lineTo(x + r * 0.5, y - r * 0.05); ctx.lineTo(x + r * 0.2, y - r * 0.05); ctx.lineTo(x + r * 0.2, y + r * 0.55); ctx.lineTo(x - r * 0.2, y + r * 0.55); ctx.lineTo(x - r * 0.2, y - r * 0.05); ctx.lineTo(x - r * 0.5, y - r * 0.05); ctx.closePath(); ctx.fill(); ctx.stroke(); txt('3', x, y + r * 0.22, r * 0.36, OUT); }
  else if (k === 'crown') { ctx.fillStyle = '#ffe46b'; ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - r * 0.55, y + r * 0.35); ctx.lineTo(x - r * 0.6, y - r * 0.35); ctx.lineTo(x - r * 0.25, y - r * 0.05); ctx.lineTo(x, y - r * 0.5); ctx.lineTo(x + r * 0.25, y - r * 0.05); ctx.lineTo(x + r * 0.6, y - r * 0.35); ctx.lineTo(x + r * 0.55, y + r * 0.35); ctx.closePath(); ctx.fill(); ctx.stroke(); for (const k2 of [-1, 0, 1]) { circ(x + k2 * r * 0.28, y + r * 0.15, 3); ctx.fillStyle = k2 ? '#ff8fb8' : '#8fd0ff'; ctx.fill(); } }
  ctx.restore();
}
function drawMedal(a, x, y, r, state) {                   // state：0 還沒達成、1 可以領、2 領過了
  const col = ACH_CATS[a.cat][1];
  if (state > 0) for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + k * r * 0.25, y + r * 0.6); ctx.lineTo(x + k * r * 0.62, y + r * 1.35); ctx.lineTo(x + k * r * 0.2, y + r * 1.15); ctx.lineTo(x, y + r * 0.7); ctx.closePath(); fillStroke(k < 0 ? col : '#fff6e8', 2.5); }
  if (state === 1) drawGlow(x, y, r * 1.7 + Math.sin(T * 4) * 4, '#ffe46b', 0.7);
  circ(x, y, r + 4); fillStroke(state === 2 ? '#ffd84d' : state === 1 ? '#fff2b0' : '#b8aed0', 3);
  circ(x, y, r - 1); ctx.fillStyle = state ? '#fffaf0' : '#e4dcef'; ctx.fill();
  ctx.save(); if (!state) { ctx.filter = 'grayscale(1)'; ctx.globalAlpha *= 0.45; }
  drawAchIcon(a.icon, x, y, r);
  ctx.restore();
  if (state === 2) { circ(x + r * 0.78, y - r * 0.72, 10); fillStroke('#a8f0c8', 2.5); txt('✓', x + r * 0.78, y - r * 0.71, 13, OUT); }
}
function drawAch() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#2a1a4a'); sky.addColorStop(1, '#4a2a5a');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.5})`; circ(rnd(i + 9) * W, rnd(i + 90) * H, 1 + rnd(i) * 1.2); ctx.fill(); }
  txt('成就獎章', 60, 56, 38, '#ffe46b', 'left', 9);
  const done = ACH.filter(achDone).length, got = save.ach.claimed.length, claim = achClaimable();
  txt('達成 ' + done + ' / ' + ACH.length, 270, 58, 18, '#ffffff', 'left', 4);
  rrect(400, 50, 240, 16, 8); ctx.fillStyle = '#1a1030'; ctx.fill();
  if (done) { rrect(400, 50, Math.max(16, 240 * done / ACH.length), 16, 8); ctx.fillStyle = '#ffd84d'; ctx.fill(); }
  coinPill(1060, 26);
  // 分類
  [['all', '全部', '#ffe46b'], ...Object.entries(ACH_CATS).map(([k, [n, c]]) => [k, n, c])].forEach(([k, n, c], i) => {
    const x = 664 + i * 74, y = 38, on = achUI.cat === k, hv = hovered(x, y, 68, 34);
    rrect(x, y, 68, 34, 17); fillStroke(on ? c : hv ? '#ffffff' : '#d9cfe8', on ? 3 : 2);
    txt(n, x + 34, y + 18, 15, OUT);
    hit(x, y, 68, 34, () => { achUI.cat = k; SFX.click(); }); buttons[buttons.length - 1].label = '成就分類:' + n;
  });
  const list = ACH.filter(a => achUI.cat === 'all' || a.cat === achUI.cat);
  const cols = 6, cw = 192, ch = 118, gx = 40, gy = 96;
  list.forEach((a, i) => {
    const x = gx + (i % cols) * (cw + 8), y = gy + Math.floor(i / cols) * (ch + 8), [n, m] = achProg(a);
    const st = save.ach.claimed.includes(a.id) ? 2 : n >= m ? 1 : 0, hv = hovered(x, y, cw, ch);
    rrect(x, y, cw, ch, 16); fillStroke(st === 1 ? '#fff2b0' : st === 2 ? '#fff6e8' : hv ? '#f2ecfa' : '#ddd4ea', st === 1 ? 4 : 2.5, st === 1 ? '#d0508a' : OUT);
    rrect(x + 10, y + 8, 36, 16, 8); ctx.fillStyle = ACH_CATS[a.cat][1]; ctx.fill(); txt(ACH_CATS[a.cat][0], x + 28, y + 16.5, 10.5, '#ffffff', 'center', 2.5);
    drawMedal(a, x + 38, y + 64, 25, st);
    txt(a.name, x + 74, y + 22, 15.5, OUT, 'left');
    wrapText(a.desc, x + 74, y + 44, cw - 82, 15, 11.5, '#6a5a7a');
    if (st === 1) {
      const bx = x + 80, by = y + 82, bh = hovered(bx, by, 98, 28);
      rrect(bx, by + 3, 98, 28, 14); ctx.fillStyle = OUT; ctx.fill();
      rrect(bx, by + (bh ? 1 : 0), 98, 28, 14); fillStroke('#ffe46b', 2.5);
      drawCoin(bx + 18, by + 14, 8); txt('領 +' + a.coins, bx + 58, by + 15, 14, OUT);
      hit(bx, by, 98, 28, () => { if (achClaim(a.id)) { SFX.coin(); achUI.toast = { a, t: 0 }; } }); buttons[buttons.length - 1].label = '領成就:' + a.id;
    } else if (st === 2) { drawCoin(x + 84, y + 96, 7); txt('+' + a.coins + ' 領過了', x + 96, y + 97, 12, '#8a6a9a', 'left'); }
    else {
      rrect(x + 74, y + 90, cw - 86, 10, 5); ctx.fillStyle = '#cfc4e0'; ctx.fill();
      if (n > 0) { rrect(x + 74, y + 90, Math.max(10, (cw - 86) * n / m), 10, 5); ctx.fillStyle = ACH_CATS[a.cat][1]; ctx.fill(); }
      txt(n + ' / ' + m, x + cw - 12, y + 80, 11, '#8a6a9a', 'right');
      drawCoin(x + 80, y + 79, 6); txt(String(a.coins), x + 90, y + 80, 11, '#8a6a9a', 'left');
    }
  });
  bigButton(40, 634, 150, 54, achUI.from === 'shop' ? '回商店' : '回選關', () => { SFX.click(); if (achUI.from === 'shop') goShop(); else goLevels(); }, '#fff6e8', 18);
  if (claim.length > 1) {
    bigButton(210, 634, 250, 54, '全部領取（' + claim.length + '）', () => { let c = 0, last = null; for (const a of achClaimable()) if (achClaim(a.id)) { c += a.coins; last = a; } if (last) { SFX.coin(); achUI.toast = { a: last, t: 0, sum: c }; } }, '#ffe46b', 18);
    buttons[buttons.length - 1].label = '全部領取';
  }
  txt('打仗、收集、挑戰都會讓獎章慢慢亮起來。亮起來的獎章點「領」就能拿到星幣！', 820, 662, 13.5, '#c9b8e8');
  if (achUI.toast) {
    const t = achUI.toast; t.t += 1 / 60;
    if (t.t > 2.2) achUI.toast = null;
    else {
      const a2 = Math.min(1, (2.2 - t.t) * 3), s = Math.min(1, t.t * 5);
      ctx.save(); ctx.globalAlpha = a2; ctx.translate(W / 2, 360); ctx.scale(s, s);
      rrect(-220, -70, 440, 140, 30); fillStroke('#fff6e8', 5);
      drawMedal(t.a, -140, -6, 40, 2);
      txt(t.sum ? '一次領了好多獎章！' : '「' + t.a.name + '」', 60, -26, 22, '#d0508a');
      drawCoin(10, 20, 14); txt('+' + (t.sum || t.a.coins) + ' 星幣', 80, 21, 24, OUT);
      ctx.restore();
    }
  }
  roundBtn(1236, 690, 20, 'sound', toggleSound);
}
// 結算畫面上方：這場新達成的成就
function drawAchToastResult() {
  const L = G.achNew;
  if (!L || !L.length || G.endT < 3) return;
  const a = ACH.find(a => a.id === L[0]), pop = Math.min(1, (G.endT - 3) * 4);
  ctx.save(); ctx.translate(W / 2, 62); ctx.scale(pop, pop);
  rrect(-230, -26, 460, 52, 26); fillStroke('#fff2b0', 3.5, '#d0508a');
  drawMedal(a, -196, -2, 18, 1);
  txt('達成成就「' + a.name + '」' + (L.length > 1 ? '等 ' + L.length + ' 個' : '') + '！到成就獎章領星幣', 18, 1, 16, OUT);
  ctx.restore();
}
// ============================================================
//  魔法寵物小屋：看寵物、帶牠出門、餵點心升級
// ============================================================
const petUI = { sel: 'bunny', from: 'levels', parts: [], act: 0, flash: 0, msg: '' };
function goPets(from) { petUI.from = from; petUI.sel = save.pet || 'bunny'; petUI.parts = []; petUI.flash = 0; petUI.msg = ''; state = 'pets'; aim = null; info = null; showHelp = false; savePanel = null; staffPanel = false; G = null; setMusic('title'); }
function petUnlockText(P) { const i = LEVELS.findIndex(l => l.id === P.unlock); return i < 0 ? '' : '打贏「' + lvTitle(i) + '」就會來找你'; }
function petCheer(id, big) {
  const P = petDef(id), fx = { shape: 'star', colors: [P.color, '#ffffff', '#ffe46b'], g: 0.4 };
  suitBurst(fx, 230, 360, big ? 40 : 14, big ? 260 : 150, petUI.parts); petUI.act = 0.5;
}
function drawPetCardInfo(P, x, y, own) {
  const L = petLv(P.id), e = petExp(P.id);
  txt(P.name, x, y, 26, '#ffe46b', 'left', 6);
  txt(P.kind, x + 4 + P.name.length * 27, y + 4, 15, '#c9b8e8', 'left');
  if (!own) { txt('還沒遇到牠', x, y + 40, 16, '#ffb0d0', 'left'); wrapText(petUnlockText(P), x, y + 66, 270, 20, 14, '#ffffff'); return; }
  rrect(x, y + 26, 62, 26, 13); fillStroke('#ffe46b', 2.5); txt('Lv ' + L, x + 31, y + 40, 15, OUT);
  const lo = PET_EXP[L - 1], hi = PET_EXP[L] || lo, k = L >= PET_MAX ? 1 : (e - lo) / (hi - lo);
  rrect(x + 72, y + 32, 196, 14, 7); ctx.fillStyle = '#2a1a44'; ctx.fill();
  rrect(x + 72, y + 32, Math.max(14, 196 * k), 14, 7); ctx.fillStyle = P.color; ctx.fill();
  txt(L >= PET_MAX ? '滿級了！' : (e - lo) + ' / ' + (hi - lo) + ' 經驗', x + 170, y + 62, 12, '#c9b8e8');
  txt('技能「' + P.skill + '」', x, y + 92, 17, '#ffffff', 'left', 4);
  const lines = wrapText(P.text(L, P), x, y + 116, 280, 19, 14, '#fff6e8');
  const l2 = L < PET_MAX ? wrapText('下一級：' + P.text(L + 1, P), x, y + 124 + lines * 19, 280, 18, 12.5, '#a8f0c8') : 0;
  const U = PET_ULT[P.id], uy = y + 138 + lines * 19 + l2 * 18;
  rrect(x - 8, uy, 288, 96, 14); ctx.fillStyle = L >= PET_MAX ? 'rgba(255,228,107,.16)' : 'rgba(0,0,0,.25)'; ctx.fill();
  if (L >= PET_MAX) { ctx.strokeStyle = '#ffe46b'; ctx.lineWidth = 2; ctx.stroke(); }
  txt('合體技「' + U.name + '」', x + 4, uy + 18, 16, L >= PET_MAX ? '#ffe46b' : '#8a7aa8', 'left', 4);
  txt(L >= PET_MAX ? '已解鎖' : 'Lv5 解鎖', x + 272, uy + 18, 12, L >= PET_MAX ? '#a8f0c8' : '#ffb0d0', 'right');
  wrapText(U.desc + '。', x + 4, uy + 42, 270, 17, 13, L >= PET_MAX ? '#ffffff' : '#a89ac0');
  txt('每場一次：點戰場上的寵物或按 P', x + 4, uy + 80, 11.5, L >= PET_MAX ? '#c9b8e8' : '#8a7aa8', 'left');
}
function drawPets() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#1f2a50'); sky.addColorStop(1, '#3e2a5e');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.5})`; circ(rnd(i + 3) * W, rnd(i + 40) * H, 1 + rnd(i) * 1.2); ctx.fill(); }
  txt('魔法寵物小屋', 60, 60, 38, '#ffe46b', 'left', 9);
  coinPill(1060, 26);
  const P = petDef(petUI.sel), own = petUnlocked(P.id), L = petLv(P.id), st = petStage(L);
  petUI.act = Math.max(0, petUI.act - 1 / 60); petUI.flash = Math.max(0, petUI.flash - 1 / 60);
  for (const p of petUI.parts) { p.x += p.vx / 60; p.y += p.vy / 60; p.vy += 260 * p.g / 60; p.life -= 1 / 60; p.rot += p.spin / 60; }
  petUI.parts = petUI.parts.filter(p => p.life > 0);
  // ---- 左邊：大大的寵物 ----
  rrect(40, 96, 600, 524, 26); ctx.fillStyle = 'rgba(20,12,40,.55)'; ctx.fill(); ctx.strokeStyle = P.color; ctx.lineWidth = 3; ctx.stroke();
  drawGlow(230, 340, 150, P.color, own ? 0.35 : 0.12);
  ell(230, 452, 110, 22); fillStroke('#5a8a5a', 3); ell(230, 448, 104, 18); ctx.fillStyle = '#7ec07e'; ctx.fill();
  for (let i = 0; i < 7; i++) { const gx = 140 + i * 30, gy = 446 + Math.sin(i * 2) * 4; ctx.strokeStyle = '#5aa05a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 3, gy - 8); ctx.moveTo(gx, gy); ctx.lineTo(gx + 3, gy - 7); ctx.stroke(); }
  drawPet(P.id, own ? st : 0, 230, 448, 3.6, T, petUI.act, !own);
  if (!own) txt('？', 230, 340, 60, '#ffffff', 'center', 8);
  if (petUI.flash > 0) { ctx.globalAlpha = Math.min(1, petUI.flash * 2); txt(petUI.msg, 230, 150, 30, '#ffe46b', 'center', 7); ctx.globalAlpha = 1; }
  for (const p of petUI.parts) { ctx.globalAlpha = Math.min(1, p.life / p.max * 1.6); drawSuitPart(p); }
  ctx.globalAlpha = 1;
  if (own) { hit(80, 150, 300, 310, () => { petCheer(P.id); SFX.pop(); }); buttons[buttons.length - 1].label = '摸摸寵物'; }
  drawPetCardInfo(P, 350, 130, own);
  // 進化路線
  txt('進化', 66, 500, 15, '#c9b8e8', 'left');
  [[0, 'Lv1', '小時候'], [1, 'Lv3', '進化'], [2, 'Lv5', '最終進化']].forEach(([k, lab, lab2], i) => {
    const cx = 170 + i * 170, cy = 556, got = own && st >= k;
    rrect(cx - 70, cy - 46, 140, 92, 16); ctx.fillStyle = got ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.25)'; ctx.fill();
    if (st === k && own) { ctx.strokeStyle = '#ffe46b'; ctx.lineWidth = 2.5; ctx.stroke(); }
    ctx.save(); rrect(cx - 70, cy - 46, 140, 92, 16); ctx.clip();
    drawPet(P.id, k, cx - 26, cy + 32, 1.1, T + i, 0, !got);
    ctx.restore();
    txt(lab, cx + 34, cy - 20, 15, got ? '#ffe46b' : '#8a7aa8');
    txt(lab2, cx + 34, cy + 2, 12.5, got ? '#ffffff' : '#8a7aa8');
    txt(got ? '✓' : '？', cx + 34, cy + 26, 16, got ? '#a8f0c8' : '#8a7aa8');
    if (i < 2) txt('▶', cx + 85, cy, 14, '#c9b8e8');
  });
  // 按鈕
  const out = save.pet === P.id;
  bigButton(40, 636, 116, 54, petUI.from === 'shop' ? '回商店' : '回選關', () => { SFX.click(); if (petUI.from === 'shop') goShop(); else goLevels(); }, '#fff6e8', 17);
  bigButton(170, 636, 220, 54, out ? '出門中 ✓' : '帶牠出門', () => {
    if (!own) { SFX.fizzle(); return; }
    save.pet = out ? null : P.id; writeSave(); SFX.click(); if (!out) petCheer(P.id);
  }, out ? '#a8f0c8' : own ? '#ffe46b' : '#d9cfe8', 20);
  buttons[buttons.length - 1].label = '帶寵物出門';
  const canFeed = own && L < PET_MAX && save.coins >= PET_SNACK.cost;
  bigButton(404, 636, 236, 54, '', () => {
    if (!canFeed) { SFX.fizzle(); return; }
    const st0 = petStage(petLv(P.id)), lv0 = petLv(P.id);
    feedPet(P.id); SFX.coin();
    const lv = petLv(P.id);
    if (petStage(lv) > st0) { petUI.msg = P.name + '進化了！'; petUI.flash = 2.2; petCheer(P.id, true); SFX.win(); }
    else if (lv > lv0) { petUI.msg = '升到 Lv ' + lv + '！'; petUI.flash = 1.6; petCheer(P.id, true); SFX.star(); }
    else petCheer(P.id);
  }, canFeed ? '#ffd0e2' : '#d9cfe8', 18);
  buttons[buttons.length - 1].label = '餵點心';
  drawCoin(446, 658, 10); txt('餵點心 ' + PET_SNACK.cost, 516, 659, 18, canFeed ? OUT : '#8a7aa8');
  txt(own && L >= PET_MAX ? '已經滿級了' : '+' + PET_SNACK.exp + ' 經驗', 516, 679, 11, canFeed ? '#8a4a6a' : '#8a7aa8');
  // ---- 右邊：四隻寵物 ----
  PETS.forEach((Q, i) => {
    const cw = 290, ch = 250, x = 660 + (i % 2) * (cw + 12), y = 96 + Math.floor(i / 2) * (ch + 12), ok = petUnlocked(Q.id), on = petUI.sel === Q.id, hv = hovered(x, y, cw, ch), ql = petLv(Q.id);
    rrect(x, y, cw, ch, 20); fillStroke(on ? '#fff2b0' : hv ? '#ffffff' : ok ? '#fff6e8' : '#d9cfe8', on ? 4 : 2.5);
    ctx.save(); rrect(x + 4, y + 4, cw - 8, ch - 70, 16); ctx.clip();
    ctx.fillStyle = ok ? '#eef8f0' : '#cfc4e0'; ctx.fillRect(x, y, cw, ch);
    drawGlow(x + cw / 2, y + 110, 70, Q.color, ok ? 0.5 : 0);
    drawPet(Q.id, ok ? petStage(ql) : 0, x + cw / 2, y + 160, 2, T + i * 1.3, 0, !ok);
    ctx.restore();
    if (!ok) drawLock(x + cw - 24, y + 24, 0.7);
    if (save.pet === Q.id) { rrect(x + 12, y + 12, 70, 26, 13); fillStroke('#a8f0c8', 2); txt('出門中', x + 47, y + 26, 13, OUT); }
    txt(ok ? Q.name + '・' + Q.kind : '？？？', x + cw / 2, y + ch - 46, 19, OUT);
    txt(ok ? 'Lv ' + ql + '・' + Q.skill : petUnlockText(Q).replace('就會來找你', ''), x + cw / 2, y + ch - 20, ok ? 14 : 11.5, ok ? '#8a6a9a' : '#a0306a');
    hit(x, y, cw, ch, () => { if (petUI.sel !== Q.id) { petUI.flash = 0; petUI.parts = []; } petUI.sel = Q.id; SFX.click(); if (ok) petUI.act = 0.5; });
    buttons[buttons.length - 1].label = '選寵物:' + Q.id;
  });
  txt('打仗就會得到經驗：過關 30＋每顆星 10，沒過也有 10；無盡挑戰每打壞一座再多 5。', 950, 640, 12.5, '#c9b8e8');
  txt('寵物不用花糖晶，會自己找時機幫忙。家長模式關掉商店時，寵物也會一起休息。', 950, 662, 12.5, '#c9b8e8');
  roundBtn(1236, 690, 20, 'sound', toggleSound);
}
// 結算畫面左上角：寵物得到的經驗
function drawPetGainBadge(x, y) {
  const g = G.petGain, nw = G.petNew && petDef(G.petNew);
  if (!g && !nw) return;
  const pop = Math.min(1, Math.max(0, (G.endT - 2.6) * 3));
  ctx.save(); ctx.globalAlpha *= pop;
  if (nw) {
    rrect(x - 74, y - 30, 148, 60, 22); fillStroke('#e6fff0', 3);
    drawPet(nw.id, 0, x - 46, y + 20, 0.8, T, 0);
    txt('新寵物！', x + 18, y - 9, 13, '#2f8a5a'); txt(nw.name, x + 18, y + 12, 17, OUT);
  } else {
    const P = petDef(g.id), up = g.lv > g.lv0, evo = petStage(g.lv) > petStage(g.lv0);
    rrect(x - 74, y - 30, 148, 60, 22); fillStroke(up ? '#fff2b0' : '#e6fff0', 3);
    drawPet(g.id, petStage(g.lv), x - 46, y + 22, 0.8, T, up ? (T % 1) * 0.5 : 0);
    txt(P.name + (up ? ' Lv' + g.lv : ''), x + 18, y - 9, 13, '#2f8a5a');
    txt(evo ? '進化了！' : up ? '升級了！' : g.gain ? '+' + g.gain + ' 經驗' : '滿級', x + 18, y + 12, evo || up ? 16 : 15, evo || up ? '#d0508a' : OUT);
  }
  ctx.restore();
}
// ============================================================
//  換裝室：大大的維維預覽＋試施法，服裝和法杖一起搭
// ============================================================
const ward = { tab: 'suit', from: 'shop', parts: [], stamps: [], cast: 0, beam: 0, sel: null };
const WARD = { x: 196, y: 548, s: 2, tx: 466, ty: 250 };
function goWardrobe(from) { ward.from = from; ward.parts = []; ward.stamps = []; ward.cast = 0; state = 'wardrobe'; aim = null; info = null; showHelp = false; savePanel = null; staffPanel = false; G = null; setMusic('title'); }
function wardBack() { SFX.click(); if (ward.from === 'levels') goLevels(); else goShop(); }
function wardCast() {
  const s = WARD.s, tip = { x: WARD.x + (16 + Math.sin(STAFF_CAST) * 72) * s, y: WARD.y + (-34 - Math.cos(STAFF_CAST) * 72) * s };
  const fx = SUIT_FX[save.outfit], sf = STAFF_FX[save.staff];
  ward.cast = 0.6; ward.beam = 0.35;
  if (fx) { suitBurst(fx, tip.x, tip.y, 14, 150, ward.parts); suitBurst(fx, WARD.tx, WARD.ty, 12, 120, ward.parts); }
  if (sf) { suitBurst(sf, tip.x, tip.y, 10, 130, ward.parts); ward.stamps.push({ x: WARD.tx, y: WARD.ty, kind: sf.stamp, t: 0, dur: 1.1, rot: (Math.random() - 0.5) * 0.5 }); }
  if (!fx && !sf) suitBurst({ shape: 'star', colors: ['#ffe46b', '#fff6c0'], g: 0.5 }, WARD.tx, WARD.ty, 12, 120, ward.parts);
  SFX.star();
}
function wardUpdate(dt) {
  for (const p of ward.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * (p.g == null ? 1 : p.g) * dt; p.vx *= 0.97; p.life -= dt; if (p.spin) p.rot += p.spin * dt; }
  ward.parts = ward.parts.filter(p => p.life > 0);
  for (const s of ward.stamps) s.t += dt;
  ward.stamps = ward.stamps.filter(s => s.t < s.dur);
  ward.cast = Math.max(0, ward.cast - dt); ward.beam = Math.max(0, ward.beam - dt);
}
function wardPick(fn) { fn(); applyOutfit(); writeSave(); wardCast(); }
function drawWardrobe() {
  wardUpdate(1 / 60);
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#2a1650'); sky.addColorStop(1, '#4a2a62');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) { const a = 0.3 + 0.5 * Math.abs(Math.sin(T + i)); ctx.fillStyle = `rgba(255,255,255,${a * 0.5})`; circ(rnd(i + 7) * W, rnd(i + 70) * H, 1 + rnd(i) * 1.2); ctx.fill(); }
  txt('維維的換裝室', 60, 60, 38, '#ffe46b', 'left', 9);
  coinPill(1060, 26);
  // ---- 左邊：舞台 ----
  rrect(40, 96, 500, 524, 26); ctx.fillStyle = 'rgba(20,12,40,.55)'; ctx.fill(); ctx.strokeStyle = '#ffe46b'; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); rrect(40, 96, 500, 524, 26); ctx.clip();
  const spot = ctx.createRadialGradient(WARD.x, 160, 10, WARD.x, 420, 300);
  spot.addColorStop(0, 'rgba(255,240,190,.35)'); spot.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = spot; ctx.beginPath(); ctx.moveTo(WARD.x - 40, 96); ctx.lineTo(WARD.x + 40, 96); ctx.lineTo(WARD.x + 190, 600); ctx.lineTo(WARD.x - 190, 600); ctx.closePath(); ctx.fill();
  ctx.restore();
  ell(WARD.x, WARD.y + 6, 150, 26); fillStroke('#6a4a8a', 4); ell(WARD.x, WARD.y, 150, 26); fillStroke('#8a6ab0', 4);
  ell(WARD.x, WARD.y, 112, 18); ctx.strokeStyle = 'rgba(255,228,107,.6)'; ctx.lineWidth = 2.5; ctx.stroke();
  // 練習用的靶
  ctx.save(); ctx.translate(WARD.tx, WARD.ty);
  rrect(-5, 20, 10, 150, 4); fillStroke('#b8865a', 3);
  for (const [r, c] of [[34, '#ff6a8a'], [25, '#fff6e8'], [16, '#ff6a8a'], [7, '#ffe46b']]) { circ(0, 0, r); fillStroke(c, 3); }
  ctx.restore();
  if (ward.beam > 0) {
    const s = WARD.s, tx0 = WARD.x + (16 + Math.sin(STAFF_CAST) * 72) * s, ty0 = WARD.y + (-34 - Math.cos(STAFF_CAST) * 72) * s;
    ctx.globalAlpha = ward.beam / 0.35; ctx.strokeStyle = '#ffe46b'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(tx0, ty0); ctx.lineTo(WARD.tx, WARD.ty); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
  }
  for (const s of ward.stamps) drawStamp(s);
  drawWizard(WARD.x, WARD.y, WARD.s, T, ward.cast > 0 ? 1 : 0, ward.cast > 0 ? '#ffe46b' : '#ffd84d');
  for (const p of ward.parts) { ctx.globalAlpha = Math.min(1, p.life / p.max * 1.6); drawSuitPart(p); }
  ctx.globalAlpha = 1;
  hit(60, 110, 460, 470, wardCast); buttons[buttons.length - 1].label = '舞台';
  const o = OUTFITS.find(o => o.id === save.outfit) || OUTFITS[0], st = STAVES.find(s => s.id === save.staff) || STAVES[0];
  txt(o.name + '＋' + st.name, 290, 124, 17, '#ffffff', 'center', 4);
  const fxs = [SUIT_FX[o.id] && SUIT_FX[o.id].name, STAFF_FX[st.id] && STAFF_STAMP[st.id]].filter(Boolean);
  txt(fxs.length ? '施法特效：' + fxs.join('＋') : '這一套沒有特別的施法特效', 290, 148, 13, '#c9b8e8', 'center', 3);
  bigButton(170, 636, 240, 54, '✨ 試施法', wardCast, '#ffe46b', 22);
  bigButton(40, 636, 116, 54, ward.from === 'levels' ? '回選關' : '回商店', wardBack, '#fff6e8', 17);
  // ---- 右邊：服裝／法杖 ----
  [['suit', '服裝'], ['staff', '法杖']].forEach(([id, label], i) => {
    const x = 570 + i * 160, y = 100, on = ward.tab === id, hv = hovered(x, y, 148, 46);
    rrect(x, y + 4, 148, 46, 20); ctx.fillStyle = OUT; ctx.fill();
    rrect(x, y + (hv && !on ? 2 : 0), 148, 46, 20); fillStroke(on ? '#ffe46b' : '#e4dcef', 3);
    const n = id === 'suit' ? OUTFITS.filter(outfitOwned).length + '/' + OUTFITS.length : STAVES.filter(s => staffOwned(s.id)).length + '/' + STAVES.length;
    txt(label + ' ' + n, x + 74, y + 24, 18, OUT);
    hit(x, y, 148, 46, () => { ward.tab = id; SFX.click(); });
    buttons[buttons.length - 1].label = '換裝' + label;
  });
  let tip = null;
  if (ward.tab === 'suit') {
    OUTFITS.forEach((o, i) => {
      const cw = 160, ch = 148, x = 570 + (i % 4) * (cw + 8), y = 160 + Math.floor(i / 4) * (ch + 8), own = outfitOwned(o), on = save.outfit === o.id, hv = hovered(x, y, cw, ch);
      const can = own || (!o.ch && !o.codex && save.coins >= o.cost);
      if (hv) tip = { name: o.name, desc: o.desc, lock: own ? '' : o.ch ? '第' + CN_NUM[o.ch] + '章的每一關都用「困難」拿到三星' : o.codex ? '冒險圖鑑全部收集完' : '用 ' + o.cost + ' 星幣買' };
      rrect(x, y, cw, ch, 16); fillStroke(on ? '#fff2b0' : hv ? '#ffffff' : own ? '#fff6e8' : '#d9cfe8', on ? 4 : 2.5);
      ctx.save(); rrect(x + 3, y + 3, cw - 6, ch - 40, 13); ctx.clip();
      ctx.fillStyle = o.codex ? '#e2f0ff' : o.ch ? '#ffe6f2' : '#efe6ff'; ctx.fillRect(x, y, cw, ch);
      if (!own && (o.ch || o.codex)) ctx.globalAlpha = 0.35;
      drawWizard(x + cw / 2 - 6, y + ch - 30, 0.56, T + i, 0, null, Object.assign({}, WIZ_BASE, o.pal, { top: '' }));
      ctx.restore();
      if (!own && (o.ch || o.codex)) drawLock(x + cw - 18, y + 18, 0.55);
      txt(o.name, x + cw / 2, y + ch - 24, 15, OUT);
      if (on) txt('穿著中', x + cw / 2, y + ch - 8, 11, '#d0508a');
      else if (own) txt('點一下換上', x + cw / 2, y + ch - 8, 11, '#8a6a9a');
      else if (o.ch) { const [n, m] = chHardCount(o.ch); txt('困難三星 ' + n + '/' + m, x + cw / 2, y + ch - 8, 11, '#a0306a'); }
      else if (o.codex) { const [n, m] = codexCount(); txt('圖鑑 ' + n + '/' + m, x + cw / 2, y + ch - 8, 11, '#2f5a9a'); }
      else { drawCoin(x + cw / 2 - 18, y + ch - 9, 7); txt(String(o.cost), x + cw / 2 + 6, y + ch - 8, 12, can ? OUT : '#a89ab8'); }
      hit(x, y, cw, ch, () => {
        if (on) { wardCast(); return; }
        if (!own && !can) { SFX.fizzle(); return; }
        wardPick(() => buyOutfit(o.id));
      });
      buttons[buttons.length - 1].label = '換裝:' + o.name;
    });
  } else {
    STAVES.forEach((st, i) => {
      const cw = 160, ch = 226, x = 570 + (i % 4) * (cw + 8), y = 160 + Math.floor(i / 4) * (ch + 8), own = staffOwned(st.id), on = save.staff === st.id, hv = hovered(x, y, cw, ch), [n, m] = staffProg(st);
      if (hv) tip = { name: st.name, desc: st.desc + (STAFF_FX[st.id] ? '施法會在落點蓋' + STAFF_STAMP[st.id] + '。' : ''), lock: own ? '' : st.cond };
      rrect(x, y, cw, ch, 16); fillStroke(on ? '#fff2b0' : hv ? '#ffffff' : own ? '#fff6e8' : '#d9cfe8', on ? 4 : 2.5);
      ctx.save(); rrect(x + 3, y + 3, cw - 6, 132, 13); ctx.clip();
      ctx.fillStyle = own ? '#efe6ff' : '#cfc4e0'; ctx.fillRect(x, y, cw, 140);
      if (!own) { ctx.filter = 'brightness(0)'; ctx.globalAlpha = 0.6; }
      drawStaffIcon(st, x + cw / 2 - 4, y + 126, 0.95, on);
      ctx.restore();
      if (!own) drawLock(x + cw - 18, y + 18, 0.55);
      txt(st.name, x + cw / 2, y + 156, 15, OUT);
      if (on) txt('使用中', x + cw / 2, y + 180, 12, '#d0508a');
      else if (own) txt('點一下換上', x + cw / 2, y + 180, 12, '#8a6a9a');
      else {
        rrect(x + 14, y + 176, cw - 28, 10, 5); ctx.fillStyle = '#d8cce8'; ctx.fill();
        if (n > 0) { rrect(x + 14, y + 176, Math.max(10, (cw - 28) * n / m), 10, 5); ctx.fillStyle = '#ff8fb8'; ctx.fill(); }
        txt(n + ' / ' + m, x + cw / 2, y + 200, 11, '#8a6a9a');
      }
      hit(x, y, cw, ch, () => {
        if (on) { wardCast(); return; }
        if (!own) { SFX.fizzle(); return; }
        wardPick(() => { save.staff = st.id; });
      });
      buttons[buttons.length - 1].label = '換杖:' + st.name;
    });
    markSeen(STAVES.filter(s => s.id !== 'base' && staffOwned(s.id)).map(s => 'staff_' + s.id));
  }
  // 下方：滑鼠移到的那一個的介紹
  rrect(570, 636, 660, 60, 18); ctx.fillStyle = 'rgba(20,12,40,.55)'; ctx.fill();
  if (tip) {
    txt(tip.name, 590, 656, 16, '#ffe46b', 'left');
    if (tip.lock) txt('取得方法：' + tip.lock, 590, 680, 13, '#ffb0d0', 'left');
    else wrapText(tip.desc, 590 + 0, 678, 620, 16, 12, '#ffffff');
  } else txt('點服裝或法杖就會換上並試施法一次；點舞台也可以施法。', 900, 666, 14, '#c9b8e8');
  roundBtn(1236, 680, 22, 'sound', toggleSound);
}
// 夥伴分頁：買新夥伴、決定出戰隊伍
function drawShopUnits(list) {
  const adv = list === REWARD_UNITS, pg = adv ? curPage('adv') : 0;
  if (adv) list = list.slice(pg * ADV_PER, pg * ADV_PER + ADV_PER);
  const cmp = adv && list.length > 6;                        // 冒險夥伴：一排 7 張卡
  const tiny = false, step = cmp ? Math.floor(1160 / list.length) : 145;
  if (adv) drawRoadmap(60, cmp ? 384 : 366, pg);
  list.forEach((type, i) => {
    const D = UNIT[type], col = cmp ? i : i % 6, row = cmp ? 0 : Math.floor(i / 6);
    const x = 60 + col * (cmp ? step : 196) + (row ? 98 : 0), y = 136 + row * 228, w = cmp ? step - 7 : 184, h = cmp ? 236 : 216;
    const owned = save.units.includes(type), inTeam = save.team.includes(type), slot = save.team.indexOf(type), rw = rewardOf('unit', type);
    const fl = shopFlash[type] > 0, hv = hovered(x, y, w, h);
    rrect(x, y, w, h, 18); fillStroke(fl ? '#fffbe0' : inTeam ? '#fff2b0' : owned ? '#fff6e8' : '#e4dcef', inTeam ? 4.5 : 3);
    if (hv) { rrect(x, y, w, h, 18); ctx.lineWidth = 4; ctx.strokeStyle = '#ffe46b'; ctx.stroke(); }
    ctx.save(); rrect(x + 8, y + 8, w - 16, 72, 12); ctx.clip();
    ctx.fillStyle = owned ? '#ffe6f2' : '#cfc6de'; ctx.fillRect(x, y, w, 100);
    drawGlow(x + w / 2, y + 48, 46, '#ffffff', 0.6);
    ctx.save(); ctx.translate(x + w / 2, y + 76); ctx.scale(1.0, 1.0); drawUnitIcon(type, 0, 0, 1); ctx.restore();
    ctx.restore();
    if (inTeam) { circ(x + 22, y + 22, 13); fillStroke(OUT, 0); txt(String(slot + 1), x + 22, y + 22.5, 15, '#ffe46b'); }
    if (owned) { const lv = Math.max(1, save.ulv[type] | 0); for (let k = 0; k < 3; k++) drawStar(x + w - 58 + k * 18, y + 22, 7.5, k < lv ? '#ffe46b' : '#ddd4e6', OUT, 1.8); }
    txt(D.name, x + w / 2, y + 96, tiny ? 16 : cmp ? 17 : 18, OUT);
    txt(`${D.cost} 糖晶・+${D.eco}` + (D.unlock ? `・${fmtClock(D.unlock)}` : ''), x + w / 2, y + 117, tiny ? 10 : cmp ? 11 : 12, '#3f9a45');
    if (tiny) wrapText(udesc(type), x + 6, y + 132, w - 12, 12.5, 10.5, '#5a4a6a');
    else if (cmp) wrapText(udesc(type), x + 8, y + 134, w - 16, 13, 11, '#5a4a6a');
    else wrapText(udesc(type), x + 12, y + 136, w - 24, 15, 12, '#5a4a6a');
    // 底部按鈕
    const bx = x + (cmp ? 8 : 12), by = y + h - 2, bw = w - (cmp ? 16 : 24);
    let label, color, act;
    if (!owned && rw) { label = '過 ' + rw.at + ' 就會加入'; color = '#ddd4e6'; act = () => SFX.fizzle(); }
    else if (!owned) {
      const can = save.coins >= D.shop;
      label = '買 ' + D.shop; color = can ? '#ffe46b' : '#ddd4e6';
      act = () => { if (buyUnit(type)) { SFX.star(); shopFlash[type] = 0.4; } else SFX.fizzle(); };
    } else if (inTeam) { label = '上場中'; color = '#7be38a'; act = () => { if (toggleTeam(type)) SFX.click(); else SFX.fizzle(); }; }
    else { label = '休息中'; color = '#fff6e8'; act = () => { if (toggleTeam(type)) SFX.click(); else SFX.fizzle(); }; }
    const tw = owned ? (tiny ? 52 : cmp ? 62 : 78) : bw;                            // 有了以後：左邊上場／休息，右邊升級
    rrect(bx, by - 30 + 4, tw, 34, 14); ctx.fillStyle = OUT; ctx.fill();
    rrect(bx, by - 30, tw, 34, 14); fillStroke(color, 3);
    if (!owned && rw) txt(label, bx + tw / 2, by - 12, tiny ? 11 : cmp ? 12 : 14, '#6a5a80');
    else if (!owned) { drawCoin(bx + bw / 2 - 34, by - 13, 10); txt(String(D.shop), bx + bw / 2 + 8, by - 12, 17, OUT); }
    else txt(label, bx + tw / 2, by - 12, tiny ? 12 : cmp ? 13 : 15, OUT);
    if (!owned && rw) { drawLock(x + w - 26, y + 26, 0.8); }
    hit(x, y, w, h + 6, act);
    buttons[buttons.length - 1].label = (owned ? '隊伍' : rw ? '鎖' : '買') + D.name;
    if (owned) {
      const ux = bx + tw + 8, uw = bw - tw - 8, lv = Math.max(1, save.ulv[type] | 0), full = lv >= 3, uh = hovered(ux, by - 30, uw, 34);
      rrect(ux, by - 30 + 4, uw, 34, 14); ctx.fillStyle = OUT; ctx.fill();
      rrect(ux, by - 30 - (uh ? 2 : 0), uw, 34, 14); fillStroke(full ? '#ffd0e8' : '#bfe8ff', 3);
      txt(full ? (tiny ? '★' : cmp ? '滿級' : '★ 滿級') : (tiny ? '升' : '升級'), ux + uw / 2, by - 12 - (uh ? 2 : 0), cmp ? 13 : 15, OUT);
      hit(ux, by - 30, uw, 34, () => { upPanel = type; SFX.click(); });
      buttons[buttons.length - 1].label = '升級' + D.name;
    }
  });
  // 出戰隊伍
  txt('出戰隊伍', 236, 618, 18, '#ffe46b', 'left', 4);
  txt('最多 6 隻，順序就是鍵盤 1～6。點夥伴卡片：上場／休息', 236, 642, 13, '#c9b8e8', 'left');
  for (let i = 0; i < TEAM_MAX; i++) {
    const x = 640 + i * 98, y = 600, type = save.team[i];
    rrect(x, y, 88, 84, 14); fillStroke(type ? '#fff6e8' : 'rgba(255,255,255,.12)', 3, type ? OUT : 'rgba(255,255,255,.35)');
    circ(x + 14, y + 14, 10); ctx.fillStyle = OUT; ctx.fill(); txt(String(i + 1), x + 14, y + 14.5, 12, '#ffffff');
    if (type) {
      ctx.save(); rrect(x + 4, y + 4, 80, 76, 12); ctx.clip();
      ctx.save(); ctx.translate(x + 44, y + 64); ctx.scale(0.78, 0.78); drawUnitIcon(type, 0, 0, 1); ctx.restore();
      ctx.restore();
      txt(UNIT[type].name, x + 44, y + 76, 11, OUT);
    } else txt('空位', x + 44, y + 44, 14, 'rgba(255,255,255,.5)');
  }
}
// 冒險獎勵：每一關過了會拿到什麼
function newBadge(tab) {
  if (tab === 'adv') return REWARD_UNITS.some(u => save.units.includes(u) && !save.seenNew.includes(u));
  if (tab === 'spells') return SPELLS.some(S => !BASE_SPELLS.includes(S.id) && spellOwned(S.id) && !save.seenNew.includes(S.id));
  if (tab === 'perks') return STAVES.some(s => s.id !== 'base' && staffOwned(s.id) && !save.seenNew.includes('staff_' + s.id)) || OUTFITS.some(o => (o.ch || o.codex) && outfitOwned(o) && !save.seenNew.includes('suit_' + o.id));
  return false;
}
function markSeen(list) { let ch = false; for (const id of list) if (!save.seenNew.includes(id)) { save.seenNew.push(id); ch = true; } if (ch) writeSave(); }
function drawRoadmap(x, y, pg = 0) {
  const units = REWARD_UNITS.slice(pg * ADV_PER, pg * ADV_PER + ADV_PER);
  markSeen(units.filter(u => save.units.includes(u)));
  const w = 1160, h = 210;
  // 這一頁的夥伴是在哪幾關拿到的：只畫那一段路
  const first = pg ? REWARDS.findIndex(r => r.unit === units[0]) : 0, nextU = REWARD_UNITS[(pg + 1) * ADV_PER];
  const last = nextU ? REWARDS.findIndex(r => r.unit === nextU) : REWARDS.length, list = REWARDS.slice(first, last);
  panel(x, y, w, h, 22);
  txt('冒險獎勵：每過一關，就有新的夥伴加入，或學會新的魔法！', x + 24, y + 30, 17, '#ffe46b', 'left', 4);
  if (pageCount('adv') > 1) txt('（' + list[0].at + ' ～ ' + list[list.length - 1].at + '）', x + w - 24, y + 30, 14, '#c9b8e8', 'right');
  const step = Math.min(95, (w - 60) / list.length), cr = Math.min(34, step / 2 - 6), k = cr / 34;
  list.forEach((r, i) => {
    const cx = x + 30 + step / 2 + i * step, cy = y + 104, got = clearedLevel(r.at);
    if (i) { ctx.fillStyle = got ? '#ffe46b' : 'rgba(255,255,255,.2)'; ctx.fillRect(cx - step + cr, cy - 2, step - cr * 2, 4); }
    circ(cx, cy, cr); fillStroke(got ? '#fff6e8' : '#5a4a7a', 3, got ? '#ffe46b' : OUT);
    ctx.save(); circ(cx, cy, cr - 2); ctx.clip();
    if (!got) ctx.globalAlpha = 0.35;
    if (r.unit) { ctx.translate(cx, cy + 28 * k); ctx.scale(0.62 * k, 0.62 * k); drawUnitIcon(r.unit, 0, 0, 1); }
    else drawSpellIcon(SPELL[r.spell].icon, cx, cy, 1.15 * k);
    ctx.restore();
    if (!got) drawLock(cx + cr * 0.65, cy - cr * 0.65, 0.5);
    const lo = step < 70 && i % 2 ? 30 : 0;                       // 太擠的時候，名字上下錯開
    txt(r.at, cx, cy + cr + 16 + lo, step < 70 ? 12 : 14, got ? '#ffe46b' : '#a89ab8');
    txt(r.unit ? UNIT[r.unit].name : SPELL[r.spell].name, cx, cy + cr + 32 + lo, step < 80 ? 11 : 12, got ? '#ffffff' : '#a89ab8');
    txt(r.unit ? '夥伴' : '魔法', cx, cy - cr - 12, 11, r.unit ? '#ffb0d0' : '#9fe6ff');
  });
}
// 魔法書：選最多 4 種魔法帶上場（鍵盤 Q W E A）
function toggleSpell(id) {
  if (!spellOwned(id)) return false;
  const i = save.spells.indexOf(id);
  if (i >= 0) { if (save.spells.length <= 1) return false; save.spells.splice(i, 1); }
  else { if (save.spells.length >= SPELL_MAX) return false; save.spells.push(id); }
  writeSave();
  return true;
}
function drawSpellBook() {
  const pg = curPage('spells'), page = SPELLS.slice(pg * SPELL_PER, pg * SPELL_PER + SPELL_PER);
  markSeen(page.filter(S => spellOwned(S.id)).map(S => S.id));
  page.forEach((S, i) => {
    const per = page.length > 12 ? 7 : page.length > 10 ? 6 : 5, sw = per === 7 ? 166 : per === 6 ? 196 : 236;
    const col = i % per, row = Math.floor(i / per), x = 60 + col * sw + (row ? sw / 2 : 0), y = 128 + row * 232, w = sw - 12, h = 222, nar = per >= 6, nn = per === 7;
    const own = spellOwned(S.id), slot = save.spells.indexOf(S.id), on = slot >= 0, rw = rewardOf('spell', S.id), hv = hovered(x, y, w, h);
    rrect(x, y, w, h, 18); fillStroke(on ? '#fff2b0' : own ? '#fff6e8' : '#e4dcef', on ? 4.5 : 3);
    if (hv && own) { rrect(x, y, w, h, 18); ctx.lineWidth = 4; ctx.strokeStyle = '#ffe46b'; ctx.stroke(); }
    circ(x + w / 2, y + 42, 31); fillStroke(own ? '#efe6ff' : '#cfc6de', 3);
    ctx.save(); if (!own) ctx.globalAlpha = 0.35; drawSpellIcon(S.icon, x + w / 2, y + 42, 1.1); ctx.restore();
    if (on) { circ(x + 24, y + 24, 14); ctx.fillStyle = OUT; ctx.fill(); txt(SLOT_KEYS[slot], x + 24, y + 24.5, 15, '#ffe46b'); }
    if (!own) drawLock(x + w - 28, y + 28, 0.8);
    txt(S.name, x + w / 2, y + 89, 19, OUT);
    txt(S.cost + ' 魔力・冷卻 ' + spellCd(S.id) + ' 秒', x + w / 2, y + 109, 12, '#3f7ab0');
    if (nn) wrapText(S.desc, x + 8, y + 124, w - 16, 12.5, 10.5, '#5a4a6a');
    else if (nar) wrapText(S.desc, x + 12, y + 124, w - 24, 14, 11, '#5a4a6a');
    else wrapText(S.desc, x + 12, y + 124, w - 24, 14, 11.5, '#5a4a6a');
    if (own) { const lv = Math.max(1, save.slv[S.id] | 0); for (let k = 0; k < 3; k++) drawStar(x + w - 58 + k * 18, y + 22, 7.5, k < lv ? '#ffe46b' : '#ddd4e6', OUT, 1.8); }
    const label = !own ? '過 ' + rw.at + ' 就會學會' : on ? '帶上場' : '放在書裡', tw = own ? (nn ? 72 : nar ? 86 : 112) : w - 28;
    rrect(x + 14, y + h - 36, tw, 28, 12); fillStroke(!own ? '#ddd4e6' : on ? '#7be38a' : '#ffffff', 2.5);
    txt(label, x + 14 + tw / 2, y + h - 21, 14, own ? OUT : '#6a5a80');
    hit(x, y, w, h, () => { if (toggleSpell(S.id)) SFX.click(); else SFX.fizzle(); });
    buttons[buttons.length - 1].label = (own ? '魔法' : '鎖') + S.name;
    if (own) {
      const ux = x + 14 + tw + 8, uw = w - 28 - tw - 8, uy = y + h - 36, full = (save.slv[S.id] | 0) >= 3, uh = hovered(ux, uy, uw, 28);
      rrect(ux, uy - (uh ? 2 : 0), uw, 28, 12); fillStroke(full ? '#ffd0e8' : '#bfe8ff', 2.5);
      txt(full ? (nn ? '滿級' : '★ 滿級') : '升級', ux + uw / 2, uy + 15 - (uh ? 2 : 0), 14, OUT);
      hit(ux, uy, uw, 28, () => { spUpPanel = S.id; SFX.click(); });
      buttons[buttons.length - 1].label = '升級魔法' + S.name;
    }
  });
  txt('帶上場的魔法', 236, 618, 18, '#ffe46b', 'left', 4);
  txt('最多 4 種，順序就是鍵盤 Q W E A。點魔法卡片：帶上場／放回書裡', 236, 642, 13, '#c9b8e8', 'left');
  for (let i = 0; i < SPELL_MAX; i++) {
    const x = 836 + i * 98, y = 600, id = save.spells[i];
    rrect(x, y, 88, 84, 14); fillStroke(id ? '#fff6e8' : 'rgba(255,255,255,.12)', 3, id ? OUT : 'rgba(255,255,255,.35)');
    circ(x + 14, y + 14, 10); ctx.fillStyle = OUT; ctx.fill(); txt(SLOT_KEYS[i], x + 14, y + 14.5, 12, '#ffffff');
    if (id) { drawSpellIcon(SPELL[id].icon, x + 44, y + 38, 1); txt(SPELL[id].name, x + 44, y + 72, 11, OUT); }
    else txt('空位', x + 44, y + 44, 14, 'rgba(255,255,255,.5)');
  }
}
// 魔法升級視窗
let spUpPanel = null;
function drawSpellUpPanel() {
  const id = spUpPanel, S = SPELL[id], lv = Math.max(1, save.slv[id] | 0), cost = slvCost(id, lv), SK = SPELL_STAR[id];
  buttons = [];
  ctx.fillStyle = 'rgba(16,10,34,.7)'; ctx.fillRect(0, 0, W, H);
  hit(0, 0, W, H, () => {});
  const x = 300, y = 96, w = 680, h = 520;
  rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5);
  circ(x + 96, y + 104, 62); fillStroke('#efe6ff', 4);
  drawSpellIcon(S.icon, x + 96, y + 104, 2.2);
  txt(S.name, x + 186, y + 72, 34, OUT, 'left');
  for (let k = 0; k < 3; k++) drawStar(x + 200 + k * 34, y + 122, 13, k < lv ? '#ffe46b' : '#ddd4e6', OUT, 2.5);
  txt('Lv' + lv, x + 312, y + 123, 22, '#d0508a', 'left');
  wrapText(S.desc, x + 186, y + 160, w - 220, 20, 14, '#8a6a9a');
  const cd2 = Math.round(S.cd * 0.85 * 10) / 10, r2 = Math.round(S.r * 1.1);
  const rows = [
    ['Lv1', '冷卻 ' + S.cd + ' 秒・範圍 ' + S.r, ''],
    ['Lv2', '冷卻 ' + cd2 + ' 秒（-15%）・範圍 ' + r2 + '（+10%）', ''],
    ['Lv3', '同 Lv2', '★ 星級效果「' + SK.name + '」：' + SK.desc],
  ];
  rows.forEach(([name, a, b], i) => {
    const ry = y + 214 + i * 74, on = i + 1 === lv, done = i + 1 < lv;
    rrect(x + 40, ry, w - 80, 64, 16); fillStroke(on ? '#fff2b0' : done ? '#efe6ff' : '#ffffff', on ? 4 : 2.5);
    txt(name, x + 82, ry + 32, 22, i === 2 ? '#d0508a' : OUT);
    txt(a, x + 130, ry + (b ? 21 : 33), 17, OUT, 'left');
    if (b) wrapText(b, x + 130, ry + 44, w - 200, 18, 14, '#6a4ab0');
    if (on) txt('現在', x + w - 60, ry + 33, 15, '#d0508a', 'right');
    else if (done) txt('✓', x + w - 60, ry + 33, 20, '#3f9a45', 'right');
  });
  if (save.useShop === false) txt('（商店的強化現在是關閉的，升級在戰鬥裡暫時不會生效）', W / 2, y + 448, 13, '#d0508a');
  if (lv < 3) {
    const can = save.coins >= cost;
    bigButton(x + 60, y + h - 76, 300, 58, '升到 Lv' + (lv + 1) + '　' + cost + ' 星幣', () => {
      if (upgradeSpell(id)) SFX.star(); else SFX.fizzle();
    }, can ? '#ffe46b' : '#ddd4e6', 20);
    if (!can) txt('星幣還不夠（有 ' + save.coins + '）', x + 210, y + h - 92, 13, '#d0508a');
  } else txt('已經是最強的' + S.name + '了！', x + 210, y + h - 47, 18, '#d0508a');
  bigButton(x + w - 230, y + h - 76, 170, 58, '關閉', () => { spUpPanel = null; SFX.click(); }, '#fff6e8', 20);
}
// 升級視窗：看清楚每一級多了什麼，再決定要不要花星幣
let upPanel = null;
function drawUpPanel() {
  const type = upPanel, D = UNIT[type], lv = Math.max(1, save.ulv[type] | 0), cost = ulvCost(type, lv), SK = STAR_SKILL[type];
  buttons = [];
  ctx.fillStyle = 'rgba(16,10,34,.7)'; ctx.fillRect(0, 0, W, H);
  hit(0, 0, W, H, () => {});
  const x = 300, y = 96, w = 680, h = 520;
  rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5);
  circ(x + 96, y + 104, 62); fillStroke('#ffe6f2', 4);
  ctx.save(); circ(x + 96, y + 104, 60); ctx.clip(); ctx.translate(x + 96, y + 146); ctx.scale(1.25, 1.25); drawUnitIcon(type, 0, 0, 1); ctx.restore();
  txt(D.name, x + 186, y + 72, 34, OUT, 'left');
  for (let k = 0; k < 3; k++) drawStar(x + 200 + k * 34, y + 122, 13, k < lv ? '#ffe46b' : '#ddd4e6', OUT, 2.5);
  txt('Lv' + lv, x + 312, y + 123, 22, '#d0508a', 'left');
  wrapText(udesc(type), x + 186, y + 160, w - 220, 20, 14, '#8a6a9a');
  const rows = [
    ['Lv1', '原本的樣子', ''],
    ['Lv2', '血量 +10%', ''],
    ['Lv3', '血量 +20%', '★ 星級特技「' + SK.name + '」：' + sdesc(type)],
  ];
  rows.forEach(([name, a, b], i) => {
    const ry = y + 214 + i * 74, on = i + 1 === lv, done = i + 1 < lv;
    rrect(x + 40, ry, w - 80, 64, 16); fillStroke(on ? '#fff2b0' : done ? '#efe6ff' : '#ffffff', on ? 4 : 2.5);
    txt(name, x + 82, ry + 32, 22, i === 2 ? '#d0508a' : OUT);
    txt(a, x + 130, ry + (b ? 21 : 33), 17, OUT, 'left');
    if (b) wrapText(b, x + 130, ry + 44, w - 200, 18, 14, '#6a4ab0');
    if (on) txt('現在', x + w - 60, ry + 33, 15, '#d0508a', 'right');
    else if (done) txt('✓', x + w - 60, ry + 33, 20, '#3f9a45', 'right');
  });
  if (save.useShop === false) txt('（商店的強化現在是關閉的，升級在戰鬥裡暫時不會生效）', W / 2, y + 448, 13, '#d0508a');
  if (lv < 3) {
    const can = save.coins >= cost;
    bigButton(x + 60, y + h - 76, 300, 58, '升到 Lv' + (lv + 1) + '　' + cost + ' 星幣', () => {
      if (upgradeUnit(type)) { SFX.star(); shopFlash[type] = 0.4; } else SFX.fizzle();
    }, can ? '#ffe46b' : '#ddd4e6', 20);
    if (!can) txt('星幣還不夠（有 ' + save.coins + '）', x + 210, y + h - 92, 13, '#d0508a');
  } else txt('已經是最強的 ' + D.name + ' 了！', x + 210, y + h - 47, 18, '#d0508a');
  bigButton(x + w - 230, y + h - 76, 170, 58, '關閉', () => { upPanel = null; SFX.click(); }, '#fff6e8', 20);
}
// ---------- 存檔視窗 ----------
let saveInput = null;
function pickSaveFile() {
  if (!saveInput) {
    saveInput = document.createElement('input');
    saveInput.type = 'file'; saveInput.accept = '.json,application/json'; saveInput.style.display = 'none';
    document.body.appendChild(saveInput);
    saveInput.addEventListener('change', () => {
      const f = saveInput.files && saveInput.files[0];
      saveInput.value = '';
      if (!f || !savePanel) return;
      if (f.size > 2e6) { savePanel = { msg: '', err: '檔案太大了，這不是存檔檔案' }; SFX.fizzle(); return; }
      f.text().then(t => {
        try { savePanel = { msg: '', pending: parseSaveFile(t) }; SFX.click(); }
        catch (e) { savePanel = { msg: '', err: e.message }; SFX.fizzle(); }
      }, () => { savePanel = { msg: '', err: '讀不到這個檔案' }; });
    });
  }
  saveInput.click();
}
// 在 claude.ai 的作品頁裡，要透過平台的「下載」功能存檔；其他地方（GitHub Pages、本機）用一般的下載連結
let DL = null;
if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then(d => { DL = d; }, () => {});
function downloadSave() {
  if (DL) {
    const name = saveFileName();
    DL.save({ filename: name, data: saveFileText() }).then(
      () => { savePanel = { msg: '已經下載「' + name + '」，換裝置時用「讀取存檔檔案」打開它。' }; SFX.star(); },
      e => { savePanel = e && e.code === 'declined' ? { msg: '沒有下載。' } : { msg: '', err: '這裡不能下載檔案，請改用瀏覽器打開遊戲網址' }; });
    return;
  }
  try {
    const blob = new Blob([saveFileText()], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = saveFileName();
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    savePanel = { msg: '已經下載「' + a.download + '」，換裝置時用「讀取存檔檔案」打開它。' };
    SFX.star();
  } catch (e) { savePanel = { msg: '', err: '這個瀏覽器不能下載檔案' }; SFX.fizzle(); }
}
function saveSummary(sv) {
  let n = 0; for (const id in sv.best) for (const d in sv.best[id]) n += sv.best[id][d] | 0;
  return `星星 ${n} 顆・星幣 ${sv.coins}・開放到 ${lvTitle(sv.unlocked - 1)}`;
}
function drawSavePanel() {
  buttons = [];
  ctx.fillStyle = 'rgba(16,10,34,.7)'; ctx.fillRect(0, 0, W, H);
  const x = 340, w = 600, h = 446; let y = 127;
  rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5);
  txt('存檔', W / 2, y + 50, 36, OUT);
  txt('遊戲會自動存在這台裝置的瀏覽器裡。', W / 2, y + 84, 14, '#8a6a9a');
  txt('要換電腦、換瀏覽器，或怕資料被清掉，就下載存檔檔案。', W / 2, y + 104, 14, '#8a6a9a');
  y += 6;
  rrect(x + 40, y + 116, w - 80, 56, 16); ctx.fillStyle = '#efe6ff'; ctx.fill();
  txt('目前進度：' + saveSummary(save), W / 2, y + 145, 16, OUT);
  const P = savePanel;
  if (P.pending) {
    const d = P.pending.savedAt ? new Date(P.pending.savedAt) : null;
    rrect(x + 40, y + 190, w - 80, 120, 16); ctx.fillStyle = '#fff0d8'; ctx.fill();
    txt('讀到的存檔' + (d ? '（' + d.toLocaleString() + '）' : ''), W / 2, y + 218, 15, '#8a6a9a');
    txt(saveSummary(P.pending.save), W / 2, y + 248, 17, OUT);
    txt('要用它覆蓋目前的進度嗎？目前的進度會不見。', W / 2, y + 284, 15, '#d0508a');
    bigButton(x + 60, y + h - 96, 230, 60, '覆蓋目前進度', () => { useSave(P.pending.save); savePanel = { msg: '讀取完成！歡迎回來。' }; SFX.win(); }, '#ffe46b', 20);
    bigButton(x + w - 290, y + h - 96, 230, 60, '取消', () => { savePanel = { msg: '' }; SFX.click(); }, '#fff6e8', 20);
    return;
  }
  bigButton(x + 60, y + 200, 230, 64, '下載存檔檔案', downloadSave, '#ffe46b', 20);
  bigButton(x + w - 290, y + 200, 230, 64, '讀取存檔檔案', () => { SFX.click(); pickSaveFile(); }, '#bfe8ff', 20);
  if (P.err) txt(P.err, W / 2, y + 304, 16, '#d0508a');
  else if (P.msg) wrapText(P.msg, W / 2, y + 296, w - 100, 22, 15, '#3f8a4f', 'center');
  bigButton(W / 2 - 100, y + h - 86, 200, 56, '關閉', () => { savePanel = null; SFX.click(); }, '#fff6e8', 20);
}
function playStory(lines, done) { story = { lines, idx: 0, done }; state = 'story'; }
function finishStory() { const d = story.done; story = null; d(); }
function nextStory() {
  SFX.click();
  story.idx++;
  if (story.idx >= story.lines.length) finishStory();
}
function drawStory() {
  drawBg();
  ctx.fillStyle = 'rgba(20,12,40,.55)'; ctx.fillRect(0, 0, W, H);
  const L = story.lines, idx = Math.min(story.idx, L.length - 1), [who, line] = L[idx];
  // 右邊站的是誰：正在說話的莫恩／鐘錶匠，不然就找最近出場的那一位
  const R = w => RIGHT_CHARS.includes(w);
  let right = R(who) ? who : null;
  for (let i = idx; !right && i >= 0; i--) if (R(L[i][0])) right = L[i][0];
  for (let i = idx; !right && i < L.length; i++) if (R(L[i][0])) right = L[i][0];
  right = right || 'moen';
  ctx.globalAlpha = who === 'vivi' || who === 'owl' ? 1 : 0.6;
  drawOwl(110, 540, T, 0, 1.6);
  drawWizard(260, 548, 1.55, T, who === 'vivi' ? 1 : 0, '#ffd84d');
  ctx.globalAlpha = who === right ? 1 : 0.6;
  if (right === 'clock') drawClockmaker(1040, 548, 2.4, T);
  else if (right === 'raven') drawRaven(1040, 548, 2.2, T);
  else if (right === 'master') drawMaster(1040, 548, 1.75, T);
  else if (right === 'night') drawNightmare(1040, 560, 1.25, T, { sad: L === ENDING11 });
  else if (right === 'nox') drawNox(1040, 505, 1.3, T, { sad: L === ENDING12 });
  else if (right === 'shade') drawShade(1040, 548, 1.6, T, { sad: L === ENDING13 || LEVELS[LV_IDX].ch >= 14 });
  else if (right === 'yuki') drawYuki(1040, 548, 1.75, T, { sad: L === ENDING14 || LEVELS[LV_IDX].ch >= 15 });
  else if (right === 'cat') drawMoonCat(1040, 560, 1.35, T, { sad: L === ENDING15 });
  else drawMoen(1040, 548, 1.35, T);
  ctx.globalAlpha = 1;
  rrect(140, 524, 1000, 160, 24); fillStroke('#fff6e8', 5);
  rrect(170, 500, 150, 44, 16); fillStroke(WHO_BG[who], 4);
  txt(NAMES[who], 245, 523, 22, OUT);
  wrapText(line, 186, 590, 900, 40, 28, OUT);
  txt('點一下繼續 ▶', 1110, 664, 15, '#8a6a9a', 'right');
  for (let i = 0; i < L.length; i++) { circ(W / 2 - (L.length - 1) * 9 + i * 18, 664, 4); ctx.fillStyle = i === idx ? '#ff8fb8' : '#d9cfe8'; ctx.fill(); }
  bigButton(1100, 20, 160, 50, '跳過 ▶▶', () => { SFX.click(); finishStory(); }, '#fff6e8', 18);
}

// ============================================================
//  輸入
// ============================================================
function toLogical(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
cv.addEventListener('pointerdown', e => {
  audio(); e.preventDefault();
  lastTouch = e.pointerType !== 'mouse';
  const p = toLogical(e);
  pointer.x = p.x; pointer.y = p.y; pointer.in = true; pointer.down = true;
  try { cv.setPointerCapture(e.pointerId); } catch (_) {}
  cv.focus({ preventScroll: true });
  onDown(p.x, p.y);
});
cv.addEventListener('pointermove', e => {
  const p = toLogical(e);
  pointer.x = p.x; pointer.y = p.y; pointer.in = true;
  if (e.pointerType === 'mouse') lastTouch = false;
});
cv.addEventListener('pointerup', () => { pointer.down = false; hold = null; if (lastTouch) pointer.in = false; });
cv.addEventListener('pointercancel', () => { pointer.down = false; hold = null; });
cv.addEventListener('pointerleave', () => { pointer.in = false; });
cv.addEventListener('contextmenu', e => e.preventDefault());
function onDown(x, y) {
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { b.act(); return; }
  }
  if (state === 'story') { nextStory(); return; }
  if (state !== 'play' || !G || G.over || G.paused || showHelp) return;
  if (y <= HUD_H || y >= BAR_Y) return;
  if (aim === 'owl') { if (owlScout(x, y)) aim = null; else SFX.fizzle(); return; }
  if (aim) {
    const id = aim;
    if (castSpell(id, x, y)) { lastSpellColor = SPELL[id].color; aim = null; } else SFX.fizzle();
    return;
  }
  let best = null, bd = 46 * 46;
  for (const t of G.towers) { if (t.hidden) continue; const d2 = (t.x - x) ** 2 + (t.y - 36 - y) ** 2; if (d2 < bd) { bd = d2; best = t; } }
  info = best ? best.id : null;
  if (best) SFX.click();
}
window.addEventListener('keydown', e => {
  audio();
  if (pwPad) {                                          // 密碼鍵盤：數字、退格、Esc
    if (/^\d$/.test(e.key)) pwKey(e.key); else if (e.key === 'Backspace') pwKey('back'); else if (e.key === 'Escape') pwKey('cancel');
    e.preventDefault(); return;
  }
  if (parentPanel) { if (e.key === 'Escape') parentPanel = false; return; }
  if (resting()) { if (e.key === ' ' || e.key === 'Enter') e.preventDefault(); return; }
  if (state === 'story' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); nextStory(); return; }
  if (state !== 'play' || !G) return;
  if (e.key === 'Escape') {
    if (showHelp) showHelp = false; else if (aim) aim = null; else if (info != null) info = null; else if (!G.over) G.paused = !G.paused;
    return;
  }
  if (e.key === ' ') { e.preventDefault(); if (!G.over && !showHelp) G.paused = !G.paused; return; }
  if (G.paused || G.over || showHelp) return;
  const n = parseInt(e.key, 10);
  if (e.repeat && !(n >= 1 && n <= TEAM_MAX)) return;
  if (n >= 1 && n <= TEAM_MAX) { const ty = TEAM()[n - 1]; if (!ty || !send(ty)) SFX.fizzle(); return; }
  const k = e.key.toLowerCase(), map = {};
  LOADOUT().forEach((id, i) => { map[SLOT_KEYS[i].toLowerCase()] = id; });
  if (map[k]) {
    if (aim === map[k]) aim = null;
    else if (spellReady(map[k])) { aim = map[k]; info = null; SFX.click(); }
    else SFX.fizzle();
  } else if (k === 'r') { if (castSpell('ult')) { lastSpellColor = ULT.color; aim = null; } else SFX.fizzle(); }
  else if (k === 'p') { if (!petUlt()) SFX.fizzle(); }
  else if (k === 'f') G.speed = G.speed === 1 ? 2 : 1;
  else if (k === 't') { if (setRoute()) SFX.click(); }
  else if (k === 'g' && G.owl) owlAim();
  else if (k === 'u' && G.owl) owlUpBtn();
});
document.addEventListener('visibilitychange', () => { if (document.hidden && G && state === 'play' && !G.over) G.paused = true; });

// ============================================================
//  音效（Web Audio 合成，沿用原作的做法）
// ============================================================
let AC = null, noiseBuf = null;
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (AC && AC.state === 'suspended') AC.resume().catch(() => {});
}
function tone(freq, dur, type = 'sine', vol = 0.12, slide = 0, delay = 0) {
  if (!AC || save.muted) return;
  const t0 = AC.currentTime + delay;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t0 + dur);
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + dur + 0.02);
}
function ensureNoise() {
  if (noiseBuf) return;
  noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
function noise(dur, vol = 0.15, freq = 1200, delay = 0) {
  if (!AC || save.muted) return;
  ensureNoise();
  const t0 = AC.currentTime + delay;
  const src = AC.createBufferSource(); src.buffer = noiseBuf;
  const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq;
  const g = AC.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  src.connect(f).connect(g).connect(AC.destination); src.start(t0, Math.random() * 0.4, Math.min(dur, 0.6));
}
const SOUNDS = {
  click:  [40,  () => tone(660, 0.06, 'triangle', 0.08)],
  send:   [45,  () => { tone(520, 0.08, 'triangle', 0.07, 1.6); tone(780, 0.08, 'triangle', 0.05, 1.4, 0.05); }],
  fizzle: [150, () => tone(220, 0.15, 'square', 0.04, 0.6)],
  shoot:  [70,  () => { tone(900, 0.04, 'square', 0.022, 0.5); noise(0.05, 0.035, 3000); }],
  twang:  [90,  () => tone(300, 0.16, 'sawtooth', 0.04, 0.4)],
  thump:  [120, () => tone(170, 0.12, 'sine', 0.1, 0.5)],
  boom:   [80,  () => { noise(0.35, 0.15, 900); tone(120, 0.3, 'sine', 0.13, 0.4); }],
  swing:  [120, () => noise(0.22, 0.07, 2200)],
  pop:    [45,  () => { tone(700, 0.07, 'sine', 0.05, 0.4); noise(0.06, 0.035, 4000); }],
  punch:  [120, () => { noise(0.15, 0.16, 600); tone(140, 0.15, 'square', 0.06, 0.5); }],
  breach: [90,  () => { tone(392, 0.4, 'triangle', 0.07, 1); tone(587, 0.5, 'triangle', 0.05, 1, 0.05); noise(0.1, 0.08, 1500); }],
  coin:   [200, () => { tone(988, 0.07, 'square', 0.022); tone(1319, 0.1, 'square', 0.022, 0, 0.06); }],
  build:  [150, () => { noise(0.05, 0.06, 2500); noise(0.05, 0.06, 2500, 0.1); }],
  freeze: [100, () => { tone(2200, 0.3, 'triangle', 0.07, 0.5); noise(0.4, 0.1, 7000); }],
  shield: [100, () => { tone(440, 0.4, 'sine', 0.09, 2); tone(660, 0.4, 'sine', 0.06, 2, 0.05); }],
  heal:   [100, () => [523, 659, 784].forEach((f, i) => tone(f, 0.25, 'sine', 0.08, 0, i * 0.07))],
  star:   [300, () => [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.3, 'triangle', 0.06, 0, i * 0.08))],
  warn:   [500, () => [880, 660, 880, 660].forEach((f, i) => tone(f, 0.14, 'square', 0.04, 0, i * 0.16))],
  rewind: [500, () => { tone(1200, 0.8, 'sine', 0.08, 0.2); noise(0.8, 0.1, 1200); }],
  tick:   [160, () => { tone(1500, 0.05, 'square', 0.03); tone(1100, 0.05, 'square', 0.03, 1, 0.09); tone(700, 0.25, 'sine', 0.05, 0.5, 0.15); }],
  wind:   [500, () => { for (let i = 0; i < 6; i++) tone(500 + i * 120, 0.06, 'square', 0.035, 1, i * 0.07); }],
  hoot:   [300, () => { tone(520, 0.16, 'sine', 0.1, 0.85); tone(440, 0.3, 'sine', 0.09, 0.9, 0.2); }],
  caw:    [400, () => { tone(780, 0.12, 'sawtooth', 0.045, 0.6); noise(0.12, 0.06, 2500); tone(700, 0.14, 'sawtooth', 0.04, 0.55, 0.18); noise(0.12, 0.05, 2500, 0.18); }],
  steal:  [400, () => [1319, 1047, 784, 523].forEach((f, i) => tone(f, 0.12, 'square', 0.03, 0.8, i * 0.08))],
  storm:  [500, () => { noise(1.2, 0.16, 500); tone(90, 1.1, 'sawtooth', 0.05, 0.7); tone(780, 0.14, 'sawtooth', 0.04, 0.6, 0.3); }],
  win:    [500, () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, 'triangle', 0.11, 0, i * 0.12))],
  lose:   [500, () => { for (let i = 0; i < 12; i++) tone(i % 2 ? 523 : 659, 0.5, 'sine', 0.05, 1, i * 0.22); }],
};
const sfxLast = {}, SFX = {};
for (const k in SOUNDS) SFX[k] = () => {
  const n = performance.now();
  if (n - (sfxLast[k] || 0) < SOUNDS[k][0]) return;
  sfxLast[k] = n; SOUNDS[k][1]();
};

// ============================================================
//  背景音樂（即時合成的四小節循環）
// ============================================================
const midi = n => 440 * Math.pow(2, (n - 69) / 12);
const ALL8 = [0, 1, 2, 3, 4, 5, 6, 7];
const TRACKS = {
  title: { bpm: 92, lead: 'triangle', leadVol: 0.07, len: 1.8, padVol: 0.018, bassType: 'sine', bassVol: 0.08, bassPat: [0, 4],
           chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], bass: [36, 33, 41, 43],
           mel: [72, 0, 76, 0, 79, 0, 76, 74, 72, 0, 69, 0, 72, 0, 0, 0, 69, 0, 72, 0, 77, 0, 76, 74, 74, 0, 71, 0, 74, 0, 0, 0],
           kick: [0], hat: [2, 6] },
  // 發條鐘塔：音樂盒旋律＋滴答滴答的節奏
  clock: { bpm: 112, lead: 'triangle', leadVol: 0.06, len: 1.4, padVol: 0.016, bassType: 'triangle', bassVol: 0.08, bassPat: [0, 3, 4, 6],
           chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 56, 59]], bass: [45, 41, 43, 40],
           mel: [81, 0, 76, 0, 72, 0, 76, 0, 77, 0, 72, 0, 69, 0, 72, 74, 74, 0, 79, 0, 74, 0, 71, 0, 76, 0, 0, 0, 68, 0, 71, 0],
           kick: [0, 4], hat: [0, 2, 4, 6], tock: [1, 3, 5, 7] },
  // 夢之彼岸：慢慢搖的海浪，像搖籃曲
  dream: { bpm: 96, lead: 'sine', leadVol: 0.075, len: 2.2, padVol: 0.02, bassType: 'sine', bassVol: 0.07, bassPat: [0, 5],
           chords: [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]], bass: [38, 35, 43, 45],
           mel: [78, 0, 0, 81, 0, 78, 76, 0, 74, 0, 0, 78, 0, 74, 71, 0, 74, 0, 0, 79, 0, 78, 74, 0, 76, 0, 73, 0, 69, 0, 0, 0],
           hat: [3, 7] },
  // 夢魘之心：慢慢的三拍子，有點神祕的小調
  night: { bpm: 90, lead: 'triangle', leadVol: 0.065, len: 2, padVol: 0.022, bassType: 'sine', bassVol: 0.08, bassPat: [0, 3, 6],
           chords: [[62, 65, 69], [58, 62, 65], [60, 64, 67], [57, 61, 64]], bass: [38, 34, 36, 33],
           mel: [74, 0, 77, 0, 81, 0, 79, 77, 76, 0, 74, 0, 70, 0, 0, 0, 72, 0, 76, 0, 79, 0, 77, 76, 73, 0, 76, 0, 69, 0, 0, 0],
           hat: [2, 5], kick: [0] },
  boss:  { bpm: 148, lead: 'square', leadVol: 0.04, len: 1, padVol: 0.012, bassType: 'sawtooth', bassVol: 0.05, bassPat: ALL8, bassOct: true,
           chords: [[64, 67, 71], [60, 64, 67], [62, 66, 69], [59, 63, 66]], bass: [40, 36, 38, 35],
           mel: [76, 0, 79, 76, 83, 0, 79, 0, 72, 0, 76, 72, 79, 0, 76, 0, 74, 0, 78, 74, 81, 0, 78, 74, 71, 0, 75, 78, 83, 0, 0, 0],
           kick: [0, 2, 4, 6], snare: [2, 6], hat: [1, 3, 5, 7] },
};
const Music = { cur: null, step: 0, next: 0, gain: null };
function setMusic(name) { if (Music.cur === name) return; Music.cur = name; Music.step = 0; Music.next = 0; }
function mnote(freq, t, dur, type, vol, attack = 0.01) {
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(Music.gain); o.start(t); o.stop(t + dur + 0.05);
}
function mnoise(t, dur, vol, freq, type = 'highpass') {
  ensureNoise();
  const src = AC.createBufferSource(); src.buffer = noiseBuf;
  const f = AC.createBiquadFilter(); f.type = type; f.frequency.value = freq;
  const g = AC.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(Music.gain); src.start(t, Math.random() * 0.4, dur + 0.02);
}
function scheduleStep(tr, s, t, sd) {
  const bar = s >> 3, beat = s & 7;
  if (tr.mel[s]) mnote(midi(tr.mel[s]), t, sd * tr.len, tr.lead, tr.leadVol);
  if (beat === 0) for (const n of tr.chords[bar]) mnote(midi(n), t, sd * 8, 'sine', tr.padVol, 0.15);
  if (tr.bassPat.includes(beat)) mnote(midi(tr.bass[bar] + (tr.bassOct && beat % 2 ? 12 : 0)), t, sd * 0.9, tr.bassType, tr.bassVol);
  if (tr.kick && tr.kick.includes(beat)) {
    const o = AC.createOscillator(), g = AC.createGain();
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
    g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    o.connect(g).connect(Music.gain); o.start(t); o.stop(t + 0.2);
  }
  if (tr.snare && tr.snare.includes(beat)) mnoise(t, 0.12, 0.08, 1500, 'bandpass');
  if (tr.hat && tr.hat.includes(beat)) mnoise(t, 0.035, 0.035, 7000);
  if (tr.tock && tr.tock.includes(beat)) mnoise(t, 0.03, 0.05, 2400, 'bandpass');
}
function musicTick() {
  if (!AC || document.hidden) return;
  if (!Music.gain) { Music.gain = AC.createGain(); Music.gain.gain.value = 0; Music.gain.connect(AC.destination); }
  const paused = state === 'play' && G && (G.paused || showHelp) || resting();
  const vol = save.musicOff || save.muted || !Music.cur ? 0 : paused ? 0.25 : 0.55;
  Music.gain.gain.setTargetAtTime(vol, AC.currentTime, 0.15);
  if (!Music.cur || save.musicOff || save.muted) return;
  const tr = TRACKS[Music.cur], sd = 60 / tr.bpm / 2;
  if (Music.next < AC.currentTime) Music.next = AC.currentTime + 0.05;
  while (Music.next < AC.currentTime + 0.3) {
    scheduleStep(tr, Music.step, Music.next, sd);
    Music.next += sd; Music.step = (Music.step + 1) % 32;
  }
}
setInterval(musicTick, 80);

// ============================================================
//  家長模式：玩一段時間就要休息、可以關掉密技（設定要輸入密碼，預設 9999）
//  存在自己的 localStorage（不會跟著存檔檔案匯出／匯入），重新整理也不會把休息時間歸零
// ============================================================
const PARENT_KEY = 'starhat_offense_parent';
const PARENT_DEF = { on: true, cheats: true, play: 10, rest: 5, pw: '9999', used: 0, restUntil: 0 };
function loadParent() {
  let d = {};
  try { d = JSON.parse(localStorage.getItem(PARENT_KEY) || '{}') || {}; } catch (e) {}
  const P = Object.assign({}, PARENT_DEF, d);
  P.on = !!P.on; P.cheats = !!P.cheats;
  P.play = Math.max(5, Math.min(60, Math.round(+P.play / 5) * 5 || 10));
  P.rest = Math.max(1, Math.min(30, Math.round(+P.rest) || 5));
  P.pw = /^\d{4}$/.test(P.pw) ? P.pw : '9999';
  P.used = Math.max(0, +P.used || 0); P.restUntil = Math.max(0, +P.restUntil || 0);
  if (P.restUntil > Date.now() + P.rest * 60000 + 5000) P.restUntil = Date.now() + P.rest * 60000;   // 電腦時間被往回調
  return P;
}
let PARENT = loadParent(), parentSaveT = 0;
function writeParent() { try { localStorage.setItem(PARENT_KEY, JSON.stringify(PARENT)); } catch (e) {} }
function resting() { return PARENT.on && PARENT.restUntil > 0; }
function restLeft() { return Math.max(0, PARENT.restUntil - Date.now()) / 1000; }
function playLeft() { return Math.max(0, PARENT.play * 60 - PARENT.used); }
function fmtMS(sec) { sec = Math.ceil(sec); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
function startRest() {
  PARENT.used = 0; PARENT.restUntil = Date.now() + PARENT.rest * 60000; writeParent();
  if (G && state === 'play' && !G.over) G.paused = true;
  aim = null; hold = null; showHelp = false;
  SFX.hoot();
}
function endRest() { PARENT.restUntil = 0; PARENT.used = 0; writeParent(); }
// 每一幀：家長模式開著、畫面看得到、沒在休息時，累計遊戲時間
function parentTick(rdt) {
  if (!PARENT.on || SIM || document.hidden || resting()) return;
  PARENT.used += rdt;
  parentSaveT += rdt;
  if (parentSaveT > 3) { parentSaveT = 0; writeParent(); }
  if (PARENT.used >= PARENT.play * 60) startRest();
}
// ---------- 密碼鍵盤 ----------
let pwPad = null;                                       // { title, buf, msg, ok(buf) }
function askPassword(title, ok) { pwPad = { title, buf: '', msg: '', ok }; }
function pwKey(k) {
  const P = pwPad;
  if (!P) return;
  if (k === 'back') { P.buf = P.buf.slice(0, -1); P.msg = ''; }
  else if (k === 'clear') { P.buf = ''; P.msg = ''; }
  else if (k === 'cancel') { pwPad = null; }
  else if (/^\d$/.test(k) && P.buf.length < 4) {
    P.buf += k; P.msg = '';
    if (P.buf.length === 4) {
      const r = P.ok(P.buf);
      if (r === false) { P.msg = '密碼不對喔'; P.buf = ''; SFX.fizzle(); }
      else if (typeof r === 'string') { P.msg = r; P.buf = ''; }
      else if (pwPad === P) pwPad = null;
    }
  }
}
function drawPwPad() {
  const P = pwPad;
  buttons = [];
  ctx.fillStyle = 'rgba(16,10,34,.72)'; ctx.fillRect(0, 0, W, H);
  hit(0, 0, W, H, () => {});
  const x = 440, y = 70, w = 400, h = 580;
  rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5);
  txt(P.title, W / 2, y + 44, 26, OUT);
  txt('請家長輸入 4 位數密碼', W / 2, y + 78, 14, '#8a6a9a');
  for (let i = 0; i < 4; i++) {
    const bx = W / 2 - 126 + i * 66;
    rrect(bx, y + 100, 54, 60, 14); fillStroke(i < P.buf.length ? '#ffe46b' : '#efe6ff', 3);
    if (i < P.buf.length) { circ(bx + 27, y + 130, 9); ctx.fillStyle = OUT; ctx.fill(); }
  }
  txt(P.msg || ' ', W / 2, y + 186, 16, P.msg && P.msg.includes('不對') ? '#e8484f' : '#3f9a45');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back'];
  keys.forEach((k, i) => {
    const bx = x + 50 + (i % 3) * 104, by = y + 210 + Math.floor(i / 3) * 76;
    bigButton(bx, by, 92, 62, k === 'clear' ? '清除' : k === 'back' ? '←' : k, () => { SFX.click(); pwKey(k); }, k.length > 1 ? '#efe6ff' : '#fff6e8', k.length > 1 ? 20 : 28);
  });
  bigButton(x + 100, y + h - 74, 200, 54, '取消', () => { SFX.click(); pwKey('cancel'); }, '#ddd4e6', 20);
}
// ---------- 家長設定 ----------
let parentPanel = false;
function openParent() {
  askPassword('家長設定', b => { if (b !== PARENT.pw) return false; parentPanel = true; SFX.star(); });
}
function drawParentPanel() {
  buttons = [];
  ctx.fillStyle = 'rgba(16,10,34,.72)'; ctx.fillRect(0, 0, W, H);
  hit(0, 0, W, H, () => {});
  const x = 290, y = 60, w = 700, h = 600;
  rrect(x, y, w, h, 28); fillStroke('#fff6e8', 5);
  txt('家長設定', W / 2, y + 46, 32, OUT);
  const row = (i, label, sub) => { const ry = y + 86 + i * 84; rrect(x + 30, ry, w - 60, 74, 18); ctx.fillStyle = '#f6efff'; ctx.fill(); txt(label, x + 54, ry + 27, 20, OUT, 'left'); txt(sub, x + 54, ry + 53, 13, '#8a6a9a', 'left'); return ry; };
  const sw = (bx, by, on, act, onL = '開', offL = '關') => {
    bigButton(bx, by, 72, 46, onL, () => { if (!on) { act(true); SFX.click(); } }, on ? '#7be38a' : '#fff6e8', 18);
    bigButton(bx + 82, by, 72, 46, offL, () => { if (on) { act(false); SFX.click(); } }, on ? '#fff6e8' : '#ffb8c8', 18);
  };
  const stepper = (bx, by, val, unit, act) => {
    bigButton(bx, by, 46, 46, '−', () => { act(-1); SFX.click(); }, '#efe6ff', 24);
    txt(val + ' ' + unit, bx + 98, by + 24, 20, OUT);
    bigButton(bx + 150, by, 46, 46, '＋', () => { act(1); SFX.click(); }, '#efe6ff', 24);
  };
  let ry = row(0, '休息提醒', PARENT.on ? '每玩 ' + PARENT.play + ' 分鐘，要休息 ' + PARENT.rest + ' 分鐘才能繼續玩' : '已關閉：可以一直玩');
  sw(x + w - 210, ry + 14, PARENT.on, v => { PARENT.on = v; if (!v) PARENT.restUntil = 0; writeParent(); });
  ry = row(1, '每次可以玩', '時間到會跳出休息畫面（打到一半也會先暫停）');
  stepper(x + w - 246, ry + 14, PARENT.play, '分鐘', d => { PARENT.play = Math.max(5, Math.min(60, PARENT.play + d * 5)); PARENT.used = Math.min(PARENT.used, PARENT.play * 60 - 1); writeParent(); });
  ry = row(2, '每次休息', '休息時間到了才能按「繼續玩」');
  stepper(x + w - 246, ry + 14, PARENT.rest, '分鐘', d => { PARENT.rest = Math.max(1, Math.min(30, PARENT.rest + d)); writeParent(); });
  ry = row(3, '密技', PARENT.cheats ? '開放：連點隱藏的地方可以用密技' : '關閉：連點也不會觸發任何密技');
  sw(x + w - 210, ry + 14, PARENT.cheats, v => { PARENT.cheats = v; writeParent(); }, '開放', '關閉');
  ry = row(4, '這一輪已經玩了 ' + fmtMS(PARENT.used), PARENT.on ? '還可以玩 ' + fmtMS(playLeft()) : '休息提醒關閉中');
  bigButton(x + w - 210, ry + 14, 154, 46, '重新計時', () => { PARENT.used = 0; writeParent(); SFX.click(); }, '#fff6e8', 18);
  bigButton(x + 40, y + h - 82, 260, 58, '更改密碼', () => {
    SFX.click();
    let first = null;
    askPassword('輸入新密碼', b => {
      if (!first) { first = b; pwPad.title = '再輸入一次新密碼'; return '請再輸入一次確認'; }
      if (b !== first) { first = null; pwPad.title = '輸入新密碼'; return '兩次不一樣，請重新輸入'; }
      PARENT.pw = b; writeParent(); SFX.star();
    });
  }, '#fff6e8', 20);
  bigButton(x + w - 300, y + h - 82, 260, 58, '完成', () => { parentPanel = false; SFX.click(); }, '#ffe46b', 22);
}
// ---------- 休息畫面 ----------
const REST_TIPS = ['站起來伸伸懶腰', '喝一口水', '看看窗外遠遠的綠色', '眨眨眼睛，讓眼睛休息一下', '跟咕咕一起動動脖子和肩膀'];
function drawRest() {
  buttons = [];
  const left = restLeft(), done = left <= 0;
  const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#141038'); bg.addColorStop(1, '#2b2150');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,255,${0.2 + 0.5 * Math.abs(Math.sin(T * 0.7 + i))})`; circ(rnd(i + 500) * W, rnd(i + 560) * H * 0.7, 1 + rnd(i) * 1.3); ctx.fill(); }
  ctx.beginPath(); ctx.arc(1080, 120, 44, 0.5 * Math.PI, 1.5 * Math.PI); ctx.arc(1096, 120, 38, 1.5 * Math.PI, 0.5 * Math.PI, true); ctx.closePath(); ctx.fillStyle = '#fff0b8'; ctx.fill();
  hit(0, 0, W, H, () => {});
  ell(330, 600, 230, 34); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
  drawOwl(200, 596, T * 0.4, 0, 1.6);
  drawWizard(360, 606, 1.6, T * 0.5, 1, '#ffd84d');
  if (!done) for (let i = 0; i < 3; i++) { const k = (T * 0.5 + i / 3) % 1; ctx.globalAlpha = 1 - k; txt(i % 2 ? 'z' : 'Z', 420 + k * 50 + i * 8, 430 - k * 90, 22 + i * 6, '#d9c8ff'); }
  ctx.globalAlpha = 1;
  panel(600, 120, 600, 470, 28);
  if (!done) {
    txt('休息時間到囉！', 900, 186, 40, '#ffe46b', 'center', 8);
    txt('已經玩了 ' + PARENT.play + ' 分鐘，讓眼睛和身體休息一下吧', 900, 232, 17, '#ffffff', 'center', 4);
    txt(fmtMS(left), 900, 330, 84, '#ffffff', 'center', 10);
    txt('休息結束後就能繼續玩', 900, 392, 15, '#c9b8e8');
    REST_TIPS.slice(0, 4).forEach((tp, i) => { const tx = 650 + (i % 2) * 270, ty = 436 + Math.floor(i / 2) * 40; drawStar(tx, ty, 8, '#ffe46b', OUT, 2); txt(tp, tx + 18, ty + 1, 15, '#ffffff', 'left'); });
    bigButton(1040, 600, 160, 46, '家長解鎖', () => { SFX.click(); askPassword('提早結束休息', b => { if (b !== PARENT.pw) return false; endRest(); SFX.star(); }); }, '#ddd4e6', 17);
  } else {
    txt('休息好了！', 900, 220, 48, '#ffe46b', 'center', 8);
    txt('精神飽滿，繼續反攻吧！', 900, 280, 20, '#ffffff', 'center', 4);
    bigButton(750, 360, 300, 80, '繼續玩', () => { endRest(); SFX.star(); }, '#ffe46b', 32);
  }
}
// 遊戲中最後 1 分鐘的提醒
function drawPlayWarn() {
  if (!PARENT.on || resting() || state === 'title') return;
  const left = playLeft();
  if (left > 60) return;
  const msg = '再 ' + Math.ceil(left) + ' 秒就要休息囉！';
  ctx.save(); ctx.globalAlpha = 0.85 + Math.sin(T * 6) * 0.15;
  rrect(W / 2 - 150, 84, 300, 40, 20); fillStroke('rgba(40,24,80,.92)', 3, '#ffe46b');
  txt(msg, W / 2, 105, 18, '#ffe46b');
  ctx.restore();
}

// ============================================================
//  主迴圈
// ============================================================
const SIM = /[?&]sim\b/.test(location.search);
let codexChecked = false;
// 存檔裡寫的「已領取」要真的收集到才算（讀檔時圖鑑還算不出來，所以等第一次畫畫面再檢查）
function codexVerify() {
  codexChecked = true;
  const n = codexCount()[0];
  save.codexGot = save.codexGot.filter(i => n >= codexNeed(i));
  if (!staffOwned(save.staff)) save.staff = 'base';
  const o = OUTFITS.find(o => o.id === save.outfit);
  if (o && o.codex && !codexDone()) save.outfit = 'star';
  save.ach.claimed = save.ach.claimed.filter(id => achDone(ACH.find(a => a.id === id)));
  applyOutfit();
}
function render() {
  if (!codexChecked) codexVerify();
  buttons = [];
  ctx.setTransform(K, 0, 0, K, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if (state === 'title') drawTitle();
  else if (state === 'levels') drawLevels();
  else if (state === 'shop') drawShop();
  else if (state === 'codex') drawCodex();
  else if (state === 'wardrobe') drawWardrobe();
  else if (state === 'pets') drawPets();
  else if (state === 'ach') drawAch();
  else if (state === 'endless') drawEndless();
  else if (state === 'story') drawStory();
  else if (state === 'play' && G) {
    drawField();
    drawAimPreview();
    drawInfo();
    drawHUD();
    drawBar();
    drawToast();
    drawWarn();
    drawBanner();
    drawPetUltFx();
    drawTooltip();
    if (G.over) { drawResult(); drawAchToastResult(); }
    else if (G.paused && !showHelp) drawPause();
  }
  if (showHelp) drawHelp();
  drawPlayWarn();
  if (resting()) drawRest();
  if (parentPanel) drawParentPanel();
  if (pwPad) drawPwPad();
}
let last = performance.now();
function frame(now) {
  const rdt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now; T += rdt;
  parentTick(rdt);
  if (state === 'play' && G && !SIM && !resting()) {
    const running = !G.paused && !showHelp;
    if (running) {
      if (!G.over) for (let i = 0; i < G.speed; i++) update(rdt);
      else updateFx(rdt);
      toastTick(rdt);
      if (hold && !G.over) { hold.t -= rdt; if (hold.t <= 0) { send(hold.type); hold.t = 0.16; } }
    }
  }
  for (const k in cardFlash) cardFlash[k] = Math.max(0, cardFlash[k] - rdt);
  try { render(); } catch (err) { console.error(err); }
  requestAnimationFrame(frame);
}
// 自動測試用（只在網址帶 ?sim 或 ?flow 時開放；?flow 照常跑遊戲迴圈）
if (SIM || /[?&]flow\b/.test(location.search)) window.__sim = {
  get buttons() { return buttons; }, get state() { return state; }, get CH() { return CH; }, get FOG() { return FOG; },
  owlScout, owlUpgrade, owlReady, owlUpCost, fogAt, OWL_LV, OWL_UP, chFirst,
  newGame: (lv, d, e) => { newGame(lv, d, e); state = 'play'; }, get G() { return G; }, update, updateFx, send, castSpell, spellReady, setRoute,
  UNIT, TOWER, SPELL, BAL, DIFF, LEVELS, loadLevel, get SLOTS() { return SLOTS; }, get ROUTES() { return ROUTES; }, routeLen, pathAt, tstat, render,
  setState: s => { state = s; }, playStory: (lines, i) => { playStory(lines, goLevels); story.idx = i || 0; }, STORIES, ENDING, INTRO, ENDING10, INTRO10, toastTick, showHelp: v => { showHelp = v; },
  setSel: i => { save.sel = i; }, setAim: a => { aim = a; },
  get save() { return save; }, SHOP, OUTFITS, buyShop, buyOutfit, perk, buyUnit, toggleTeam, toggleSpell, grantRewards, upgradeSpell, ALL_UNITS, TEAM, setShopTab: t => { shopTab = t; }, parseSaveFile, saveFileText, useSave, normalizeSave, goShop,
  get savePanel() { return savePanel; }, setSavePanel: p => { savePanel = p; },
  ev: code => eval(code),                                  // 測試腳本讀寫內部狀態用
};
loadLevel(0);
resize();
setMusic('title');
requestAnimationFrame(frame);
})();
</script>
</body>
</html>
