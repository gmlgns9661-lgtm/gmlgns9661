# 징글벨 (퍼블릭 도메인 멜로디, 1857) 오르골 · 썰매 방울 편곡 — 직접 합성
import numpy as np, wave, sys
SR = 44100; DUR = float(sys.argv[2]); BPM = 132; bt = 60 / BPM
n = int(SR * DUR); L = np.zeros(n); R = np.zeros(n)
def nf(m): return 440 * 2 ** ((m - 69) / 12)
def add(i0, s, pan=0):
    if i0 >= n: return
    s = s[:n - i0]; L[i0:i0 + len(s)] += s * (1 - pan * .5); R[i0:i0 + len(s)] += s * (1 + pan * .5)
def bell(t, m, v):
    ln = int(1.4 * SR); tt = np.arange(ln) / SR; f = nf(m)
    s = (np.sin(2*np.pi*f*tt) + .45*np.sin(2*np.pi*f*2.76*tt)*np.exp(-tt*6) + .2*np.sin(2*np.pi*f*5.4*tt)*np.exp(-tt*10)) * np.exp(-tt*2.6) * np.minimum(1, tt/.002) * v
    add(int(t*SR), s, .2)
def pluck(t, m, d, v):
    ln = int(d*SR); tt = np.arange(ln)/SR; f = nf(m)
    s = (np.sin(2*np.pi*f*tt) + .3*np.sin(2*np.pi*2*f*tt)*np.exp(-tt*5)) * np.exp(-tt*3) * np.minimum(1, tt/.004) * v
    add(int(t*SR), s, -.3)
def sleigh(t, v):
    ln = int(.12*SR); tt = np.arange(ln)/SR; rng = np.random.default_rng(int(t*1000))
    s = rng.standard_normal(ln) * np.exp(-tt*35) * v
    s = s - np.convolve(s, np.ones(6)/6, 'same')   # 고음만
    add(int(t*SR), s, .4)
E,D,C,G,F,A,B = 76,74,72,67,77,81,71
# 징글벨 후렴: E E E- / E E E- / E G C D E--- / F F F F F E E E / E D D E D- G- / (반복) ... G G F D C---
mel = [(E,1),(E,1),(E,2),(E,1),(E,1),(E,2),(E,1),(G,1),(C,1.5),(D,.5),(E,4),
       (F,1),(F,1),(F,1.5),(F,.5),(F,1),(E,1),(E,1),(E,.5),(E,.5),(E,1),(D,1),(D,1),(E,1),(D,2),(G,2),
       (E,1),(E,1),(E,2),(E,1),(E,1),(E,2),(E,1),(G,1),(C,1.5),(D,.5),(E,4),
       (F,1),(F,1),(F,1.5),(F,.5),(F,1),(E,1),(E,1),(E,.5),(E,.5),(G,1),(G,1),(F,1),(D,1),(C,4)]
t = 0.4
chords = [60,60,65,60,62,67,60,60,60,60,65,60,67,60]
for k,(m,d) in enumerate(mel):
    bell(t, m, .16); t += d*bt
total = t
bar = 4*bt; tb = 0.4; ci = 0
while tb < min(total, DUR):
    r = chords[ci % len(chords)]
    pluck(tb, r-24, bar, .2); pluck(tb+2*bt, r-17, bar/2, .12)
    for k in range(4): pluck(tb + k*bt, r + [0,4,7,12][k], bt, .06)
    tb += bar; ci += 1
k = 0.4
while k < DUR - 1: sleigh(k, .06 if int((k-.4)/bt) % 2 else .035); k += bt/2
mix = np.stack([L,R],1); d = int(.16*SR); mix[d:] += mix[:-d]*.22
fd = int(1.3*SR); mix[-fd:] *= np.linspace(1,0,fd)[:,None]
mix /= np.max(np.abs(mix))*1.15
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
print('melody len', round(total,1))
