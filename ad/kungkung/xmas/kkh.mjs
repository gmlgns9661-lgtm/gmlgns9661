import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { spawn } from 'node:child_process';
export async function open(file, { lang = 'ko' } = {}) {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 405, height: 720 }, deviceScaleFactor: 1080 / 405, locale: 'ko-KR' });
  p.on('pageerror', e => console.log('ERR', String(e).slice(0, 160)));
  await p.addInitScript(() => {
    const nRAF = window.requestAnimationFrame.bind(window), rNow = performance.now.bind(performance), base = rNow();
    const V = window.__V = { on: false, t: 0, q: [] };
    performance.now = () => V.on ? base + V.t : rNow();
    window.requestAnimationFrame = (cb) => { if (V.on) { V.q.push(cb); return V.q.length; } return nRAF((t) => cb(V.on ? base + V.t : t)); };
    window.__start = () => { V.t = rNow() - base; V.on = true; };
    window.__step = (ms) => { V.t += ms; const cbs = V.q.splice(0); for (const cb of cbs) { try { cb(base + V.t); } catch (e) { console.error(e); } } };
  });
  await p.goto(file.startsWith('http') ? file : 'file://' + file, { waitUntil: 'load', timeout: 120000 });
  await p.waitForTimeout(5000);
  return { b, p };
}
export function encoder(out, fps = 30) {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-preset', 'medium', '-vf', 'scale=1080:1920:flags=lanczos', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  return { async push(buf) { if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }, async end() { ff.stdin.end(); await new Promise(r => ff.on('close', r)); } };
}
export async function shoot(p, enc, sec, hook) {
  const n = Math.round(sec * 30);
  for (let i = 0; i < n; i++) { if (hook) await hook(i, n); await p.evaluate(() => window.__step(1000 / 30)); await enc.push(await p.screenshot({ type: 'jpeg', quality: 92 })); }
}
