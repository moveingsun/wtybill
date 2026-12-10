# wtybill 粉丝站

炉石主播 wtybill（方丈）的中文粉丝站，域名 [www.wtybill.com](https://www.wtybill.com)。这是粉丝做的站，不是官方网站。

## 页面

- 首页：斗鱼和 Twitch 的直播状态、今日一梗、最近值得一看
- 视频、二创作者、梗百科、关于

所有文案、视频和梗都在 `src/data.ts`，改内容只需要改这一个文件。

## 本地开发

```bash
npm install
npm run dev
```

`npm run dev` 只起 Vite，没有 `/api/live`，直播状态会显示“查不到状态”，这是正常现象。

## 部署

站点跑在 Cloudflare Workers 上（静态资源加一个很小的 Worker），配置都在 `wrangler.jsonc`。

- 推送到 `main` 后由 Cloudflare Workers Builds 自动构建和发布
- Build command：`npm run build`，Deploy command：`npx wrangler deploy`
- 自定义域名 `www.wtybill.com` 和 `wtybill.com` 写在 `wrangler.jsonc` 的 `routes` 里，发布时自动建好 DNS；裸域会 301 跳到 www

`worker/index.js` 提供 `/api/live`，查询斗鱼（官方房间接口）和 Twitch（decapi.me）的开播状态，缓存 60 秒。

本地带 Worker 一起预览：`npm run preview`。

## 内容来源

梗的出处整理自萌娘百科和炉石传说中文维基的 Wtybill 条目，萌娘百科的内容采用 CC BY-NC-SA 4.0 协议授权。视频版权归原作者所有。
