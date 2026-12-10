# wtybill 观众站

炉石主播 wtybill（方丈）的中文观众站，域名 [www.wtybill.com](https://www.wtybill.com)。这是观众做的站，不是官方网站。

## 页面

- 首页：斗鱼和 Twitch 的直播状态、今日一梗、最近值得看
- 视频、二创作者、梗百科、关于

所有文案、视频和梗都在 `src/data.ts`，改内容只需要改这一个文件。

## 本地开发

```bash
npm install
npm run dev
```

本地开发时没有 `/api/live`，直播状态会显示“查不到状态”，属于正常现象。

## 部署到 Cloudflare Pages

- Framework preset：Vite
- Build command：`npm run build`
- Build output directory：`dist`

`functions/api/live.js` 会被 Pages 自动部署为 `/api/live`，用来查询斗鱼（官方房间接口）和 Twitch（decapi.me）的开播状态，缓存 60 秒。

## 内容来源

梗的出处整理自萌娘百科和炉石传说中文维基的 Wtybill 条目，萌娘百科内容以 CC BY-NC-SA 4.0 授权。视频版权归各位作者。
