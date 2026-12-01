# Bing Webmaster Tools 与 Cloudflare Pages 正式上线操作指南

本指南适用于正式域名 `https://jichangt.blog` 与仓库 `https://github.com/tangtang856/jichangt.blog`。

---

## 一、Cloudflare Pages 部署步骤（需人工登录授权）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)（需您本人登录）。
2. 进入 **Workers & Pages → Create → Pages → Connect to Git**。
3. 授权连接 GitHub 仓库：`tangtang856/jichangt.blog`（分支选择 `main`）。
4. 填写构建配置：
   - **Framework preset**：`None`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
5. 点击 **Save and Deploy** 完成首次部署。
6. 在 **Custom domains** 中绑定正式域名 `jichangt.blog`（以及可选的 `www.jichangt.blog` 301 重定向至主域名 `jichangt.blog`），等待 DNS 与 SSL 证书生效。

> 提示：由于全站已严格采用纯静态 HTML + 原生 CSS + 相对路径，即便将根目录直接作为静态托管目录（不运行构建命令）亦可正常运行；使用 `npm run build` 输出 `dist` 目录则会额外自动执行 SEO、内链和内容一致性校验。

---

## 二、Bing Webmaster Tools 接入与运维清单（需人工登录）

### 1. 网站验证（Site Verification）
1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)（使用 Microsoft / Google / GitHub 账号人工授权登录）。
2. 点击 **Add a site**，输入 `https://jichangt.blog`。
3. 推荐验证方式：
   - **Cloudflare 域验证 / DNS CNAME / TXT 验证**（推荐，一次验证整域有效）；或
   - 下载 Bing 提供的 `BingSiteAuth.xml` 放至项目根目录并提交推送至 GitHub。

### 2. Sitemap 提交
1. 网站验证通过后，在左侧菜单进入 **Sitemaps → Submit sitemap**。
2. 提交完整地址：
   - `https://jichangt.blog/sitemap-index.xml`
3. 确认状态变为 **Success** 且已解析 URL 数量与当前站点一致（当前共 184 个可索引页面，已自动排除 `404.html`）。

### 3. IndexNow 验证与增量提交
1. 确认项目根目录存在 Key 文本文件（查看 `indexnow.config.json` 中的 `key` 字段，例如 `<key>.txt`），上线后通过浏览器访问 `https://jichangt.blog/<key>.txt` 确认返回纯文本 Key。
2. 在 Bing Webmaster Tools 的 **IndexNow** 面板查看是否已识别该站点 API Key。
3. 以后每次仅在**发布新文章或更新页面后**运行增量推送命令：
   ```bash
   # 先预览本次有变更的 URL（不会真实发请求）
   npm run indexnow -- --changed --dry-run

   # 确认无误后真实提交变更 URL
   npm run indexnow -- --changed
   ```
4. **重要声明**：IndexNow 返回 `HTTP 200/202` 仅代表引擎已收到通知，**不代表 Bing 已立即抓取或已纳入搜索索引**。

### 4. URL Inspection（URL 检查）
- 对首页 `https://jichangt.blog/` 及核心专题页（`/recommend/`、`/ranking/value/`、`/compare/`）逐一使用 **URL Inspection → Live URL** 检查：
  - 是否返回 HTTP 200；
  - Canonical 是否精确指向 `https://jichangt.blog/...`；
  - HTML 源码中是否能直接读取完整正文与标题（不依赖 JS 渲染）。

### 5. Search Performance（搜索表现监控）
- 上线 1–2 周后在 **Search Performance** 查看主攻词（`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`）的展示量、点击率与平均排名变化，据此微调 Title 与 Meta Description 吸引力（禁止堆砌关键词）。

### 6. Index Coverage & Crawl Issues（索引覆盖与抓取异常）
- 每周检查 **Site Explorer / Index Coverage**：
  - 确认无 `4xx / 5xx` 异常；
  - 确认无意外 `noindex` 误标记；
  - 若出现重复规范化提示，检查站内链接与 `sitemap.xml` 的尾部斜杠是否一致。
