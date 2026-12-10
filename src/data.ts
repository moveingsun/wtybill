// 站内所有内容都在这个文件里，改文案、加视频、加梗只需要改这里。
// 资料核对日期：2026-12-09。粉丝数会变，更新时请顺手改掉。

export const links = {
  douyu: 'https://www.douyu.com/57321',
  twitch: 'https://www.twitch.tv/wtybill',
  bilibili: 'https://space.bilibili.com/1450936316',
  yuba: 'https://yuba.douyu.com/discussion/760/posts',
  douyuReplay: 'https://v.douyu.com/author-replay/a1nAzjVXrAXJ',
};

export const checkedOn = '2026-12-09';

export type Creator = {
  name: string;
  uid: string;
  fans: string;
  kind: string;
  about: string;
  works: { title: string; bv?: string }[];
};

export const creators: Creator[] = [
  {
    name: '新奥尔良烤蘿莉',
    uid: '107825234',
    fans: '3.4万',
    kind: '精选剪辑',
    about: '和方丈的B站账号「炉石-bill」联合投稿，每期一个主题，剪得最勤也最像官方出品。',
    works: [
      { title: '全炉石孩子最多的主播（真的）', bv: 'BV11r1CzAE1U' },
      { title: '全炉石最爱猪的主播', bv: 'BV1DDei6CEap' },
    ],
  },
  {
    name: '谷神未死',
    uid: '11421405',
    fans: '8.7万',
    kind: '方丈的日常',
    about: '《方丈的日常》作者，也是《逗鱼时刻》的后期。从2017年剪到现在，老观众的回忆都在这里。',
    works: [
      { title: '方丈竞技场 难绷狙击手', bv: 'BV1ZksA6qEAq' },
      { title: '【wtybill】方丈“笑而不语”纯享版合集', bv: 'BV1gHWg6GEka' },
    ],
  },
  {
    name: 'SamSamSam丶',
    uid: '2988322',
    fans: '3.2万',
    kind: '弹幕数据集锦与金曲',
    about: '用弹幕数据找出直播间最爆的片段，做成月度集锦，还把方丈的口头禅写成歌。',
    works: [
      { title: '【方丈】方丈昨晚最爆的一场对局记录，逆天龟运！', bv: 'BV17X1EzUEar' },
      { title: '【方丈】猪之歌：来听听方丈怎么骂肥猪的', bv: 'BV11A456DE3s' },
    ],
  },
  {
    name: '0海之影0',
    uid: '422913899',
    fans: '2033',
    kind: '每日完整回放',
    about: '每天一条完整录播，标题是【日期】wtybill：直播间标题。错过直播来这里补。',
    works: [{ title: '【2026-12-09】wtybill：昨天2个12胜！', bv: 'BV1rNCBzvEMC' }],
  },
  {
    name: '芬利Finley',
    uid: '3546873111513173',
    fans: '2847',
    kind: '每日完整回放',
    about: '自动录播多位炉石主播，方丈的每一场都有，标题带“直播回放”和开播时间。',
    works: [{ title: '【wtybill】明天平衡补丁实装 2026/12/10 直播回放', bv: 'BV17EC6zvEgE' }],
  },
  {
    name: '天天卡牌',
    uid: '10462362',
    fans: '228.6万',
    kind: '逗鱼时刻',
    about: '炉石圈最大的周更节目《逗鱼时刻》。方丈是常客，片头那句采访也出自他。',
    works: [{ title: '【逗鱼时刻】第504期 我就知道会爆的！', bv: 'BV1TakrzDETa' }],
  },
  {
    name: '一斤牙龈切片师',
    uid: '398212342',
    fans: '1万',
    kind: '直播切片',
    about: '炉石区的切片大户，什么主播都切。方丈有名场面的时候，这里通常当天就有。',
    works: [{ title: '【方丈】奥妮克希亚一出！方丈真憋不住了！', bv: 'BV1z5Wj63EeN' }],
  },
];

export type Video = { title: string; bv: string; by: string; date: string };

