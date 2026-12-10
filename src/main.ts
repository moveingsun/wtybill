import './style.css';
import {
  links, creators, videos, featured, recent, memeGroups, memeSources, checkedOn,
  danmaku, stickers, allMemes, memeId, bv, space,
} from './data';
import type { Meme, Video } from './data';

const page = document.body.dataset.page ?? 'home';
const app = document.getElementById('app')!;

const nav = [
  ['home', '首页', '/'],
  ['videos', '视频', '/videos.html'],
  ['creators', '二创作者', '/creators.html'],
  ['memes', '梗百科', '/memes.html'],
  ['about', '关于', '/about.html'],
];

const ext = (href: string, text: string, cls = '') =>
  `<a href="${href}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ''}>${text}</a>`;

const header = `
<header class="site-head">
  <a class="seal" href="/" aria-label="回到首页">针</a>
  <nav aria-label="主导航">
    ${nav.map(([id, label, href]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
  </nav>
</header>`;

const footer = `
<footer class="site-foot">
  <p>这是观众自己做的站，不是 wtybill 本人或任何平台的官方网站。视频版权归各位作者，点击都会跳到原视频。</p>
  <p>${ext(links.douyu, '斗鱼 57321')}${ext(links.yuba, '斗鱼鱼吧')}${ext(links.twitch, 'Twitch')}${ext(links.bilibili, 'B站 炉石-bill')}</p>
</footer>`;

// 原创简笔画：寸头、超大墨镜、肩上一只鹦鹉。不是照片，也不是任何人的作品截图。
const face = `
<svg viewBox="0 0 220 210" role="img" aria-label="戴着超大墨镜的方丈简笔画">
  <path d="M24 210 Q110 138 196 210Z" fill="#3f93b8"/>
  <circle cx="46" cy="110" r="15" fill="#e9bd92"/><circle cx="174" cy="110" r="15" fill="#e9bd92"/>
  <ellipse cx="110" cy="106" rx="64" ry="72" fill="#f2cda6"/>
  <path d="M47 96 Q46 30 110 30 Q174 30 173 96 Q142 66 110 66 Q78 66 47 96Z" fill="#2a2f3d"/>
  <path d="M82 160 Q110 180 138 158" fill="none" stroke="#8a4230" stroke-width="6" stroke-linecap="round"/>
  <g class="shades">
    <path d="M12 92 H208" stroke="#0b1222" stroke-width="7" stroke-linecap="round"/>
    <rect x="14" y="84" width="88" height="58" rx="20" fill="#0b1222"/>
    <rect x="118" y="84" width="88" height="58" rx="20" fill="#0b1222"/>
    <path d="M30 128 L62 94 M44 132 L70 104 M134 128 L166 94 M148 132 L174 104" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".28"/>
  </g>
  <g class="parrot">
    <ellipse cx="190" cy="166" rx="15" ry="20" fill="#58b04a"/>
    <circle cx="186" cy="146" r="12" fill="#6cc25c"/>
    <path d="M176 146 L164 150 L177 154Z" fill="#f0a030"/>
    <circle cx="184" cy="143" r="2.6" fill="#16233b"/>
  </g>
</svg>`;

const memeCard = (m: Meme, id = '') => `
  <article class="meme"${id ? ` id="${id}"` : ''}>
    <h3>${m.term}</h3>
    ${m.reply ? `<p class="danmaku-reply">弹幕：${m.reply}</p>` : ''}
    <p>${m.origin}</p>
  </article>`;

const videoRow = (v: Video) => {
  const [, mo, d] = v.date.split('-');
  return `
  <li>
    <time datetime="${v.date}"><b>${Number(mo)}/${Number(d)}</b>${v.date.slice(0, 4)}</time>
    <div>${ext(bv(v.bv), v.title, 'video-title')}<span class="video-meta">${v.by}</span></div>
  </li>`;
};

function lane(items: string[], i: number) {
  const row = items.map((t) => `<span>${t}</span>`).join('');
  return `<div class="lane" style="--dur:${52 + i * 9}s"${i % 2 ? ' data-rev' : ''}><div class="lane-track">${row}${row}</div></div>`;
}

function doorRow(id: string, name: string, sub: string, href: string) {
  return `
  <a class="door" data-platform="${id}" data-state="checking" href="${href}" target="_blank" rel="noopener">
    <span class="lamp" aria-hidden="true"></span>
    <span class="door-name">${name}<small>${sub}</small></span>
    <span class="door-state">正在敲门</span>
  </a>`;
}

