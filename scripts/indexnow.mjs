import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const CONFIG_PATH = path.join(ROOT, "indexnow.config.json");
const STATE_PATH = path.join(ROOT, ".indexnow-state.json");
const LOG_PATH = path.join(ROOT, "docs", "indexnow-log.jsonl");
const SITEMAP_PATH = path.join(ROOT, "sitemap.xml");

function loadConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    throw new Error("缺少 indexnow.config.json，请先运行 npm run build 生成配置与 Key 文件。");
  }
  const cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
  const key = process.env.INDEXNOW_KEY || cfg.key;
  if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error("IndexNow Key 格式无效（需 8-128 位字母数字或连字符）。");
  }
  const keyFile = path.join(ROOT, `${key}.txt`);
  if (!fs.existsSync(keyFile) || fs.readFileSync(keyFile, "utf8").trim() !== key) {
    throw new Error(`Key 验证文件 ${key}.txt 缺失或内容与 Key 不一致！`);
  }
  return { ...cfg, key, keyLocation: `https://${cfg.host}/${key}.txt` };
}

function parseSitemapUrls() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error("未找到 sitemap.xml，请先运行 npm run build。");
  }
  const xml = fs.readFileSync(SITEMAP_PATH, "utf8");
  const urls = [];
  const re = /<loc>(.*?)<\/loc>/g;
  let m;
  while ((m = re.exec(xml)) !== null) {
    urls.push(m[1].trim());
  }
  return urls;
}

function urlToLocalFile(url, host) {
  const prefix = `https://${host}/`;
  if (!url.startsWith(prefix)) return null;
  let relPath = url.slice(prefix.length);
  if (relPath === "") return path.join(ROOT, "index.html");
  if (relPath.endsWith("/")) return path.join(ROOT, relPath, "index.html");
  return path.join(ROOT, relPath);
}

function hashFile(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function loadState() {
  if (!fs.existsSync(STATE_PATH)) return { hashes: {} };
  return JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
}

function saveState(state) {
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + "\n", "utf8");
}

function appendLog(entry) {
  fs.mkdirSync(path.dirname(LOG_PATH), { recursive: true });
  fs.appendFileSync(LOG_PATH, JSON.stringify({ timestamp: new Date().toISOString(), ...entry }) + "\n", "utf8");
}

async function submitWithRetry(endpoint, payload, retries = 3) {
  let attempt = 0;
  while (attempt < retries) {
    attempt++;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      appendLog({
        attempt,
        endpoint,
        urlCount: payload.urlList.length,
        status: res.status,
        ok: res.ok,
        response: text.slice(0, 300)
      });
      if (res.ok || res.status === 202) {
        return { ok: true, status: res.status, text };
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        return { ok: false, status: res.status, text };
      }
    } catch (err) {
      appendLog({ attempt, endpoint, error: String(err) });
    }
    if (attempt < retries) {
      await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt - 1)));
    }
  }
  return { ok: false, status: 0, text: "Retries exhausted" };
}

function printUsage() {
  console.log(`IndexNow CLI - jichangt.blog
用法:
  npm run indexnow -- --changed [--dry-run]     仅检测并提交自上次记录以来新增或修改的 URL（默认推荐）
  npm run indexnow -- --url <URL> [--dry-run]   提交单个指定 URL
  npm run indexnow -- --urls <u1,u2> [--dry-run] 批量提交指定 URL 列表
  npm run indexnow -- --verify                  校验本地 Key 文件与配置是否合法

说明:
  - 严格禁止无差别全量推送未变更页面，--changed 会比对文件 SHA-256 哈希。
  - IndexNow 返回 HTTP 200/202 仅表示引擎已接收通知，不代表 Bing 已完成抓取或必然收录。`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    printUsage();
    return;
  }

  const cfg = loadConfig();
  if (args.includes("--verify")) {
    console.log(`[OK] Key 验证文件 ${cfg.key}.txt 存在且内容匹配，keyLocation: ${cfg.keyLocation}`);
    return;
  }

  const dryRun = args.includes("--dry-run");
  const state = loadState();
  let targetUrls = [];
  const nextHashes = { ...state.hashes };

  const urlIdx = args.indexOf("--url");
  const urlsIdx = args.indexOf("--urls");

  if (urlIdx !== -1 && args[urlIdx + 1]) {
    targetUrls = [args[urlIdx + 1].trim()];
  } else if (urlsIdx !== -1 && args[urlsIdx + 1]) {
    targetUrls = args[urlsIdx + 1].split(",").map((s) => s.trim()).filter(Boolean);
  } else {
    // Default or --changed: diff against .indexnow-state.json
    const sitemapUrls = parseSitemapUrls();
    for (const u of sitemapUrls) {
      const localFile = urlToLocalFile(u, cfg.host);
      if (!localFile) continue;
      const h = hashFile(localFile);
      if (h && state.hashes[u] !== h) {
        targetUrls.push(u);
        nextHashes[u] = h;
      }
    }
  }

  if (targetUrls.length === 0) {
    console.log("未检测到新增或更新的页面 URL，跳过 IndexNow 提交（避免无效重复推送）。");
    return;
  }

  // Validate all URLs belong to configured host
  for (const u of targetUrls) {
    if (!u.startsWith(`https://${cfg.host}/`)) {
      throw new Error(`拒绝提交非正式域名 URL: ${u}`);
    }
  }

  const payload = {
    host: cfg.host,
    key: cfg.key,
    keyLocation: cfg.keyLocation,
    urlList: targetUrls
  };

  if (dryRun) {
    console.log(`[DRY-RUN] 待提交 ${targetUrls.length} 个新增/变更 URL：`);
    targetUrls.forEach((u) => console.log(`  - ${u}`));
    return;
  }

  const result = await submitWithRetry(cfg.endpoint, payload, 3);
  if (result.ok) {
    saveState({ lastSubmittedAt: new Date().toISOString(), hashes: nextHashes });
    console.log(`[SUCCESS] IndexNow 接口已接收 ${targetUrls.length} 个 URL（HTTP ${result.status}）。注意：接收成功不等于 Bing 已收录，请在 Bing Webmaster Tools 中查看实际索引覆盖情况。`);
  } else {
    console.error(`[FAILED] IndexNow 提交失败（HTTP ${result.status}）：${result.text}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
