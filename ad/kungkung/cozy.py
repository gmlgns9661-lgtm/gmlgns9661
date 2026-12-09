# 아기자기한 오르골/플럭 배경음악 합성 (원곡 · 저작권 걱정 없음)
import numpy as np, wave, sys
SR = 44100; BPM = 92; beat = 60 / BPM; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 20.5
n = int(SR * DUR); L = np.zeros(n); R = np.zeros(n)
def note(m): return 440 * 2 ** ((m - 69) / 12)
def pluck(t0, m, dur, vol, pan=0.0, bright=1.0):
    i0 = int(t0 * SR); ln = int(dur * SR)
    if i0 >= n: return
    ln = min(ln, n - i0); t = np.arange(ln) / SR; f = note(m)
    env = np.exp(-t * 3.2) * np.minimum(1, t / 0.004)
    s = (np.sin(2 * np.pi * f * t) + 0.35 * bright * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 6) + 0.12 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 9)) * env * vol
    L[i0:i0 + ln] += s * (1 - pan) * 0.8; R[i0:i0 + ln] += s * (1 + pan) * 0.8
def bell(t0, m, vol):   # 오르골 같은 종소리
    i0 = int(t0 * SR); ln = min(int(1.6 * SR), n - i0)
    if ln <= 0: return
    t = np.arange(ln) / SR; f = note(m)
    s = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 5)) * np.exp(-t * 2.5) * np.minimum(1, t / 0.002) * vol
    L[i0:i0 + ln] += s * 0.7; R[i0:i0 + ln] += s * 0.9
# C - Am - F - G (밝고 포근한 진행)
prog = [(60, [0, 4, 7]), (57, [0, 3, 7]), (53, [0, 4, 7]), (55, [0, 4, 7])]
mel = [[76, None, 79, 76, 74, None, 72, None], [72, None, 76, 72, 69, None, 67, None], [69, 72, 77, 76, 74, None, 72, 69], [71, None, 74, 72, 71, None, 67, None]]
bar = 4 * beat; t = 0.0; bi = 0
while t < DUR:
    root, iv = prog[bi % 4]
    pluck(t, root - 12, bar, 0.22, 0, 0.3); pluck(t + 2 * beat, root - 5, bar / 2, 0.12, 0, 0.3)   # 베이스
    for k in range(8):   # 아르페지오
        m = root + iv[[0, 1, 2, 1][k % 4]] + (12 if k >= 4 else 0)
        pluck(t + k * beat / 2, m, beat, 0.075, -0.4 + 0.1 * k, 0.7)
    if bi >= 1:   # 멜로디는 두 번째 마디부터
        for k, m in enumerate(mel[bi % 4]):
            if m: bell(t + k * beat / 2, m, 0.13)
    t += bar; bi += 1
mix = np.stack([L, R], 1)
# 살짝 잔향
d = int(0.18 * SR); mix[d:] += mix[:-d] * 0.25
fade = int(1.2 * SR); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]; mix[:int(0.05 * SR)] *= np.linspace(0, 1, int(0.05 * SR))[:, None]
mix /= np.max(np.abs(mix)) * 1.15
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