function home() {
  const q = Math.ceil(danmaku.length / 4);
  const lanes = [0, 1, 2, 3].map((i) => lane(danmaku.slice(i * q, i * q + q), i));
  const tilt = [-4, 3, -2, 5, -5, 2, 4, -3, 3, -4, 2];
  return `
  <section class="stage" id="stage">
    <div class="lanes" aria-hidden="true">${lanes.slice(0, 2).join('')}</div>
    <div class="stage-core">
      <div class="oracle">
        <button type="button" class="face" id="poke" aria-label="戳一下方丈，换一条梗">${face}</button>
        <div class="bubble" aria-live="polite">
          <h2>今日一梗</h2>
          <div id="daily"></div>
          <p class="bubble-actions"><button type="button" id="next-meme">换一条</button><a href="/memes.html" id="daily-link">去梗百科看这条</a></p>
        </div>
      </div>
      <div class="doorway">
        <h1>方丈今晚开门吗？</h1>
        <p class="lede">炉石主播 wtybill 的观众站。人称方丈，也叫杰尼龟。他人在美国，北京时间深夜开门，主打竞技场和酒馆战棋。</p>
        <div class="doors">
          ${doorRow('douyu', '斗鱼', '房间号 57321', links.douyu)}
          ${doorRow('twitch', 'Twitch', '中英双语同步', links.twitch)}
        </div>
      </div>
    </div>
    <div class="lanes" aria-hidden="true">${lanes.slice(2).join('')}</div>
    <button type="button" class="dm-toggle" id="dm-toggle" aria-pressed="false">关弹幕</button>
  </section>

  <section class="names">
    <h2>他都叫什么</h2>
    <p>播了十几年，外号攒了一墙。点一张看来历。</p>
    <ul class="sticker-wall">
      ${stickers.map((s, i) => `<li><a class="sticker" data-tone="${i % 5}" style="--r:${tilt[i % tilt.length]}deg" href="/memes.html#${memeId(s.term)}">${s.text}</a></li>`).join('')}
    </ul>
  </section>

  <section class="band split">
    <div>
      <div class="band-head"><h2>最近值得看</h2></div>
      <ul class="video-list">${recent(7).map(videoRow).join('')}</ul>
      <p class="more"><a href="/videos.html">全部视频</a></p>
    </div>
    <aside>
      <h2>是谁在剪方丈</h2>
      <p>全针教里，剪视频的都叫师兄。</p>
      <ul class="creator-strip">
        ${creators.map((c) => `<li><a href="/creators.html#u${c.uid}"><strong>${c.name}</strong><span>${c.kind}</span></a></li>`).join('')}
      </ul>
    </aside>
  </section>

  <section class="band gates">
    <h2>去直播间外面逛逛</h2>
    <ul>
      <li>${ext(links.yuba, '斗鱼鱼吧')}<span>3.8万人的留言板。问卡组、问插件、问几点开门，都在这里。</span></li>
      <li>${ext(links.douyuReplay, '斗鱼官方回放')}<span>斗鱼自带的录像，按场次分段，还带看点标记。</span></li>
      <li>${ext(links.bilibili, 'B站 炉石-bill')}<span>和剪辑师兄联合投稿的账号。</span></li>
    </ul>
  </section>`;
}

function showMeme(i: number) {
  const all = allMemes();
  const daily = document.getElementById('daily')!;
  daily.dataset.i = String(i);
  daily.innerHTML = memeCard(all[i]);
  (document.getElementById('daily-link') as HTMLAnchorElement).href = `/memes.html#m${i}`;
}

function randomMeme() {
  const all = allMemes();
  const current = Number(document.getElementById('daily')!.dataset.i ?? -1);
  let i = Math.floor(Math.random() * all.length);
  if (i === current) i = (i + 1) % all.length;
  showMeme(i);
}

