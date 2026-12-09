// 직업별 필살기 쇼츠 (세로 1080x1920 · 약 9초): node shorts.mjs <게임 html> <출력 폴더> [직업,직업…]
import { open, encoder, shoot } from './harness.mjs';
import { setupBattle } from './scenes.mjs';
const [file, outDir, only] = process.argv.slice(2);
const LANG = process.env.LANG_AD || 'ko';   // 자막 · 게임 언어: ko · en
const LIST = [   // 직업 · 챕터 · 스테이지 (배경이 겹치지 않게)
  ['warrior', 0, 5], ['archer', 1, 6], ['mage', 2, 7], ['samurai', 4, 9], ['ninja', 3, 6],
  ['titan', 9, 8], ['rogue', 5, 5], ['saber', 6, 7], ['summoner', 7, 6], ['engineer', 8, 5],
];
const { b, p } = await open(file, { lang: LANG });
await p.evaluate(() => {
  const st = document.createElement('style');
  st.textContent = `#btnAutoPick,#btnAuto{display:none!important}
  #adCap{position:fixed;left:0;right:0;top:24%;padding:8px 0 10px;z-index:2147483647;text-align:center;pointer-events:none;font-family:'Black Han Sans',var(--title),sans-serif;line-height:1.12;color:#fff;
    background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.55) 18%,rgba(0,0,0,.55) 82%,rgba(0,0,0,0));-webkit-text-stroke:2px #000;paint-order:stroke fill;text-shadow:0 3px 0 #000,0 0 14px rgba(0,0,0,.85);transform-origin:50% 50%}
  #adCap:empty{display:none} html:not([lang=ko]) #adCap .b{font-size:34px} html:not([lang=ko]) #adCap .s{font-size:19px} #adCap .s{display:block;font-size:21px;color:#ffe9a8;margin-bottom:4px} #adCap .b{display:block;font-size:40px} #adCap em{font-style:normal;color:var(--cc,#ffd23a)}`;
  document.head.appendChild(st);
  const c = document.createElement('div'); c.id = 'adCap'; c.className = 'notr'; document.body.appendChild(c);
  window.__cap = (html, k = 1, top) => { const el = document.getElementById('adCap'); el.style.top = top || '24%'; el.innerHTML = html || ''; const s = k < 1 ? 1.5 - 0.5 * (1 - Math.pow(1 - k, 3)) : 1; el.style.transform = `scale(${s})`; el.style.opacity = String(Math.min(1, k * 1.6)); };
  const M = Save.data.mastery || (Save.data.mastery = {}); for (const k of CLASS_ORDER) M[k] = { lv: 60, xp: 0 };
});
const capH = (html, delay = 0, top) => async (i) => { const k = Math.max(0, Math.min(1, (i - delay) / 6)); await p.evaluate(([h, k, t]) => window.__cap(h, k, t), [i >= delay ? html : '', k, top]); };
const horde = (n, r0, r1) => p.evaluate(([n, r0, r1]) => { const g = window.__g, h = g.hero; for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, r = r0 + Math.random() * (r1 - r0); g.spawnEnemy(g.pickType(), Math.max(40, Math.min(MAP_W - 40, h.x + Math.cos(a) * r)), Math.max(90, Math.min(MAP_H - 40, h.y + Math.sin(a) * r * 0.85)), true); } }, [n, r0, r1]);
let n = 0;
for (const [cls, ch, st] of LIST) {
  n++;
  if (only && !only.split(',').includes(cls)) continue;
  const info = await p.evaluate(([cls, ch, st]) => { /* 준비 */ return null; }, [cls, ch, st]);
  await p.evaluate(setupBattle, { cls, ch, st, boost: 1.2, lv: 16, diff: 1 });
  const C = await p.evaluate(([cls, en]) => { const t = (s) => { try { return I18N.t(s); } catch (e) { return s; } }; const U = CLASSES[cls].ult; return { name: en ? t(CLASSES[cls].name) : CLASSES[cls].name, ult: en ? (U.en || t(U.name)) : U.name, color: CLASSES[cls].color }; }, [cls, LANG === 'en']);
  await p.evaluate((c) => document.documentElement.style.setProperty('--cc', c), C.color);
  await p.evaluate(() => window.__run(1.4)); await horde(60, 240, 520); await p.evaluate(() => window.__run(0.2));
  const enc = encoder(`${outDir}/short_${String(n).padStart(2, '0')}_${cls}${LANG === 'en' ? '_EN' : ''}.mp4`);
  const T = LANG === 'en'
    ? { a: `<span class="s">Class Ultimate #${n}</span><span class="b"><em>${C.name}</em></span>`, b: `<span class="s">${C.name} ULTIMATE</span><span class="b">「<em>${C.ult}</em>」</span>`, c: `<span class="s">Stick Legion: Last Defense</span><span class="b"><em style="color:#7dff9a">FREE</em> on Google Play</span>` }
    : { a: `<span class="s">직업 필살기 #${n}</span><span class="b"><em>${C.name}</em></span>`, b: `<span class="s">${C.name}의 필살기</span><span class="b">「<em>${C.ult}</em>」</span>`, c: `<span class="s">스틱 레기온: 라스트 디펜스</span><span class="b">Google Play <em style="color:#7dff9a">무료</em></span>` };
  // ① 영웅 소개
  await shoot(p, enc, 1.8, capH(T.a, 0));
  // ② 필살기
  await horde(30, 200, 420);
  await p.evaluate(() => { window.__g.ult.gauge = 100; window.__g.activateUlt(); });
  await shoot(p, enc, 4.6, capH(T.b, 4));
  // ③ 마무리
  await horde(25, 300, 520);
  await shoot(p, enc, 2.6, capH(T.c, 0, '60%'));
  await enc.end(); await p.evaluate(() => window.__cap(''));
  console.log('done', n, cls);
}
await b.close();
