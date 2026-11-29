// 장면 준비 (페이지 안에서 실행)
export const setupBattle = (o) => {
  const { cls, ch, st, el = 'fire', boost = 8, lv = 14, t0 } = o;
  const d = Save.data;
  d.cls = cls; d.perf = 'high'; d.selDiff = o.diff ?? 2; d.autoPick = true; d.autoSkill = true; Perf.autoDrop = 0; Perf.apply(); Perf.watch = () => {};
  const ws = Object.keys(WEAPONS).filter(id => WEAPONS[id].cls === cls).sort((a, b) => gradeIdx(WEAPONS[b].grade) - gradeIdx(WEAPONS[a].grade));
  const w = o.weapon || ws[0]; d.owned[w] = true; d.equip[cls].weapon = w; d.wlevel[w] = 10;
  if (el) { d.elements = d.elements || {}; d.elements[el] = Math.max(1, d.elements[el] || 0) || 1; d.equip[cls].element = el; }
  UI.game = null; UI.startGame(ch, st);
  const g = UI.game; window.__g = g;
  if (t0) { g.time = t0; if (t0 > 100) g.midSpawned = g.midDone = true; }
  g.autoPick = true; g.autoSkill = true; try { UI.refreshAuto(); } catch (e) {}
  g.onLevelUp = (c) => { const r = g.recommend(c); Promise.resolve().then(() => { document.getElementById('scrLevel').classList.add('hidden'); g.pickUpgrade(c[r.idx].id); }); };
  const ob = g.baseDmg.bind(g); g.baseDmg = () => ob() * boost;
  if (lv) { g.level += lv; g.pending = (g.pending || 0) + lv; g.openLevelUp(); }
  window.__god = setInterval(() => { if (UI.game && UI.game.hero) { UI.game.hero.hp = UI.game.hero.maxHp; } }, 30);
  document.getElementById('scrLevel').classList.add('hidden');
  return { w, name: WEAPONS[w].name, grade: WEAPONS[w].grade };
};