async function loadLive() {
  const set = (id: string, state: string, text: string) => {
    const row = document.querySelector<HTMLElement>(`[data-platform="${id}"]`);
    if (!row) return;
    row.dataset.state = state;
    row.querySelector('.door-state')!.textContent = text;
  };
  let data: Record<string, { live: boolean | null; title?: string }> = {};
  try {
    const res = await fetch('/api/live');
    if (res.ok && res.headers.get('content-type')?.includes('json')) data = await res.json();
  } catch {
    /* 查不到就显示未知 */
  }
  for (const id of ['douyu', 'twitch']) {
    const s = data[id];
    if (!s || s.live === null) set(id, 'unknown', '敲门没人应，点进去看看');
    else if (s.live) set(id, 'on', s.title ? `开门了：${s.title}` : '开门了');
    else set(id, 'off', '还没开门');
  }
}

function videosPage() {
  const replay = creators.filter((c) => c.kind === '每日完整回放');
  return `
  <section class="page-head">
    <h1>视频</h1>
    <p>都是观众剪的、录的。点标题去B站看原视频，记得给师兄三连。</p>
  </section>
  <section class="band">
    <div class="band-head"><h2>先看这个</h2></div>
    <div class="player">
      <iframe src="https://player.bilibili.com/player.html?bvid=${featured.bv}&autoplay=0" title="${featured.title}" loading="lazy" allowfullscreen referrerpolicy="no-referrer"></iframe>
    </div>
    <p class="video-meta">${featured.title}，${featured.by}，${featured.date}</p>
  </section>
  ${videos
    .map(
      (g) => `
  <section class="band">
    <div class="band-head"><h2>${g.group}</h2><p>${g.note}</p></div>
    <ul class="video-list">${g.items.map(videoRow).join('')}</ul>
  </section>`,
    )
    .join('')}
  <section class="band gates">
    <h2>直播回放</h2>
    <p>每天更新，所以这里只放入口。</p>
    <ul>
      ${replay.map((c) => `<li>${ext(space(c.uid) + '/upload/video', c.name + ' 的投稿页')}<span>${c.about}</span></li>`).join('')}
      <li>${ext(links.douyuReplay, '斗鱼官方回放')}<span>斗鱼自带的录像，按场次分段。</span></li>
    </ul>
  </section>`;
}

function creatorsPage() {
  return `
  <section class="page-head">
    <h1>二创作者</h1>
    <p>方丈下播之后，是这些师兄让直播间的笑声留了下来。粉丝数核对于 ${checkedOn}。</p>
  </section>
  <section class="creator-list">
    ${creators
      .map(
        (c) => `
    <article class="creator" id="u${c.uid}">
      <header>
        <h2>${c.name}</h2>
        <p class="creator-kind">${c.kind}</p>
      </header>
      <p>${c.about}</p>
      <dl>
        <div><dt>粉丝</dt><dd>${c.fans}</dd></div>
        <div><dt>代表作</dt><dd>${c.works.map((w) => (w.bv ? ext(bv(w.bv), w.title) : w.title)).join('<br>')}</dd></div>
      </dl>
      <p>${ext(space(c.uid), '去 TA 的B站主页')}</p>
    </article>`,
      )
      .join('')}
  </section>
  <section class="band">
    <p>你也在做方丈的视频，或者发现漏了谁？这个站的源码是公开的，欢迎到 ${ext('https://github.com/moveingsun/wtybill', 'GitHub')} 提一条。</p>
  </section>`;
}

function memesPage() {
  let n = 0;
  return `
  <section class="page-head">
    <h1>梗百科</h1>
    <p>新来的师兄先看这里，弹幕就都看得懂了。现在收了 ${allMemes().length} 条。</p>
    <div class="meme-tools">
      <label for="meme-search">搜一个梗</label>
      <input id="meme-search" type="search" placeholder="比如：咪、晕针、精算师" autocomplete="off" />
      <button type="button" id="meme-random">随机翻一条</button>
    </div>
    <nav class="jump" aria-label="分类">${memeGroups.map((g, i) => `<a href="#g${i}">${g.group}</a>`).join('')}</nav>
    <p id="meme-empty" hidden>没搜到。换个词试试，或者这条梗还没人写。</p>
  </section>
  ${memeGroups
    .map(
      (g, i) => `
  <section class="band meme-group" id="g${i}">
    <div class="band-head"><h2>${g.group}</h2><p>${g.intro}</p></div>
    <div class="meme-grid">${g.items.map((m) => memeCard(m, 'm' + n++)).join('')}</div>
  </section>`,
    )
    .join('')}
  <section class="band sources">
    <p>出处整理自 ${memeSources.map((s) => ext(s.url, s.name)).join(' 和 ')}，以及B站二创视频评论区和斗鱼鱼吧里观众的说法，文字经过改写和删减。萌娘百科内容以 CC BY-NC-SA 4.0 授权，本页同样以该协议分享。只收方丈自己的梗，不收拿别的主播开涮的。</p>
  </section>`;
}

