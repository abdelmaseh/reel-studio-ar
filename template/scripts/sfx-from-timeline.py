#!/usr/bin/env python3
"""Cut-synced SFX from the SAME timeline.json that drives the cuts. No bed.
timeline.json: {"total": s, "cuts": [{"t": s}], "hits": [{"t": s, "kind": "pop|tick"}]}
Usage: python3 scripts/sfx-from-timeline.py timeline.json vo.wav out.wav [--vol 0.25] [--lead 0.033]
Whoosh on every cut (lead = fires slightly before the cut), soft pop on every hit. Loudness-normalised."""
import json, subprocess, sys, os
a = sys.argv[1:]; vol = 0.25; lead = 1 / 30
if '--vol' in a: i = a.index('--vol'); vol = float(a[i + 1]); del a[i:i + 2]
if '--lead' in a: i = a.index('--lead'); lead = float(a[i + 1]); del a[i:i + 2]
tl, vo, out = a
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'sfx', 'sounds')
W = os.path.join(S, 'whoosh', 'whoosh_air_1.wav'); P = os.path.join(S, 'pop', 'pop_1.wav')
d = json.load(open(tl)); ev = [(c['t'] - lead, W, vol) for c in d['cuts'] if c['t'] > 0.05] + [(h['t'] - 0.02, P, vol * 0.5) for h in d.get('hits', [])]
cmd = ['ffmpeg', '-y', '-v', 'error', '-i', vo]; f = ''; lab = '[0:a]'
for n, (t, s, v) in enumerate(ev):
    ms = max(0, int(t * 1000)); cmd += ['-i', s]; f += f'[{n + 1}:a]adelay={ms}|{ms},volume={v}[s{n}];'; lab += f'[s{n}]'
f += lab + f'amix=inputs={len(ev) + 1}:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11[o]'
subprocess.run(cmd + ['-filter_complex', f, '-map', '[o]', '-ar', '48000', '-t', str(d['total']), out], check=True)
print(f'{len(ev)} sfx placed from timeline -> {out}')
