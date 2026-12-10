import './style.css';
import { links, creators, videos, featured, memeGroups, memeSources, checkedOn, bv, space } from './data';
import type { Meme } from './data';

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
  <p>${ext(links.douyu, '斗鱼 57321')}${ext(links.twitch, 'Twitch')}${ext(links.bilibili, 'B站 炉石-bill')}</p>
</footer>`;

const memeCard = (m: Meme) => `
  <article class="meme">
    <h3>${m.term}</h3>
    ${m.reply ? `<p class="danmaku-reply">弹幕：${m.reply}</p>` : ''}
    <p>${m.origin}</p>
  </article>`;

const videoRow = (v: { title: string; bv: string; by: string; date: string }) => `
  <li>
    ${ext(bv(v.bv), v.title, 'video-title')}
    <span class="video-meta">${v.by}，${v.date}</span>
  </li>`;

function home() {
  const all = memeGroups[0].items;
  const today = Math.floor(Date.now() / 86400000) % all.length;
  return `
  <section class="hero">
    <div class="plaque" aria-hidden="true"><span>全</span><span>针</span><span>教</span></div>
    <div class="hero-main">
      <h1>你们看我吊吗？</h1>
      <p class="danmaku" aria-label="弹幕回复"><span>不看，晕针！</span><span>不看，晕针！</span><span>风怒晕针</span><span>不看，晕针！</span></p>
      <p class="lede">炉石主播 wtybill 的观众站。人称方丈，也叫杰尼龟。北京时间深夜开播，主打竞技场和酒馆战棋。</p>
      <div class="live" id="live">
        ${liveRow('douyu', '斗鱼', '房间号 57321', links.douyu)}
        ${liveRow('twitch', 'Twitch', '中英双语同步', links.twitch)}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="band-head">
      <h2>今日一梗</h2>
      <button type="button" id="next-meme">换一条</button>
    </div>
    <div id="daily" data-i="${today}">${memeCard(all[today])}</div>
    <p class="more"><a href="/memes.html">翻开梗百科</a></p>
  </section>

  <section class="band">
    <div class="band-head"><h2>最近值得看</h2></div>
    <ul class="video-list">${[...videos[0].items.slice(0, 2), ...videos[1].items.slice(0, 2)].map(videoRow).join('')}</ul>
    <p class="more"><a href="/videos.html">全部视频</a></p>
  </section>

  <section class="band">
    <div class="band-head"><h2>是谁在剪方丈</h2></div>
    <ul class="creator-strip">
      ${creators.map((c) => `<li><a href="/creators.html#u${c.uid}"><strong>${c.name}</strong><span>${c.kind}</span></a></li>`).join('')}
    </ul>
  </section>`;
}

function liveRow(id: string, name: string, sub: string, href: string) {
  return `
  <a class="live-row" data-platform="${id}" data-state="checking" href="${href}" target="_blank" rel="noopener">
    <span class="lamp" aria-hidden="true"></span>
    <span class="live-name">${name}<small>${sub}</small></span>
    <span class="live-state">正在查看</span>
  </a>`;
}

async function loadLive() {
  const set = (id: string, state: string, text: string) => {
    const row = document.querySelector<HTMLElement>(`[data-platform="${id}"]`);
    if (!row) return;
    row.dataset.state = state;
    row.querySelector('.live-state')!.textContent = text;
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
    if (!s || s.live === null) set(id, 'unknown', '查不到状态，点进去看看');
    else if (s.live) set(id, 'on', s.title ? `直播中：${s.title}` : '直播中');
    else set(id, 'off', '未开播');
  }
}

function videosPage() {
  const replay = creators.filter((c) => c.kind === '每日完整回放');
  const sam = creators.find((c) => c.uid === '2988322')!;
  return `
  <section class="page-head">
    <h1>视频</h1>
    <p>都是观众剪的、录的。点标题去B站看原视频，记得给作者三连。</p>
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
  <section class="band">
    <div class="band-head"><h2>集锦与金曲</h2><p>${sam.about}</p></div>
    <p>${sam.works.map((w) => w.title).join('、')}都在 ${ext(space(sam.uid) + '/upload/video', sam.name + ' 的投稿页')}。</p>
  </section>
  <section class="band">
    <div class="band-head"><h2>直播回放</h2><p>每天更新，所以这里只放入口。</p></div>
    <ul class="video-list">
      ${replay.map((c) => `<li>${ext(space(c.uid) + '/upload/video', c.name + ' 的投稿页', 'video-title')}<span class="video-meta">${c.about}</span></li>`).join('')}
      <li>${ext(links.douyu, '斗鱼直播间的回放', 'video-title')}<span class="video-meta">斗鱼自带的官方回放，按场次分段。</span></li>
    </ul>
  </section>`;
}

function creatorsPage() {
  return `
  <section class="page-head">
    <h1>二创作者</h1>
    <p>方丈下播之后，是这些人让直播间的笑声留了下来。粉丝数核对于 ${checkedOn}。</p>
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
  return `
  <section class="page-head">
    <h1>梗百科</h1>
    <p>新来的师兄先看这里，弹幕就都看得懂了。</p>
    <nav class="jump" aria-label="分类">${memeGroups.map((g, i) => `<a href="#g${i}">${g.group}</a>`).join('')}</nav>
  </section>
  ${memeGroups
    .map(
      (g, i) => `
  <section class="band" id="g${i}">
    <div class="band-head"><h2>${g.group}</h2><p>${g.intro}</p></div>
    <div class="meme-grid">${g.items.map(memeCard).join('')}</div>
  </section>`,
    )
    .join('')}
  <section class="band sources">
    <p>出处整理自 ${memeSources.map((s) => ext(s.url, s.name)).join(' 和 ')}，文字经过改写和删减。萌娘百科内容以 CC BY-NC-SA 4.0 授权，本页同样以该协议分享。</p>
  </section>`;
}

