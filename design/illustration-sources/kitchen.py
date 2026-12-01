import os
OUT = '/home/claude/pirl/kitchen'
os.makedirs(OUT, exist_ok=True)
def svg(b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 470">{b}</svg>'
def save(n, b): open(f'{OUT}/{n}.svg', 'w').write(svg(b))
def sh(x, y, rx, ry, o=.10): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#2B2420" opacity="{o}"/>'
SAGE, SAGED, WOOD, INK = '#8FA58A', '#7E9479', '#CDB897', '#3B3A37'

tiles = ''
for r, y in enumerate(range(300, 470, 34)):
    for c, x in enumerate(range(-17 if r % 2 else 0, 390, 34)):
        if (r + c) % 2 == 0:
            tiles += f'<rect x="{x}" y="{y}" width="34" height="34" fill="#D9D3C7"/>'
bg = (
 '<rect width="390" height="300" fill="#E3E0D8"/>'
 '<rect y="300" width="390" height="170" fill="#CCC5B8"/>' + tiles +
 '<rect y="122" width="390" height="78" fill="#EDEAE3"/>'
 + ''.join(f'<path d="M0 {y} H390" stroke="#E0DCD3" stroke-width="1"/>' for y in (141, 161, 181))
 + ''.join(f'<path d="M{x} 122 V200" stroke="#E0DCD3" stroke-width="1"/>' for x in range(20, 390, 40)) +
 # window dusk
 '<rect x="146" y="30" width="108" height="92" fill="#F4F0E9"/>'
 '<rect x="152" y="36" width="96" height="80" fill="#4A5570"/><rect x="152" y="66" width="96" height="26" fill="#8C8098"/><rect x="152" y="92" width="96" height="24" fill="#D7A88A"/>'
 '<circle cx="222" cy="98" r="9" fill="#F0C79A"/><path d="M152 108 Q176 98 200 108 T248 106 V116 H152 Z" fill="#3E4656"/>'
 '<rect x="198" y="36" width="4" height="80" fill="#F4F0E9"/>'
 # fridge
 + sh(32, 302, 32, 3) +
 '<rect x="2" y="34" width="60" height="266" rx="3" fill="#F2F0EB"/><path d="M2 128 H62" stroke="#DDD8CF" stroke-width="2"/>'
 '<rect x="52" y="80" width="3" height="34" rx="1.5" fill="#B9B2A6"/><rect x="52" y="140" width="3" height="50" rx="1.5" fill="#B9B2A6"/>'
 # uppers
 '<rect x="66" y="30" width="76" height="86" fill="' + SAGE + '"/><path d="M104 30 V116" stroke="' + SAGED + '" stroke-width="2"/><rect x="96" y="96" width="2" height="12" fill="#D9C7A8"/><rect x="110" y="96" width="2" height="12" fill="#D9C7A8"/>'
 '<rect x="258" y="30" width="132" height="86" fill="' + SAGE + '"/><path d="M302 30 V116 M346 30 V116" stroke="' + SAGED + '" stroke-width="2"/>'
 '<rect x="66" y="116" width="76" height="4" fill="#F7E9C9" opacity=".8"/><rect x="258" y="116" width="132" height="4" fill="#F7E9C9" opacity=".8"/>'
 # base run
 '<rect x="62" y="210" width="328" height="90" fill="' + SAGE + '"/>'
 + ''.join(f'<path d="M{x} 214 V298" stroke="{SAGED}" stroke-width="2"/>' for x in (120, 160, 240, 280)) +
 '<rect x="98" y="226" width="14" height="2" fill="#D9C7A8"/><rect x="128" y="226" width="14" height="2" fill="#D9C7A8"/><rect x="190" y="226" width="20" height="2" fill="#D9C7A8"/>'
 '<rect x="62" y="296" width="328" height="6" fill="#6E7D69"/>'
 # oven
 '<rect x="288" y="216" width="94" height="78" rx="2" fill="#3F3E3B"/><rect x="298" y="236" width="74" height="44" rx="2" fill="#2A2927"/><rect x="298" y="238" width="74" height="10" fill="#F2B880" opacity=".18"/>'
 '<rect x="296" y="222" width="78" height="4" rx="2" fill="#B9B2A6"/>'
 # counter top + sink + cooktop
 '<rect x="60" y="200" width="330" height="12" fill="' + WOOD + '"/><rect x="60" y="210" width="330" height="2" fill="#B8A07C"/>'
 '<rect x="168" y="200" width="64" height="5" rx="2" fill="#9EA39E"/>'
 '<path d="M200 200 V176 Q200 166 210 166 Q218 166 218 174" fill="none" stroke="#9EA39E" stroke-width="4" stroke-linecap="round"/>'
 '<rect x="292" y="196" width="86" height="5" rx="1" fill="#2A2927"/>'
 '<ellipse cx="314" cy="196" rx="12" ry="1.8" fill="#4A4946"/><ellipse cx="354" cy="196" rx="12" ry="1.8" fill="#4A4946"/>'
 # pendant
 
 # table + chair
 + sh(130, 446, 104, 5) +
 '<rect x="40" y="318" width="14" height="76" rx="3" fill="#7A5A43"/><rect x="38" y="352" width="34" height="5" fill="#86664D"/>'
 '<rect x="30" y="366" width="200" height="10" rx="2" fill="#B88E62"/><rect x="30" y="374" width="200" height="4" fill="#9C7652"/>'
 '<rect x="42" y="378" width="7" height="64" fill="#9C7652"/><rect x="212" y="378" width="7" height="64" fill="#9C7652"/>'
 '<rect x="92" y="378" width="6" height="60" fill="#86664D" opacity=".7"/><rect x="162" y="378" width="6" height="60" fill="#86664D" opacity=".7"/>'
 # bin body
 + sh(336, 446, 28, 4) +
 '<path d="M312 368 H360 L356 444 H316 Z" fill="#B9B9B4"/><path d="M344 368 H360 L356 444 H342 Z" fill="#A3A39E"/>'
 '<rect x="326" y="440" width="20" height="6" rx="2" fill="' + INK + '"/>')
save('bg', bg)

def plate(x, y, w=22, c='#F7F4EF', d='#E2DBD0'): return f'<ellipse cx="{x}" cy="{y}" rx="{w/2}" ry="3" fill="{c}"/><ellipse cx="{x}" cy="{y+1.5}" rx="{w/2}" ry="2" fill="{d}"/>'
save('dishes_messy',
 '<rect x="172" y="182" width="24" height="20" rx="2" fill="#F7F4EF" transform="rotate(-12 184 192)"/>'
 '<rect x="192" y="186" width="26" height="16" rx="2" fill="#E8E2D7" transform="rotate(14 205 194)"/>'
 '<path d="M210 182 h16 v16 q0 4 -4 4 h-8 q-4 0 -4 -4 Z" fill="#B4613F"/><path d="M226 186 q6 0 6 5 q0 5 -6 5" fill="none" stroke="#B4613F" stroke-width="2.5"/>'
 + plate(150, 197, 26) + plate(150, 193, 24) + plate(150, 189, 22) +
 '<path d="M240 180 h24 v14 q0 6 -6 6 h-12 q-6 0 -6 -6 Z" fill="#6E6D69"/><path d="M262 184 h12" stroke="#3B3A37" stroke-width="3" stroke-linecap="round"/>'
 '<rect x="244" y="176" width="16" height="4" rx="2" fill="#8E8D88"/>'
 '<path d="M178 180 l4 -10 M186 180 l2 -12" stroke="#B9B2A6" stroke-width="2" stroke-linecap="round"/>')
save('dishes_tidy',
 '<rect x="92" y="196" width="56" height="4" rx="1" fill="#B9B2A6"/><path d="M94 196 V186 M146 196 V186" stroke="#B9B2A6" stroke-width="2"/>'
 + ''.join(f'<rect x="{98+i*9}" y="{170 + (i%2)*2}" width="4" height="26" rx="2" fill="#F7F4EF"/>' for i in range(5))
 + '<path d="M138 196 v-14 h8 v14" fill="#B4613F"/>')
save('counter_messy',
 '<rect x="72" y="194" width="58" height="6" rx="2" fill="#B88E62"/>'
 '<path d="M80 190 q10 -8 22 -2 q4 4 -2 6 h-18 Z" fill="#D9B27A"/><path d="M84 190 q8 -4 16 0" stroke="#B88E62" stroke-width="1.5" fill="none"/>'
 + ''.join(f'<circle cx="{x}" cy="{y}" r="1.4" fill="#C49A63"/>' for x, y in [(106, 196), (112, 197), (118, 195), (124, 197), (136, 198), (142, 196), (66, 198)]) +
 '<ellipse cx="248" cy="203" rx="14" ry="2.5" fill="#B9A98A" opacity=".6"/>'
 '<rect x="134" y="182" width="12" height="16" rx="2" fill="#D4A64A" transform="rotate(70 140 190)"/>')
save('counter_tidy',
 '<rect x="72" y="150" width="34" height="50" rx="6" fill="#B88E62" transform="rotate(-6 89 200)"/><circle cx="89" cy="158" r="3" fill="#9C7652"/>'
 '<rect x="250" y="184" width="14" height="16" rx="2" fill="#F7F4EF"/><rect x="250" y="180" width="14" height="5" rx="1" fill="#D4A64A"/>')
save('stove_messy',
 '<path d="M300 186 h34 v6 q0 4 -4 4 h-26 q-4 0 -4 -4 Z" fill="#3B3A37"/><path d="M334 190 h22" stroke="#3B3A37" stroke-width="3.5" stroke-linecap="round"/>'
 '<path d="M304 186 q10 -4 26 0" fill="#9C6A3E"/>'
 + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#9C6A3E" opacity=".8"/>' for x, y, r in [(296, 180, 1.6), (362, 178, 1.6), (372, 190, 1.4), (348, 184, 1.2), (288, 194, 1.4), (342, 170, 1.2)])
 + '<path d="M312 180 q-4 -6 0 -12 M322 180 q-4 -6 0 -12" stroke="#B9B2A6" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>')
save('stove_tidy',
 '<path d="M342 196 q-2 -18 12 -20 q14 2 12 20 Z" fill="#E7E2D9"/><rect x="348" y="172" width="12" height="4" rx="2" fill="#3B3A37"/><path d="M366 184 q8 -2 6 8" fill="none" stroke="#3B3A37" stroke-width="2.5"/>')
save('table_messy',
 plate(70, 362, 30) + plate(150, 363, 30) +
 '<path d="M62 360 q8 -4 14 -1" stroke="#B4613F" stroke-width="2" fill="none" stroke-linecap="round"/>'
 '<rect x="98" y="342" width="10" height="22" rx="2" fill="#C3D5DE" opacity=".8"/><rect x="186" y="336" width="10" height="28" rx="3" fill="#5F7A5B"/><rect x="189" y="330" width="4" height="7" fill="#5F7A5B"/>'
 '<path d="M116 364 q4 -10 14 -8 q8 2 6 8 Z" fill="#EFE6D6"/><path d="M120 360 q6 -3 12 0" stroke="#D8CCB8" stroke-width="1.5" fill="none"/>'
 '<rect x="168" y="348" width="9" height="16" rx="2" fill="#C3D5DE" opacity=".8" transform="rotate(80 172 356)"/>'
 '<circle cx="90" cy="365" r="1.2" fill="#9C7652"/><circle cx="174" cy="365" r="1.2" fill="#9C7652"/>')
save('table_tidy',
 '<rect x="96" y="362" width="68" height="4" rx="1" fill="#E7E2D9"/>'
 '<path d="M124 362 q-4 -10 2 -18 h8 q6 8 2 18 Z" fill="#F2EEE7"/>'
 '<path d="M130 344 q-8 -20 -18 -28 M130 344 q2 -22 12 -30 M128 330 q-8 -2 -12 -8 M132 326 q8 -2 10 -10" stroke="#6F8C69" stroke-width="2" fill="none" stroke-linecap="round"/>'
 '<circle cx="112" cy="316" r="3" fill="#6F8C69"/><circle cx="142" cy="314" r="3" fill="#6F8C69"/>')
save('trash_messy',
 '<path d="M308 368 L312 338 L362 334 L360 368 Z" fill="#D9D6CF"/>'
 '<path d="M314 340 q8 -16 20 -10 q12 -10 22 4 q2 10 -4 14 Z" fill="#4A4946"/><path d="M322 330 l6 -6 l4 6" fill="#EFE6D6"/>'
 
 '<path d="M316 364 l-6 -30 l40 -16" fill="none" stroke="#A3A39E" stroke-width="4" stroke-linecap="round"/>'
 '<rect x="322" y="440" width="10" height="6" rx="2" fill="#4A4946" transform="rotate(30 327 443)"/><path d="M288 452 q8 -6 14 0" stroke="#EFE6D6" stroke-width="4" fill="none" stroke-linecap="round"/>')
save('trash_tidy', '<path d="M310 368 Q336 356 362 368 Z" fill="#A3A39E"/><rect x="308" y="366" width="56" height="4" rx="2" fill="#8E8E89"/>')
save('towel_messy', sh(262, 462, 30, 3) + '<path d="M232 458 q10 -14 30 -10 q22 -4 30 6 q-6 8 -30 8 q-20 2 -30 -4 Z" fill="#B4613F"/><path d="M244 452 q16 4 36 -2" stroke="#9A5034" stroke-width="2" fill="none"/>')
save('towel_tidy', '<path d="M312 222 h26 v46 h-26 Z" fill="#B4613F"/><path d="M312 222 h26 v6 h-26 Z" fill="#9A5034"/><path d="M312 258 h26 M312 262 h26" stroke="#E8C7B8" stroke-width="1.5"/>')
print(sorted(os.listdir(OUT)))
ORDER = ['dishes', 'counter', 'stove', 'table', 'trash', 'towel']
def comp(st):
    body = open(f'{OUT}/bg.svg').read().split('>', 1)[1].rsplit('</svg>', 1)[0]
    for k in ORDER: body += open(f'{OUT}/{k}_{st}.svg').read().split('>', 1)[1].rsplit('</svg>', 1)[0]
    return svg(body)
open('/home/claude/pirl/prev/k_m.svg', 'w').write(comp('messy')); open('/home/claude/pirl/prev/k_t.svg', 'w').write(comp('tidy'))
