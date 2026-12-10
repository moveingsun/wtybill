// Cloudflare Worker：先处理裸域跳转和 /api/live，其余交给静态资源。
// GET /api/live
// 返回 { douyu: { live, title }, twitch: { live } }，live 为 null 表示查不到。

const UA = 'Mozilla/5.0 (compatible; wtybill-fan-site)';

async function getDouyu() {
  try {
    const res = await fetch('https://www.douyu.com/betard/57321', { headers: { 'user-agent': UA } });
    const { room } = await res.json();
    // show_status：1 开播，2 未开播；videoLoop 为 1 时是在轮播录像
    return { live: room.show_status === 1 && room.videoLoop !== 1, title: room.room_name ?? '' };
  } catch {
    return { live: null };
  }
}

async function getTwitch() {
  try {
    const res = await fetch('https://decapi.me/twitch/uptime/wtybill', { headers: { 'user-agent': UA } });
    const text = (await res.text()).trim();
    if (!res.ok || !text) return { live: null };
    if (/offline/i.test(text)) return { live: false };
    if (/\d+\s*(second|minute|hour|day)/i.test(text)) return { live: true };
    return { live: null };
  } catch {
    return { live: null };
  }
}

async function live() {
  const [douyu, twitch] = await Promise.all([getDouyu(), getTwitch()]);
  return new Response(JSON.stringify({ douyu, twitch }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=60',
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'wtybill.com') {
      url.hostname = 'www.wtybill.com';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/live') return live();
    return env.ASSETS.fetch(request);
  },
};
