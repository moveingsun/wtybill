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
  <p>粉丝自己做的小站，不是方丈本人的官网，也不代表任何平台。视频版权都归原作者，点开会直接跳到原视频。</p>
  <p>${ext(links.douyu, '斗鱼 57321')}${ext(links.yuba, '斗鱼鱼吧')}${ext(links.twitch, 'Twitch')}${ext(links.bilibili, 'B站 炉石-bill')}</p>
</footer>`;

// 原创简笔画：寸头、西装领带，加一副外角上挑的尖角墨镜。不是照片，也不是任何人的作品截图。
const face = `
<svg viewBox="0 0 220 210" role="img" aria-label="戴着尖角墨镜、穿西装的方丈简笔画">
  <path d="M22 210 Q110 140 198 210Z" fill="#2c3550"/>
  <path d="M90 176 L110 210 L130 176Z" fill="#f8fcfd"/>
  <path d="M105 184 H115 L118 210 H102Z" fill="#0b1222"/>
  <circle cx="46" cy="110" r="15" fill="#e9bd92"/><circle cx="174" cy="110" r="15" fill="#e9bd92"/>
  <ellipse cx="110" cy="106" rx="64" ry="72" fill="#f2cda6"/>
  <path d="M47 96 Q46 30 110 30 Q174 30 173 96 Q142 66 110 66 Q78 66 47 96Z" fill="#2a2f3d"/>
  <path d="M95 160 Q110 164 125 160" fill="none" stroke="#8a4230" stroke-width="5" stroke-linecap="round"/>
  <g class="shades">
    <clipPath id="visor"><path d="M20 70 L103 95 Q103 124 79 127 Q55 128 40 104Z M200 70 L117 95 Q117 124 141 127 Q165 128 180 104Z"/></clipPath>
    <path d="M102 98 Q110 92 118 98" fill="none" stroke="#0b1222" stroke-width="5" stroke-linecap="round"/>
    <path d="M20 70 L103 95 Q103 124 79 127 Q55 128 40 104Z M200 70 L117 95 Q117 124 141 127 Q165 128 180 104Z" fill="#0b1222" stroke="#f8fcfd" stroke-width="2.5" stroke-linejoin="miter"/>
    <g clip-path="url(#visor)" stroke="#fff" stroke-linecap="round" opacity=".55">
      <path d="M46 88 L90 101 M174 88 L130 101" stroke-width="4"/>
    </g>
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
    <span class="door-state">敲门中…</span>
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
        <p class="lede">炉石主播 wtybill 的粉丝站。人称方丈，又名杰尼龟。人在美国，北京时间深夜开门，主玩竞技场和酒馆战棋。</p>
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
    <h2>他都有哪些外号</h2>
    <p>播了十几年，外号攒了一整面墙。点一张看看来历。</p>
    <ul class="sticker-wall">
      ${stickers.map((s, i) => `<li><a class="sticker" data-tone="${i % 5}" style="--r:${tilt[i % tilt.length]}deg" href="/memes.html#${memeId(s.term)}">${s.text}</a></li>`).join('')}
    </ul>
  </section>

  <section class="band split">
    <div>
      <div class="band-head"><h2>最近值得一看</h2></div>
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
    <h2>除了直播间，还能去哪逛</h2>
    <ul>
      <li>${ext(links.yuba, '斗鱼鱼吧')}<span>3.8万水友的留言板。问卡组、问插件、问几点开门，都来这儿。</span></li>
      <li>${ext(links.douyuReplay, '斗鱼官方回放')}<span>斗鱼自带的录播，按场次分段，还带看点标记。</span></li>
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
    <p>都是水友剪的、录的。点标题就能去B站看原视频，记得给师兄一键三连。</p>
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
    <p>录播每天都在更新，这里只放入口。</p>
    <ul>
      ${replay.map((c) => `<li>${ext(space(c.uid) + '/upload/video', c.name + ' 的投稿页')}<span>${c.about}</span></li>`).join('')}
      <li>${ext(links.douyuReplay, '斗鱼官方回放')}<span>斗鱼自带的录播，按场次分段。</span></li>
    </ul>
  </section>`;
}

function creatorsPage() {
  return `
  <section class="page-head">
    <h1>二创作者</h1>
    <p>方丈下播之后，多亏这些师兄把直播间的笑声留了下来。粉丝数截至 ${checkedOn}。</p>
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
    <p>你也在做方丈的二创，或者发现漏了哪位师兄？本站源码是公开的，欢迎到 ${ext('https://github.com/moveingsun/wtybill', 'GitHub')} 提个 issue。</p>
  </section>`;
}

function memesPage() {
  let n = 0;
  return `
  <section class="page-head">
    <h1>梗百科</h1>
    <p>新来的师兄先看这里，看完弹幕就都能看懂了。目前收录 ${allMemes().length} 条。</p>
    <div class="meme-tools">
      <label for="meme-search">搜个梗</label>
      <input id="meme-search" type="search" placeholder="比如：咪、晕针、精算师" autocomplete="off" />
      <button type="button" id="meme-random">随机来一条</button>
    </div>
    <nav class="jump" aria-label="分类">${memeGroups.map((g, i) => `<a href="#g${i}">${g.group}</a>`).join('')}</nav>
    <p id="meme-empty" hidden>没搜到。换个词试试，也可能是这条梗还没人写。</p>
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
    <p>出处整理自 ${memeSources.map((s) => ext(s.url, s.name)).join(' 和 ')}，还参考了B站二创评论区和斗鱼鱼吧里水友的说法，文字有改写和删减。萌娘百科的内容采用 CC BY-NC-SA 4.0 协议授权，本页也按同一协议共享。只收方丈自己的梗，拿别的主播开涮的不收。</p>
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
    <p>wtybill，炉石传说主播兼解说，从内测一路玩到现在。水友叫他方丈、杰尼龟、比尔。他在斗鱼播了十多年，关注 130 万，现在斗鱼和 Twitch 同步直播。</p>
    <p>他打牌是出了名的细，早年以术士和任务法出名，拿过 Esports Superstars 冠军，也打进过世锦赛美洲区冬季赛八强。这两年主要打竞技场和酒馆战棋。</p>
    <p>大家喜欢他的理由很简单：别的主播像在上班，他是真喜欢打牌，一张卡的语音都能乐上半天。</p>
    <h2>什么时候播</h2>
    <p>他人在美国，开播时间是北京时间深夜到第二天上午。睡前看一会儿，或者早上通勤路上看，都赶得上。</p>
    <h2>去哪里看</h2>
    <ul class="plain">
      <li>${ext(links.douyu, '斗鱼直播间 57321')}，主直播间，弹幕都在这里。</li>
      <li>${ext(links.yuba, '斗鱼鱼吧')}，水友的留言板，方丈本人是吧主。</li>
      <li>${ext(links.twitch, 'Twitch：wtybill')}，中英双语同步直播。</li>
      <li>${ext(links.bilibili, 'B站：炉石-bill')}，和剪辑作者联合投稿的账号，没有官方认证标识。</li>
    </ul>
    <h2>关于这个站</h2>
    <p>这是粉丝做的站，方丈本人知道，但不是官方网站，也不代表他本人或任何平台。站里不放他的真实姓名和家人信息，首页的墨镜头像是本站自己画的简笔画。发现内容有误，或者想撤下自己的视频链接，请到 ${ext('https://github.com/moveingsun/wtybill/issues', 'GitHub 提 issue')}。</p>
  </section>`;
}

const notFound = () => `
  <section class="page-head">
    <h1>这一页被鸽了</h1>
    <p>地址可能输错了，也可能这一页已经搬走了。</p>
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
