// 검색엔진·AI 수집기용 정적 본문 생성 (국문 기준)
// 사용: node tools/prerender.mjs   (저장소 루트에서, playwright 필요)
// JS가 innerHTML로 채우는 빈 컨테이너에 렌더링 결과를 미리 넣어 둔다.
// 브라우저에서는 JS가 같은 컨테이너를 다시 그리므로 화면은 그대로이고,
// 다시 실행하면 <!--pre:id--> 표시 사이만 새로 바뀐다.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const ROOT = resolve(process.argv[2] || '.');
const PAGES = ['index','solution','services','oneclear','company','experts','notices','news','contact','privacy',
  ...readdirSync(ROOT).filter(f => /^newsletter-\d{4}-\d{2}\.html$/.test(f)).map(f => f.slice(0, -5))];
const SKIP = new Set(['hvid','fxh','fxt','wxh']); // 고시환율과 날씨는 계속 바뀌므로 정적 본문에 넣지 않음
const MIME = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon','.mp4':'video/mp4','.webm':'video/webm'};

const srv = createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = join(ROOT, p);
  if (!f.startsWith(ROOT) || !existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, {'Content-Type': MIME[extname(f)] || 'application/octet-stream'}); r.end(readFileSync(f));
}).listen(0);
const base = `http://127.0.0.1:${srv.address().port}/`;

const strip = s => s.replace(/<!--pre:([\w-]+)-->[\s\S]*?<!--\/pre:\1-->/g, '');
const browser = await chromium.launch();
for (const name of PAGES) {
  const file = join(ROOT, name + '.html');
  let src = readFileSync(file, 'utf8');
  const clean = strip(src);
  // 원본에서 비어 있는 id 컨테이너 찾기
  const ids = [...clean.matchAll(/<(\w+)\b[^>]*\bid="([\w-]+)"[^>]*>\s*<\/\1>/g)]
    .map(m => m[2]).filter(id => !SKIP.has(id));
  const page = await browser.newPage();
  await page.addInitScript(() => { try { localStorage.setItem('w-lang', 'ko') } catch (_) {} });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, rt => rt.request().resourceType() === 'fetch' || rt.request().resourceType() === 'xhr' ? rt.continue() : rt.abort());
  await page.goto(base + name + '.html', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const html = await page.evaluate(ids => Object.fromEntries(ids.map(id => {
    const el = document.getElementById(id); if (!el) return [id, ''];
    const c = el.cloneNode(true);
    c.querySelectorAll('script,video,canvas').forEach(x => x.remove());
    return [id, c.innerHTML.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+\n/g, '\n').trim()];
  })), ids);
  await page.close();
  let n = 0;
  for (const id of ids) {
    const inner = html[id]; if (!inner) continue;
    const re = new RegExp(`(<(\\w+)\\b[^>]*\\bid="${id}"[^>]*>)\\s*(?:<!--pre:${id}-->[\\s\\S]*?<!--\\/pre:${id}-->)?\\s*(<\\/\\2>)`);
    if (!re.test(src)) continue;
    src = src.replace(re, (_, open, _t, close) => `${open}<!--pre:${id}-->${inner.replace(/\$/g, '$$$$')}<!--/pre:${id}-->${close}`);
    n++;
  }
  writeFileSync(file, src);
  console.log(name, 'filled', n, 'of', ids.length, ids.join(','));
}
await browser.close(); srv.close();