export const featured: Video = {
  title: '全炉石孩子最多的主播（真的）',
  bv: 'BV11r1CzAE1U',
  by: '新奥尔良烤蘿莉',
  date: '2026-12-02',
};

export const videos: { group: string; note: string; items: Video[] }[] = [
  {
    group: '精选剪辑',
    note: '十分钟左右，一期一个主题。',
    items: [
      featured,
      { title: '【wtybill】已私下和戴佳伟老师道歉！以后不会再说相关词汇 除非忍不住', bv: 'BV1fBW76CEMZ', by: '新奥尔良烤蘿莉', date: '2026-11-08' },
      { title: '全炉石最爱猪的主播', bv: 'BV1DDei6CEap', by: '新奥尔良烤蘿莉', date: '2026-09-20' },
      { title: '丈神他没骗我们，他真能随便十二胜【竞技场大师联赛】', bv: 'BV12a316MEXS', by: '新奥尔良烤蘿莉', date: '2026-07-29' },
    ],
  },
  {
    group: '方丈的日常',
    note: '单局精彩对局和合集。',
    items: [
      { title: '方丈竞技场 难绷狙击手', bv: 'BV1ZksA6qEAq', by: '谷神未死', date: '2026-11-16' },
      { title: '【方丈的日常】竞技场12胜！亡灵大军 生生不息', bv: 'BV1Q3WQ6FEDb', by: '谷神未死', date: '2026-11-11' },
      { title: '方丈：我在“奥妮克希亚绷住挑战”中坚持了12秒', bv: 'BV1iQWy6UEe8', by: '谷神未死', date: '2026-11-11' },
      { title: '【wtybill】方丈“笑而不语”纯享版合集', bv: 'BV1gHWg6GEka', by: '谷神未死', date: '2026-11-10' },
    ],
  },
  {
    group: '集锦与金曲',
    note: '弹幕数据挑出来的爆点，还有写成歌的口头禅。',
    items: [
      { title: '【方丈】方丈昨晚最爆的一场对局记录，逆天龟运！', bv: 'BV17X1EzUEar', by: 'SamSamSam丶', date: '2026-11-26' },
      { title: '【方丈】丈🐢哈🤣哈🤣 十月篇：wtybill十月搞笑片段集锦', bv: 'BV1cfWn6oEvm', by: 'SamSamSam丶', date: '2026-11-08' },
      { title: '【方丈】鲨猪之歌 音乐纯享版', bv: 'BV152W76MEN9', by: 'SamSamSam丶', date: '2026-11-08' },
      { title: '【方丈】猪之歌：来听听方丈怎么骂肥猪的', bv: 'BV11A456DE3s', by: 'SamSamSam丶', date: '2026-11-06' },
      { title: '【WTYBILL】方丈2025最搞笑的片段合集', bv: 'BV1ndkbBdEuY', by: 'SamSamSam丶', date: '2026-01-18' },
    ],
  },
  {
    group: '切片与节目',
    note: '其他作者的单条切片，和有方丈出场的周更节目。',
    items: [
      { title: '【逗鱼时刻】第504期 我就知道会爆的！', bv: 'BV1TakrzDETa', by: '天天卡牌', date: '2026-12-03' },
      { title: '【方丈】野兽霍弗收敌人头，你们应该懂我意思！', bv: 'BV12Esg6TEJe', by: '一斤牙龈切片师', date: '2026-11-17' },
      { title: '【方丈】奥妮克希亚一出！方丈真憋不住了！', bv: 'BV1z5Wj63EeN', by: '一斤牙龈切片师', date: '2026-11-10' },
    ],
  },
];

// 首页“最近值得看”：所有作者的视频按日期排，同一位作者最多出现两条。
export function recent(count: number): Video[] {
  const seen = new Map<string, number>();
  return videos
    .flatMap((g) => g.items)
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((v) => {
      const n = seen.get(v.by) ?? 0;
      seen.set(v.by, n + 1);
      return n < 2;
    })
    .slice(0, count);
}

export type Meme = { term: string; origin: string; reply?: string };