function memesBehavior() {
  const input = document.getElementById('meme-search') as HTMLInputElement;
  const empty = document.getElementById('meme-empty')!;
  input.addEventListener('input', () => {
    const k = input.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll<HTMLElement>('.meme-group').forEach((g) => {
      let inGroup = 0;
      g.querySelectorAll<HTMLElement>('.meme').forEach((c) => {
        const hit = !k || c.textContent!.toLowerCase().includes(k);
        c.hidden = !hit;
        if (hit) inGroup++;
      });
      g.hidden = inGroup === 0;
      shown += inGroup;
    });
    empty.hidden = shown > 0;
  });
  document.getElementById('meme-random')!.addEventListener('click', () => {
    input.value = '';
    input.dispatchEvent(new Event('input'));
    const i = Math.floor(Math.random() * allMemes().length);
    location.hash = '';
    location.hash = 'm' + i;
  });
}

function aboutPage() {
  return `
  <section class="page-head">
    <h1>关于</h1>
  </section>
  <section class="band prose">
    <h2>方丈是谁</h2>
    <p>wtybill，炉石传说主播和解说，从内测玩到现在。观众叫他方丈、杰尼龟、比尔。他在斗鱼播了十多年，斗鱼关注 130 万，现在斗鱼和 Twitch 同步直播。</p>
    <p>他打牌以细著称，早年以术士和任务法闻名，拿过 Esports Superstars 的冠军，也打进过世锦赛美洲区冬季赛八强。这两年主要打竞技场和酒馆战棋。</p>
    <p>观众喜欢他的理由很简单：别的主播像在上班，他是真的爱打牌，一张卡的语音都能乐半天。</p>
    <h2>什么时候播</h2>
    <p>他人在美国，所以开播时间是北京时间深夜到第二天上午。睡前看一会儿，或者早上上班路上看，都赶得上。</p>
    <h2>去哪里看</h2>
    <ul class="plain">
      <li>${ext(links.douyu, '斗鱼直播间 57321')}，主直播间，弹幕都在这里。</li>
      <li>${ext(links.yuba, '斗鱼鱼吧')}，观众的留言板，方丈本人是吧主。</li>
      <li>${ext(links.twitch, 'Twitch：wtybill')}，中英双语同步直播。</li>
      <li>${ext(links.bilibili, 'B站：炉石-bill')}，和剪辑作者联合投稿的账号，没有官方认证标识。</li>
    </ul>
    <h2>关于这个站</h2>
    <p>这是观众做的站，方丈本人知道，但它不是官方网站，也不代表他或任何平台。站里不放他的真实姓名和家人信息，首页的墨镜头像是本站自己画的简笔画。内容有错或者想撤下自己的视频链接，请到 ${ext('https://github.com/moveingsun/wtybill/issues', 'GitHub 提 issue')}。</p>
  </section>`;
}

const notFound = () => `
  <section class="page-head">
    <h1>这一页被鸽了</h1>
    <p>地址可能打错了，或者这一页已经搬走。</p>
    <p><a href="/">回到首页</a></p>
  </section>`;

const pages: Record<string, () => string> = {
  notfound: notFound, home, videos: videosPage, creators: creatorsPage, memes: memesPage, about: aboutPage,
};
app.innerHTML = header + `<main>${(pages[page] ?? home)()}</main>` + footer;

if (page === 'home') {
  loadLive();
  randomMeme();
  const poke = document.getElementById('poke')!;
  const next = () => {
    randomMeme();
    poke.classList.remove('poked');
    void poke.offsetWidth;
    poke.classList.add('poked');
  };
  poke.addEventListener('click', next);
  document.getElementById('next-meme')!.addEventListener('click', next);
  const toggle = document.getElementById('dm-toggle')!;
  toggle.addEventListener('click', () => {
    const off = document.getElementById('stage')!.classList.toggle('dm-off');
    toggle.setAttribute('aria-pressed', String(off));
    toggle.textContent = off ? '开弹幕' : '关弹幕';
  });
}

if (page === 'memes') {
  memesBehavior();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
