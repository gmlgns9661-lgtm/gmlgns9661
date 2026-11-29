import { open, encoder, shoot, FPS } from './harness.mjs';
import { setupBattle } from './scenes.mjs';
const [file, outDir, only] = process.argv.slice(2);
const LANG = process.env.LANG_AD || 'ko';   // 자막 · 게임 언어: ko · en
const TXT = {
  ko: { s1: '<span class="s">끝없이 몰려오는 적…</span><span class="b">혼자서 <em>막을 수 있을까?</em></span>', s2: '<span class="s">게이지 MAX</span><span class="b"><em>필살기</em> 한 방에 싹쓸이!</span>', s3: '<span class="s">챕터 마지막</span><span class="b"><span class="r">거대 보스</span>와 정면승부</span>', s4: '<span class="s">도망치는 황금 스틱맨</span><span class="b">잡으면 <em>골드 대박!</em></span>', s5: '<span class="s">스파르탄 · 사무라이 · 닌자 · 마법사…</span><span class="b"><em>10가지 직업</em> 골라 플레이</span>', s6: '<span class="s">스틱 레기온: 라스트 디펜스</span><span class="b" style="font-size:42px">지금 바로 <em>무료 플레이!</em></span>' },
  en: { s1: '<span class="s">Endless hordes incoming…</span><span class="b">Can you hold the line <em>ALONE?</em></span>', s2: '<span class="s">Gauge MAX</span><span class="b">Wipe them out with one <em>ULTIMATE!</em></span>', s3: '<span class="s">Chapter finale</span><span class="b">Face the <span class="r">GIANT BOSS</span></span>', s4: '<span class="s">Catch the runaway Golden Stickman</span><span class="b">for a <em>GOLD JACKPOT!</em></span>', s5: '<span class="s">Spartan · Samurai · Ninja · Mage…</span><span class="b"><em>10 classes</em> to master</span>', s6: '<span class="s">Stick Legion: Last Defense</span><span class="b" style="font-size:40px"><em>PLAY FREE</em> NOW!</span>' },
}[LANG];
const { b, p } = await open(file, { lang: LANG });
// 광고용 공통: 자막 레이어 · 잠긴 자동 버튼 숨김 · 숙련도
await p.evaluate(() => {
  const st = document.createElement('style');
  st.textContent = `#btnAutoPick,#btnAuto{display:none!important}
  #adCap{position:fixed;left:0;right:0;top:24%;padding:8px 0 10px;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.55) 18%,rgba(0,0,0,.55) 82%,rgba(0,0,0,0));z-index:2147483647;text-align:center;pointer-events:none;font-family:'Black Han Sans',var(--title),sans-serif;line-height:1.12;color:#fff;
    -webkit-text-stroke:2px #000;paint-order:stroke fill;text-shadow:0 3px 0 #000,0 0 14px rgba(0,0,0,.85);transform-origin:50% 50%}
  #adCap:empty{display:none} #adCap .s{display:block;font-size:22px;color:#ffe9a8;margin-bottom:4px}
  #adCap .b{display:block;font-size:40px}
  #adCap em{font-style:normal;color:#ffd23a}
  #adCap .r{color:#ff4a5a}`;
  if (document.documentElement.lang !== 'ko') st.textContent += `#adCap .b{font-size:31px} #adCap .s{font-size:17px}`;
  document.head.appendChild(st);
  const c = document.createElement('div'); c.id = 'adCap'; c.className = 'notr'; document.body.appendChild(c);
  window.__cap = (html, k = 1, top) => { const el = document.getElementById('adCap'); el.style.top = top || '24%'; el.innerHTML = html || ''; const s = k < 1 ? 1.5 - 0.5 * (1 - Math.pow(1 - k, 3)) : 1; el.style.transform = `scale(${s})`; el.style.opacity = String(Math.min(1, k * 1.6)); };
  const M = Save.data.mastery || (Save.data.mastery = {}); for (const k of CLASS_ORDER) M[k] = { lv: 60, xp: 0 };
});
const capH = (html, delay = 0, top) => async (i) => { const k = Math.max(0, Math.min(1, (i - delay) / 6)); await p.evaluate(([h, k, t]) => window.__cap(h, k, t), [i >= delay ? html : '', k, top]); };
const horde = (n, r0 = 260, r1 = 620) => p.evaluate(([n, r0, r1]) => { const g = window.__g, h = g.hero; for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, r = r0 + Math.random() * (r1 - r0); g.spawnEnemy(g.pickType(), Math.max(40, Math.min(MAP_W - 40, h.x + Math.cos(a) * r)), Math.max(90, Math.min(MAP_H - 40, h.y + Math.sin(a) * r * 0.85)), true); } }, [n, r0, r1]);
const warm = (sec) => p.evaluate((s) => window.__run(s), sec);
const scenes = {
  // 1. 훅: 사방에서 몰려오는 적
  async s1(enc) {
    await p.evaluate(setupBattle, { cls: 'samurai', ch: 4, st: 9, boost: 0.5, lv: 16 });
    await warm(1.2); await horde(110, 260, 560); await warm(0.15);
    await shoot(p, enc, 2.6, async (i) => { await capH(TXT.s1, 2)(i); if (i === 25 || i === 50) await horde(40, 300, 560); });
  },
  // 2. 필살기로 싹쓸이
  async s2(enc) {
    await horde(30, 220, 520);
    await p.evaluate(() => { window.__g.ult.gauge = 100; window.__g.activateUlt(); });
    await shoot(p, enc, 3.4, capH(TXT.s2, 4));
  },
  // 3. 최종 보스
  async s3(enc) {
    await p.evaluate(setupBattle, { cls: 'titan', ch: 9, st: 10, boost: 5, lv: 18, t0: 296 });
    await warm(5.2);
    await shoot(p, enc, 3.4, capH(TXT.s3, 3));
  },
  // 4. 황금 스틱맨 → 초대박
  async s4(enc) {
    await p.evaluate(setupBattle, { cls: 'mage', ch: 1, st: 4, boost: 4, lv: 14, diff: 0 });
    await warm(1.5);
    await p.evaluate(() => { const g = window.__g, h = g.hero; const e = g.spawnEnemy('goldman', h.x + 170, h.y - 40, true); e.hp = 1; window.__gm = e; });
    let fixed = false;
    await shoot(p, enc, 3.4, async (i) => {
      if (!fixed) fixed = await p.evaluate(() => { const g = window.__g; if (g.goldPop) { const d = 9500 - g.goldPop.amt; g.gold += d; g.goldPop.amt = 9500; g.goldPop.base = 9500; return true; } return false; });
      await capH(TXT.s4, 2, '60%')(i);
    });
  },
  // 5. 직업 몽타주
  async s5(enc) {
    const list = [['warrior', 3, 6], ['saber', 6, 3], ['ninja', 2, 5], ['archer', 7, 2], ['summoner', 5, 7]];
    for (const [cls, ch, st] of list) {
      await p.evaluate(setupBattle, { cls, ch, st, boost: 3, lv: 16, diff: 1 });
      await warm(1.6); await horde(25, 260, 560); await warm(0.5);
      await shoot(p, enc, 0.75, capH(TXT.s5, 0));
    }
  },
  // 6. 엔딩: 타이틀 + 문구
  async s6(enc) {
    await p.evaluate(() => { clearInterval(window.__god); UI.game = null; FX.reset(); UI.showTitle(); window.__cap(''); });
    await warm(1.0);
    await shoot(p, enc, 3.0, capH(TXT.s6, 4, '47%'));
  },
};
for (const [k, fn] of Object.entries(scenes)) {
  if (only && !only.split(',').includes(k)) continue;
  const enc = encoder(`${outDir}/${k}.mp4`); const t = Date.now();
  await fn(enc); await enc.end();
  await p.evaluate(() => window.__cap(''));
  console.log(k, 'done', ((Date.now() - t) / 1000).toFixed(0) + 's');
}
await b.close();