export const memeGroups: { group: string; intro: string; items: Meme[] }[] = [
  {
    group: '名言',
    intro: '直播里说出来、被弹幕记住的话。',
    items: [
      { term: '你们看我吊吗？', reply: '不看，晕针！', origin: '世锦赛冬季预选赛打进八强后接受 Frodan 采访，方丈问能不能用中文对观众说句话，然后说了这句。后来成了《逗鱼时刻》的片头，弹幕的标准回复是“不看，晕针”。' },
      { term: '咪~', reply: '舒服了，晚安', origin: '模仿法师随从「巫师学徒」的英文攻击语音 “Me?”。晚安系列第一句，每次咪完弹幕就刷“舒服了”。' },
      { term: '油腻噶！', reply: '晚安', origin: '模仿圣骑士随从「水文学家」的出场语音 “Eureka!”。晚安系列之一，后来越喊越敷衍，常被弹幕抓包。' },
      { term: 'eng~~', origin: '模仿「莫罗斯」回合结束时的语音，晚安系列之一。这张卡很少见，所以听到算赚到。' },
      { term: '来打我啊~', origin: '用控制卡组解完一波场，或者对面打脸不疼的时候的叫嚣。' },
      { term: '无所吊味', origin: '就是“无所谓”。例：下回合我会爆一张牌，不过无所吊味。' },
      { term: '我要去了~', origin: '最早是玩爆牌任务法，组件没凑齐但下回合就要死，只能强行启动时喊的。后来任何斩杀都能用。' },
      { term: '完了，全TM完了', origin: '自己打错造成无法挽回的后果，或者被对面叫杀翻不了盘的时候。' },
      { term: '口住！', origin: '“住口”倒过来说。屏蔽对手表情、禁言带节奏的弹幕、或者自己打错了希望大家装没看见时用。' },
      { term: '贱人！', origin: '对手右手第一张神抽、或者装作没解牌骗他铺场之后，对对手的亲切称呼。' },
      { term: '吓得我泳帽都掉了', origin: '早期发型很像泳帽，被弹幕调侃。衍生出“打爆泳帽”“修补泳帽”。' },
      { term: '杰尼，自己人！', origin: '「始祖龟预言者」外号杰尼龟，和方丈的外号撞了。它会随机改变法术目标，所以方丈试图和同类沟通。' },
      { term: '谁来狙我~', origin: '某次竞技场用法师抓到六张橙卡，得意地喊谁来狙我，结果三胜出局，上了当周《逗鱼时刻》封面。' },
      { term: '呜呜 / 啊啊', origin: '模仿盗贼随从「闪狐」的入场叫声，和「死灵恶鬼」召唤出的食尸鬼的叫声。' },
      { term: '被针怼了', origin: '“被针对了”。也指被飞刀、奥术射击这类小伤害出其不意地斩杀。' },
      { term: '让他生，让他生', origin: '《九品芝麻官》的台词，场上不断产生衍生物时用。后来被锄宗改成“让他锄”。' },
      { term: '我卜怕！', origin: '面对斩杀威胁时的大将风范，顺便玩了 DOTA 选手 pis 的梗。' },
      { term: '我又赚了！', origin: '方丈从不充值，竞技场再烂的牌也不重选，每多赢一场都要喊一句。' },
      { term: '产房传喜讯！', origin: '酒馆战棋里「小鬼妈妈」每次受击都会召唤一个恶魔，连着生的时候喊。' },
      { term: '也就打打我了！', origin: '战棋输了之后的自我安慰。' },
      { term: '小老哥视频剪得挺好的嘛', origin: '方丈看到观众剪的视频时的夸法。现在每个二创视频的评论区第一排都是这句，“小老弟”“小老哥”也成了直播间的通用称呼。' },
      { term: '你们懂我意思', reply: '懂了懂了', origin: '话说到一半不往下说，搓着手看弹幕。意思全靠观众自己悟。' },
      { term: '元劈', origin: '一张元素牌的效果是“抽一张元素，并将其劈成两半”，方丈把它简称为元劈，念完自己笑了好几分钟停不下来。' },
      { term: '这……诗人啊', origin: '“这是人啊”的谐音。对面打出离谱操作，或者自己的鹦鹉又在捣乱时的感叹。' },
    ],
  },
  {
    group: '外号与黑话',
    intro: '弹幕给方丈起的名字，和直播间里才听得懂的词。',
    items: [
      { term: '方丈', origin: '直播间热闹起来之后弹幕起的外号，本人欣然接受，还经常自黑。' },
      { term: '杰尼龟 / 龟龟', origin: '另一个外号。衍生梗：“杰尼龟三元一只，十元三只”“介龟不卖，听咪三块”。' },
      { term: '水箭龟', origin: '杰尼龟进化到头就是水箭龟。播了十几年，龟龟也该进化了。具体是哪一场直播叫开的，等老观众来补。' },
      { term: '北美精算师 / 失算精', origin: '观众说方丈的本职和精算有关，于是每次算错斩杀、数错伤害，弹幕就刷“北美精算师”，算错得离谱时升级为“失算精”。' },
      { term: '北美烂梗王', reply: '方丈何故发笑', origin: '方丈什么梗都接，一个梗能玩一整晚，观众封他北美烂梗王。后来有的梗不方便说出口了，他就盯着屏幕自己憋笑，新观众问“方丈何故发笑”，老观众答“懂你意思”，于是又多了个称号：北美憋笑王。' },
      { term: '打爆泳帽', reply: '讲出来啊方丈，不然打爆你的泳帽', origin: '方丈的寸头像泳帽，打赢他就叫打爆泳帽。2020年的水友赛干脆叫“打爆泳帽杯”，观众排队来打，没打赢的留言“我们未能击穿菜bill的泳帽”。现在也用来催他把话说完。' },
      { term: '菜bill', origin: '打出下饭操作时的称呼。年底会有人把一整年的菜bill时刻剪成合集，当春晚看。' },
      { term: '阿丈 / 丈神', origin: '亲近一点叫阿丈，打出神操作或者随手十二胜的时候叫丈神。' },
      { term: '师兄', origin: '全针教同门之间的互称。观众互相叫师兄，剪视频的作者也是师兄，“大师兄”则是最早一批剪方丈的人。' },
      { term: '开门', reply: '几点才开门啊', origin: '开播叫开门，没播叫没开门。方丈住在美国，开门时间是北京时间深夜。' },
      { term: '化缘', origin: '方丈从不充值，卡包和金币全靠打出来，观众管这叫化缘。靠对手失误赢下来的对局也算化缘成功。' },
      { term: '龟运', origin: '方丈专属的运气。神抽叫逆天龟运，连着不来牌就是龟运耗尽。' },
      { term: '方丈小心眼', origin: '封人又快又准，于是有了“你玩吧，方丈这人心眼很小的”。其实直播间弹幕环境是出了名的好。' },
      { term: '全针教 / 针细', origin: '方丈打牌很注重细节，弹幕说“细还是方丈细”，从“细”联想到“针”，观众于是自称全针教。' },
      { term: '电竞霍金', origin: '曾经直播十几个小时不离开座位。每次起身弹幕都刷“方丈站起来了！医学界的奇迹！”' },
      { term: '大师兄别骂了', origin: '方丈一离开，弹幕就开始骂他；他一回来，大家立刻改口“某某别骂了”，假装是别人在骂。' },
      { term: '死亡侧脸', origin: '方丈面前有两块屏幕，正脸在打牌，转成侧脸就是在封人。' },
      { term: '尝精阁', origin: '直播间禁言的别称。带节奏的、出题的、刷跳舞表情的都进去过。' },
      { term: '巴德里亚尔', origin: '方丈养的鹦鹉，本名囡囡。炉石里有只鹦鹉叫巴德里亚尔，观众就这么叫了。' },
      { term: '今 日 不 播', origin: '方丈喜欢把直播间标题打成带空格的字。' },
      { term: '锄大地 / 比尔盖祠', origin: '播《堡垒之夜》的时期。用锄头拆资源叫锄地，搭房子搭得快所以叫比尔盖祠。' },
      { term: '北美锁王', origin: '战棋里买不起某个棋子时特别喜欢锁住商店，哪怕弹幕都觉得没必要。' },
      { term: '我贴鱼bill', origin: '战棋里想把磁力模组贴到鱼人身上，结合 ID 里的 wty 得名。wty 还被解读成我头硬、我躺赢、温太医。' },
    ],
  },
  {
    group: '宗派',
    intro: '仿《笑傲江湖》的剑宗气宗：想看方丈玩什么，就自称什么宗。口号是“某宗已死，某宗当立”。',
    items: [
      { term: '炉宗', origin: '看炉石传说的观众，最大的宗派。' },
      { term: '竞宗', origin: '炉宗的一支，专看竞技场。' },
      { term: '棋宗', origin: '2019年酒馆战棋上线后崛起，现在的主流。' },
      { term: '锄宗', origin: '看《堡垒之夜》的观众。方丈不再锄地之后，锄宗亡了。' },
      { term: '鸽宗', origin: '希望方丈今天不播的观众，一般是来捣乱的。' },
      { term: '盗宗', origin: '方丈转播海外炉石比赛时的观众。' },
      { term: '题宗', origin: '给方丈的操作出题的观众，已被集体禁言。' },
      { term: '际霸宗', origin: '看方丈玩《星际争霸》重制版的观众，取“际霸”二字显得霸气。' },
      { term: '糖宗', origin: '《糖果缤纷乐》和炉石联动送卡包那阵子冒出来的宗派。' },
      { term: '其他', origin: '肥宗、VR宗、雷宗、乐宗、宝宗、舞宗、球宗、杀宗、套宗，各有各的来历。' },
    ],
  },
];

