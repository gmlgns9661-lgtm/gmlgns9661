// 쿵쿵콩콩 아파트 크리스마스 이벤트 광고 (세로 1080x1920 · 약 20초): LANG_AD=ko|en node render_xmas.mjs <출력폴더>
// 게임은 http://localhost:8765/index.html 로 띄워 둠 (window.KK 디버그 훅은 localhost 에서만 열림)
import { open, encoder, shoot } from './kkh.mjs';
const [outDir] = process.argv.slice(2);
const LANG = process.env.LANG_AD || 'ko';
const TXT = {
  ko: {
    s1: '<span class="s">🎄 12월 31일까지 크리스마스 이벤트</span><span class="b">아파트에 <em>크리스마스</em>가 왔어요</span>',
    s2: '<span class="s">📮 모든 입주민에게</span><span class="b">우편함에 <em>산타 모자</em> 선물</span>',
    s3: '<span class="s">트리 · 눈사람 · 선물 상자</span><span class="b"><em>크리스마스 마켓</em> 한정 가구</span>',
    s4: '<span class="s">🎅 산타 선물 받기</span><span class="b">선물 상자 + <em>💎5</em></span>',
    s5: '<span class="s">크리스마스 가구를 모아 놓으면</span><span class="b">시리즈 완성 · <em>행복도 UP</em></span>',
    end: { t: '쿵쿵콩콩 아파트', e: '🎄 크리스마스 이벤트 · 12월 31일까지', g: 'Google Play <em>무료</em>', q: 'Google 플레이에서 「쿵쿵콩콩 아파트」를 검색하세요!' },
  },
  en: {
    s1: '<span class="s">🎄 Christmas event · until Dec 31</span><span class="b">Christmas comes to <em>KungKung</em></span>',
    s2: '<span class="s">📮 For every resident</span><span class="b">A <em>Santa hat</em> in your mailbox</span>',
    s3: '<span class="s">Tree · snowman · gift boxes</span><span class="b"><em>Christmas Market</em> exclusives</span>',
    s4: '<span class="s">🎅 Claim Santa\'s gift</span><span class="b">Gift boxes + <em>💎5</em></span>',
    s5: '<span class="s">Place the holiday furniture · Happiness UP</span><span class="b">Complete the <em>set</em></span>',
    end: { t: 'KungKung Apartment', e: '🎄 Christmas event · until Dec 31', g: '<em>FREE</em> on Google Play', q: 'Search "쿵쿵콩콩 아파트" on Google Play!' },
  },
}[LANG];
const { b, p } = await open('http://localhost:8765/index.html');
const click = async (t, wait = 400) => { const ok = await p.evaluate((t) => { const el = [...document.querySelectorAll('button,div,span')].find(e => e.offsetParent && e.textContent.trim() === t); if (el) { el.click(); return true; } return false; }, t); if (!ok) console.log('miss', t); await p.waitForTimeout(wait); return ok; };
const clickStart = async (t, wait = 400) => { const ok = await p.evaluate((t) => { const el = [...document.querySelectorAll('button')].find(e => e.offsetParent && e.textContent.trim().startsWith(t)); if (el) { el.click(); return true; } return false; }, t); if (!ok) console.log('miss*', t); await p.waitForTimeout(wait); return ok; };
// ── 준비: 입주 → 크리스마스 가구 배치 · 산타 모자 · 안내 끄기 → 저장 후 다시 열기
await click('여자', 800); for (let i = 0; i < 4; i++) await click('닫기', 300);
await p.evaluate((L) => { const S = KK.S; let u = 100; S.placed = L.map(([t, i, j, r, col]) => ({ type: t, i, j, rot: r || 0, uid: 'p' + (u++), col: col || 0 })); S.look = Object.assign({}, S.look, { hat: 'h_santa' }); S.tut = { done: 1 }; delete (S.mail || {}).xmas2026; delete S.xmasGift; }, [["nightstand",0,0],["bed",0,1,1],["wardrobe",3,0],["desk",5,0],["chair",5,1,2],["cubeShelf",7,0],["bookshelf",8,0],["fishTank",9,0],["floorLamp",10,0],["lightTree",11,0],["globeLamp",0,3],["sofa",0,4,1],["sideTable",0,7],["teddy",0,8],["piano",0,9,1],["bigPlant",0,11],["hydrangea",0,12],["rugJute",2,4],["coffeeTable",3,5,1],["candleSet",2,4],["armchair",4,6,3],["heater",3,3],["rugFur",6,4],["xmasTree",7,3],["giftPile",6,3],["giftPile",8,3],["catPlush",7,5],["fridge",12,2],["kitchen",12,3,1],["riceCooker",12,5],["barTable",10,4,1],["catTower",12,7],["lightTree",12,8],["guitar",12,10],["rugHeart",7,9],["kotatsu",7,9],["starLamp",9,9],["snowman",5,8],["beanbag",4,11],["moodLamp",3,10],["flowerPot",2,12],["plant",6,12],["rosePot",9,12],["bookPile",10,11],["dinoPlush",11,12],["lantern",12,12],["tulipLamp",2,9]]);
await p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('pagehide')); });
await p.waitForTimeout(1500); await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(6000);
for (let i = 0; i < 3; i++) await click('닫기', 300);
await p.evaluate((LANG) => {
  const st = document.createElement('style');
  st.textContent = `#adCap{position:fixed;left:0;right:0;top:15%;padding:10px 0 12px;z-index:2147483647;text-align:center;pointer-events:none;font-family:'Jua','Black Han Sans',sans-serif;line-height:1.15;color:#fff;
    background:linear-gradient(90deg,rgba(120,20,20,0),rgba(120,20,20,.72) 16%,rgba(120,20,20,.72) 84%,rgba(120,20,20,0));-webkit-text-stroke:1.5px #4a0f0f;paint-order:stroke fill;text-shadow:0 2px 0 #4a0f0f,0 0 12px rgba(0,0,0,.45);transform-origin:50% 50%}
  #adCap:empty{display:none} #adCap .s{display:block;font-size:18px;color:#ffeccc;margin-bottom:4px} #adCap .b{display:block;font-size:${LANG === 'en' ? 30 : 33}px} #adCap em{font-style:normal;color:#b8f5a0}
  #adSnow{position:fixed;inset:0;z-index:2147483645;pointer-events:none}
  #adEnd{position:fixed;inset:0;z-index:2147483646;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(circle at 50% 40%,#2f6a3a,#173d22);font-family:'Jua',sans-serif;color:#fff;text-align:center;padding:0 22px}
  #adEnd img{width:150px;height:150px;border-radius:34px;box-shadow:0 10px 30px rgba(0,0,0,.45);border:4px solid #fff} #adEnd .e{font-size:20px;color:#ffe08a} #adEnd .t{font-size:${LANG === 'en' ? 34 : 40}px;font-weight:900}
  #adEnd .g{margin-top:16px;font-size:26px;background:#d8433f;color:#fff;padding:10px 24px;border-radius:999px;box-shadow:0 4px 0 #8a2220} #adEnd .g em{font-style:normal;color:#ffe680} #adEnd .q{margin-top:8px;font-size:15px;color:#e8f3e0}`;
  document.head.appendChild(st);
  const c = document.createElement('div'); c.id = 'adCap'; document.body.appendChild(c);
  const e = document.createElement('div'); e.id = 'adEnd'; document.body.appendChild(e);
  // 눈 내리기 (가상 시계로 프레임마다 움직임)
  const cv = document.createElement('canvas'); cv.id = 'adSnow'; cv.width = 405 * 2; cv.height = 720 * 2; document.body.appendChild(cv);
  const g = cv.getContext('2d'); const fl = Array.from({ length: 70 }, () => ({ x: Math.random() * 810, y: Math.random() * 1440, r: 2 + Math.random() * 4, v: 1 + Math.random() * 2.2, w: Math.random() * 6.28 }));
  window.__snow = (on = true) => { g.clearRect(0, 0, 810, 1440); if (!on) return; g.fillStyle = 'rgba(255,255,255,.85)'; for (const f of fl) { f.y += f.v * 2; f.w += 0.05; f.x += Math.sin(f.w) * 0.8; if (f.y > 1450) { f.y = -10; f.x = Math.random() * 810; } g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.283); g.fill(); } };
  window.__cap = (html, k = 1, top) => { const el = document.getElementById('adCap'); el.style.top = top || '15%'; el.innerHTML = html || ''; const s = k < 1 ? 1.4 - 0.4 * (1 - Math.pow(1 - k, 3)) : 1; el.style.transform = `scale(${s})`; el.style.opacity = String(Math.min(1, k * 1.6)); };
  const h = [...document.querySelectorAll('button')].find(e => e.offsetParent && e.textContent.trim().startsWith('📋 오늘의 할 일')); if (h && h.textContent.includes('▲')) h.click();
}, LANG);
await p.evaluate(() => window.__start());
await p.evaluate(() => { for (let k = 0; k < 20; k++) window.__step(33.3); });
const capH = (html, delay = 0, top, snow = true) => async (i) => { const k = Math.max(0, Math.min(1, (i - delay) / 6)); await p.evaluate(([h, k, t, s]) => { window.__cap(h, k, t); window.__snow(s); }, [i >= delay ? html : '', k, top, snow]); };
const joy = async (dx, dy) => { await p.mouse.move(60, 545); await p.mouse.down(); await p.mouse.move(60 + dx, 545 + dy, { steps: 4 }); };
const enc = encoder(`${outDir}/kk_xmas_${LANG}.mp4`);
// ① 크리스마스 방 + 산타 모자 주인공 걷기
await shoot(p, enc, 3.6, async (i) => { if (i === 4) await joy(36, 8); if (i === 70) await p.mouse.up(); await capH(TXT.s1, 2)(i); });
// ② 우편함 산타 모자
await p.evaluate(() => KK.openMail()); await p.waitForTimeout(600);
await shoot(p, enc, 3.2, capH(TXT.s2, 2, '8%', false));
await p.evaluate(() => KK.closeModal()); await p.waitForTimeout(300);
// ③ 크리스마스 마켓 → ④ 산타 선물 받기
await p.evaluate(() => KK.openXmas()); await p.waitForTimeout(600);
await shoot(p, enc, 2.8, capH(TXT.s3, 2, '8%', false));
await clickStart('🎅 산타 선물 받기', 100);
await shoot(p, enc, 2.6, capH(TXT.s4, 0, '8%', false));
await p.evaluate(() => KK.closeModal()); await p.waitForTimeout(300);
// ⑤ 인테리어 시리즈
await p.evaluate(() => KK.openSeries()); await p.waitForTimeout(600);
await p.evaluate(() => { const r = [...document.querySelectorAll('.serRow')].find(e => e.textContent.includes('크리스마스')); r && r.scrollIntoView({ block: 'center' }); });
await shoot(p, enc, 2.8, capH(TXT.s5, 2, '8%', false));
await p.evaluate(() => KK.closeModal()); await p.waitForTimeout(300);
// ⑥ 엔딩
await p.evaluate((E) => { window.__cap(''); const e = document.getElementById('adEnd'); e.innerHTML = `<div class="e">${E.e}</div><img src="/icons/icon-512.png"><div class="t">${E.t}</div><div class="g">${E.g}</div><div class="q">${E.q}</div>`; e.style.display = 'flex'; }, TXT.end);
await p.waitForTimeout(500);
await shoot(p, enc, 3.2, async (i) => { await p.evaluate((i) => { const e = document.getElementById('adEnd'); e.style.opacity = String(Math.min(1, i / 8)); e.style.transform = `scale(${1.06 - 0.06 * Math.min(1, i / 10)})`; window.__snow(true); }, i); });
await enc.end(); await b.close(); console.log('done', LANG);
