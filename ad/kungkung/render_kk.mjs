// 쿵쿵콩콩 아파트 홍보 영상 (세로 1080x1920 · 약 20초): LANG_AD=ko|en node render_kk.mjs <출력폴더> [s1,s2…]
import { open, encoder, shoot } from './kkh.mjs';
const [outDir, only] = process.argv.slice(2);
const LANG = process.env.LANG_AD || 'ko';
const TXT = {
  ko: {
    s1: ['<span class="s">새로 입주한 아늑한 내 방</span><span class="b">쿵쿵콩콩 <em>아파트</em></span>'],
    s2: ['<span class="s">침대 · 소파 · 조명 · 화분</span><span class="b">내 취향대로 <em>꾸미기</em></span>'],
    s3: ['<span class="s">윗집 · 아랫집 · 옆집</span><span class="b">이웃과 <em>함께 사는</em> 아파트</span>'],
    s4: ['<span class="s">마트 · 꽃집 · 미용실 · 공원</span><span class="b">우리 동네 <em>산책</em></span>'],
    s5: ['<span class="s">층간소음은 살짝 양념처럼</span><span class="b"><em>까치발</em>로 살금살금</span>'],
    end: { t: '쿵쿵콩콩 아파트', s: '내 방 꾸미고, 이웃과 함께 사는 힐링 아파트 생활', g: 'Google Play <em>무료</em>', q: 'Google 플레이에서 「쿵쿵콩콩 아파트」를 검색하세요!' },
  },
  en: {
    s1: ['<span class="s">Your cozy new home</span><span class="b">KungKung <em>Apartment</em></span>'],
    s2: ['<span class="s">Beds · sofas · lamps · plants</span><span class="b"><em>Decorate</em> your way</span>'],
    s3: ['<span class="s">Upstairs · downstairs · next door</span><span class="b">Live with <em>neighbors</em></span>'],
    s4: ['<span class="s">Mart · flower shop · salon · park</span><span class="b">Stroll your <em>town</em></span>'],
    s5: ['<span class="s">Keep the noise down</span><span class="b">Walk on <em>tiptoe</em></span>'],
    end: { t: 'KungKung Apartment', s: 'A cozy life sim — decorate your room, meet your neighbors', g: '<em>FREE</em> on Google Play', q: 'Search "쿵쿵콩콩 아파트" on Google Play!' },
  },
}[LANG];
const { b, p } = await open('/home/user/kungkung-apartment/release/web/index.html');
const click = async (t, wait = 400) => { const ok = await p.evaluate((t) => { const el = [...document.querySelectorAll('button,div,span')].find(e => e.offsetParent && e.textContent.trim() === t); if (el) { el.click(); return true; } return false; }, t); if (!ok) console.log('miss', t); await p.waitForTimeout(wait); return ok; };
await click('여자', 800); for (let i = 0; i < 3; i++) await click('닫기', 500);
await p.evaluate((LANG) => {
  const st = document.createElement('style');
  st.textContent = `#adCap{position:fixed;left:0;right:0;top:15%;padding:10px 0 12px;z-index:2147483647;text-align:center;pointer-events:none;font-family:'Jua','Black Han Sans',sans-serif;line-height:1.15;color:#fff;
    background:linear-gradient(90deg,rgba(60,40,20,0),rgba(60,40,20,.62) 16%,rgba(60,40,20,.62) 84%,rgba(60,40,20,0));-webkit-text-stroke:1.5px #3a2412;paint-order:stroke fill;text-shadow:0 2px 0 #3a2412,0 0 12px rgba(0,0,0,.5);transform-origin:50% 50%}
  #adCap:empty{display:none} #adCap .s{display:block;font-size:19px;color:#ffe9c2;margin-bottom:4px} #adCap .b{display:block;font-size:${LANG === 'en' ? 33 : 38}px} #adCap em{font-style:normal;color:#ffd27a}
  #adEnd{position:fixed;inset:0;z-index:2147483646;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(circle at 50% 42%,rgba(255,248,235,.94),rgba(246,232,210,.97));font-family:'Jua',sans-serif;color:#4a3020;text-align:center;padding:0 22px}
  #adEnd img{width:150px;height:150px;border-radius:34px;box-shadow:0 10px 30px rgba(80,50,20,.35)} #adEnd .t{font-size:${LANG === 'en' ? 34 : 40}px;font-weight:900;margin-top:10px} #adEnd .s{font-size:16px;color:#7a5a40}
  #adEnd .g{margin-top:16px;font-size:26px;background:#5b8a3c;color:#fff;padding:10px 24px;border-radius:999px} #adEnd .g em{font-style:normal;color:#ffe680} #adEnd .q{margin-top:8px;font-size:15px;color:#6a4a30}`;
  document.head.appendChild(st);
  const c = document.createElement('div'); c.id = 'adCap'; document.body.appendChild(c);
  const e = document.createElement('div'); e.id = 'adEnd'; document.body.appendChild(e);
  window.__cap = (html, k = 1, top) => { const el = document.getElementById('adCap'); el.style.top = top || '15%'; el.innerHTML = html || ''; const s = k < 1 ? 1.4 - 0.4 * (1 - Math.pow(1 - k, 3)) : 1; el.style.transform = `scale(${s})`; el.style.opacity = String(Math.min(1, k * 1.6)); };
  // 오늘의 할 일 접기
  const h = [...document.querySelectorAll('button')].find(e => e.offsetParent && e.textContent.trim().startsWith('📋 오늘의 할 일')); h && h.click();
}, LANG);
await p.evaluate(() => window.__start());
await p.evaluate(() => { for (let k = 0; k < 20; k++) window.__step(33.3); });
const capH = (html, delay = 0, top) => async (i) => { const k = Math.max(0, Math.min(1, (i - delay) / 6)); await p.evaluate(([h, k, t]) => window.__cap(h, k, t), [i >= delay ? html : '', k, top]); };
const joy = async (dx, dy) => { await p.mouse.move(60, 545); await p.mouse.down(); await p.mouse.move(60 + dx, 545 + dy, { steps: 4 }); };
const enc = encoder(`${outDir}/kungkung_${LANG}.mp4`);
// ① 내 방: 걸어 다니기
await shoot(p, enc, 3.4, async (i) => { if (i === 4) await joy(38, 10); if (i === 40) { await p.mouse.move(60, 545); await p.mouse.move(40, 570, { steps: 3 }); } if (i === 80) await p.mouse.up(); await capH(TXT.s1[0], 2)(i); });
// ② 꾸미기: 상점 → 꾸미기
await click('상점'); await p.evaluate(() => window.__cap(''));
await shoot(p, enc, 1.6, capH(TXT.s2[0], 2, '72%'));
await click('닫기'); await click('🔨 꾸미기');
await shoot(p, enc, 1.8, capH(TXT.s2[0], 0, '15%'));
await click('✔ 완료');
// ③ 아파트
await click('🏢아파트', 200);
await shoot(p, enc, 3.4, async (i) => { if (i === 30) await click('14F', 0); if (i === 60) await click('8F', 0); await capH(TXT.s3[0], 2, '15%')(i); });
// ④ 마을
await click('🏘️마을', 200);
await shoot(p, enc, 3.2, capH(TXT.s4[0], 2, '15%'));
// ⑤ 까치발
await click('🏠내 방', 400);
for (let k = 0; k < 3; k++) { const vis = await p.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.textContent.trim())); if (vis.includes('🦶까치발')) break; if (vis.includes('✔ 완료')) await click('✔ 완료', 400); else if (vis.includes('닫기')) await click('닫기', 400); await p.evaluate(() => { for (let i = 0; i < 6; i++) window.__step(33.3); }); }
console.log('btns', (await p.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.textContent.trim()))).join('|'));
await click('🎒 접기', 300); await click('🦶까치발', 200);
await shoot(p, enc, 3.0, async (i) => { if (i === 2) await joy(-36, 12); if (i === 85) await p.mouse.up(); await capH(TXT.s5[0], 2)(i); });
// ⑥ 엔딩
await p.evaluate((E) => { window.__cap(''); const e = document.getElementById('adEnd'); e.innerHTML = `<img src="file:///home/user/kungkung-apartment/release/play_store/icon_512.png"><div class="t">${E.t}</div><div class="s">${E.s}</div><div class="g">${E.g}</div><div class="q">${E.q}</div>`; e.style.display = 'flex'; }, TXT.end);
await p.waitForTimeout(500);
await shoot(p, enc, 3.0, async (i) => { await p.evaluate((i) => { const e = document.getElementById('adEnd'); e.style.opacity = String(Math.min(1, i / 8)); e.style.transform = `scale(${1.06 - 0.06 * Math.min(1, i / 10)})`; }, i); });
await enc.end(); await b.close(); console.log('done', LANG);