// 首页弹幕墙上飘的句子，都是直播间和评论区里真有人刷的。
export const danmaku = [
  '不看，晕针！', '舒服了', '晚安', '大师兄别骂了', '细还是方丈细', '几点才开门啊',
  '方丈站起来了！医学界的奇迹！', '北美精算师', '失算精', '菜bill', '逆天龟运', '师兄们好',
  '风怒晕针', '小老哥视频剪得挺好的嘛', '口住！', '我又赚了！', '炉宗当立', '今 日 不 播',
  '听不见你的笑我怎么睡得着', '介龟不卖，听咪三块', '这诗人啊', '化缘成功', '懂了懂了', '丈神！',
  '北美烂梗王', '打爆你的泳帽', '方丈何故发笑', '懂你意思',
];

// 首页贴纸墙：外号 -> 梗百科里对应的词条名。
export const stickers: { text: string; term: string }[] = [
  { text: '方丈', term: '方丈' },
  { text: '杰尼龟', term: '杰尼龟 / 龟龟' },
  { text: '水箭龟', term: '水箭龟' },
  { text: '北美精算师', term: '北美精算师 / 失算精' },
  { text: '电竞霍金', term: '电竞霍金' },
  { text: '北美烂梗王', term: '北美烂梗王' },
  { text: '菜bill', term: '菜bill' },
  { text: '打爆泳帽', term: '打爆泳帽' },
  { text: '丈神', term: '阿丈 / 丈神' },
  { text: '北美锁王', term: '北美锁王' },
  { text: '全针教主', term: '全针教 / 针细' },
  { text: '比尔盖祠', term: '锄大地 / 比尔盖祠' },
  { text: '我贴鱼bill', term: '我贴鱼bill' },
];

export const allMemes = () => memeGroups.flatMap((g) => g.items);
export const memeId = (term: string) => 'm' + allMemes().findIndex((m) => m.term === term);

export const memeSources = [
  { name: '萌娘百科「Wtybill」条目', url: 'https://moegirl.uk/index.php?title=Wtybill&variant=zh' },
  { name: '炉石传说中文维基「Wtybill」', url: 'https://hearthstone.huijiwiki.com/wiki/Wtybill' },
];

export const bv = (id: string) => `https://www.bilibili.com/video/${id}/`;
export const space = (uid: string) => `https://space.bilibili.com/${uid}`;
