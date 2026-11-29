// 가상 시계로 게임을 프레임 단위로 진행하며 캡처
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { spawn } from 'node:child_process';
export const FPS = 30;
export async function open(file, { w = 405, h = 720, dpr = 1080 / 405, lang = 'ko' } = {}) {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, locale: lang === 'ko' ? 'ko-KR' : 'en-US' });
  await p.addInitScript((l) => { try { localStorage.setItem('stickLegion.lang', l); } catch (e) {} }, lang);
  p.on('pageerror', e => console.log('PAGEERR', String(e).slice(0, 200)));
  await p.addInitScript(() => {
    const nRAF = window.requestAnimationFrame.bind(window), rNow = performance.now.bind(performance), base = rNow();
    const V = window.__V = { on: false, t: 0, q: [] };
    performance.now = () => V.on ? base + V.t : rNow();
    window.requestAnimationFrame = (cb) => { if (V.on) { V.q.push(cb); return V.q.length; } return nRAF((t) => cb(V.on ? base + V.t : t)); };
    window.__start = () => { V.t = rNow() - base; V.on = true; };
    window.__step = (ms) => { V.t += ms; const cbs = V.q.splice(0); for (const cb of cbs) { try { cb(base + V.t); } catch (e) { console.error(e); } } };
    window.__run = (sec, ms = 1000 / 30) => { for (let i = 0; i < Math.round(sec * 1000 / ms); i++) window.__step(ms); };
  });
  await p.addInitScript(() => { try { const d = new Date(), z = (n) => String(n).padStart(2, '0'); for (const v of [`${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`]) localStorage.setItem('stickDefense.noticeHide', v); } catch (e) {} });
  await p.goto('file://' + file, { waitUntil: 'load', timeout: 120000 });
  await p.waitForTimeout(1500);
  await p.evaluate(() => { const i = document.getElementById('intro'); if (i) i.remove(); try { localStorage.setItem('stickDefense.noticeHide', todayStr()); } catch (e) {} });
  await p.waitForTimeout(1500);
  await p.evaluate(() => { try { Tutorial.finish(true); } catch (e) {} for (const id of ['scrNotice']) document.getElementById(id).classList.add('hidden'); window.__start(); });
  return { b, p };
}
export function encoder(out, fps = FPS) {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-preset', 'medium', '-vf', 'scale=1080:1920:flags=lanczos', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  return { async push(buf) { if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }, async end() { ff.stdin.end(); await new Promise(r => ff.on('close', r)); } };
}
// sec 동안 프레임마다 hook(i) 실행 후 캡처
export async function shoot(p, enc, sec, hook) {
  const n = Math.round(sec * FPS);
  for (let i = 0; i < n; i++) {
    if (hook) await hook(i, n);
    await p.evaluate(() => window.__step(1000 / 30));
    await enc.push(await p.screenshot({ type: 'png' }));
  }
}
