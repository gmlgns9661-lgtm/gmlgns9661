// 방 배치 미리 보기: node layout.mjs <출력 png> '<JSON 배치>'
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const [out, json] = process.argv.slice(2);
const L = JSON.parse(json);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 405, height: 720 }, deviceScaleFactor: 1.5, locale: 'ko-KR' });
p.on('pageerror', e => console.log('ERR', String(e).slice(0, 200)));
await p.goto('http://localhost:8765/index.html', { waitUntil: 'load', timeout: 120000 });
await p.waitForTimeout(5000);
const click = async (t) => p.evaluate((t) => { const el = [...document.querySelectorAll('button,div,span')].find(e => e.offsetParent && e.textContent.trim() === t); if (el) { el.click(); return true; } return false; }, t);
await click('여자'); await p.waitForTimeout(800); for (let i = 0; i < 4; i++) { await click('닫기'); await p.waitForTimeout(300); }
await p.evaluate((L) => { const S = KK.S; let u = 100; S.placed = L.map(([t, i, j, r, col]) => ({ type: t, i, j, rot: r || 0, uid: 'p' + (u++), col: col || 0 })); S.look = Object.assign({}, S.look, { hat: 'h_santa' }); S.tut = { done: 1 }; }, L);
await p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('pagehide')); });
await p.waitForTimeout(1500); await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(6000);
for (let i = 0; i < 3; i++) { await click('닫기'); await p.waitForTimeout(300); }

await p.waitForTimeout(800);
await p.screenshot({ path: out });
console.log(await p.evaluate(() => JSON.stringify({ n: KK.S.placed.length })));
await b.close();