function aboutPage() {
  return `
  <section class="page-head">
    <h1>关于</h1>
  </section>
  <section class="band prose">
    <h2>方丈是谁</h2>
    <p>wtybill，炉石传说主播和解说，从内测玩到现在。观众叫他方丈、杰尼龟、比尔。他在斗鱼播了十多年，现在斗鱼和 Twitch 同步直播。</p>
    <p>他打牌以细著称，早年以术士和任务法闻名，拿过 Esports Superstars 的冠军，也打进过世锦赛美洲区冬季赛八强。这两年主要打竞技场和酒馆战棋。</p>
    <h2>什么时候播</h2>
    <p>他人在美国，所以开播时间是北京时间深夜到第二天上午。睡前看一会儿，或者早上上班路上看，都赶得上。</p>
    <h2>去哪里看</h2>
    <ul class="plain">
      <li>${ext(links.douyu, '斗鱼直播间 57321')}，主直播间，弹幕都在这里。</li>
      <li>${ext(links.twitch, 'Twitch：wtybill')}，中英双语同步直播。</li>
      <li>${ext(links.bilibili, 'B站：炉石-bill')}，和剪辑作者联合投稿的账号，没有官方认证标识。</li>
    </ul>
    <h2>关于这个站</h2>
    <p>这是观众做的站，方丈本人知道，但它不是官方网站，也不代表他或任何平台。站里不放他的真实姓名和家人信息。内容有错或者想撤下自己的视频链接，请到 ${ext('https://github.com/moveingsun/wtybill/issues', 'GitHub 提 issue')}。</p>
  </section>`;
}

const notFound = () => `
  <section class="page-head">
    <h1>这一页被鸽了</h1>
    <p>地址可能打错了，或者这一页已经搬走。</p>
    <p><a href="/">回到首页</a></p>
  </section>`;

const pages: Record<string, () => string> = { notfound: notFound, home, videos: videosPage, creators: creatorsPage, memes: memesPage, about: aboutPage };
app.innerHTML = header + `<main>${(pages[page] ?? home)()}</main>` + footer;

if (page === 'home') {
  loadLive();
  const daily = document.getElementById('daily')!;
  document.getElementById('next-meme')!.addEventListener('click', () => {
    const all = memeGroups[0].items;
    const i = (Number(daily.dataset.i) + 1) % all.length;
    daily.dataset.i = String(i);
    daily.innerHTML = memeCard(all[i]);
  });
}
