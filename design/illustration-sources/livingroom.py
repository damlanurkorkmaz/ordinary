import os
OUT = '/home/claude/pirl/salon'
os.makedirs(OUT, exist_ok=True)
def svg(b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 470">{b}</svg>'
def save(n, b): open(f'{OUT}/{n}.svg', 'w').write(svg(b))
def sh(x, y, rx, ry, o=.10): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#2B2420" opacity="{o}"/>'
INK = '#3B3A37'
planks = ''.join(f'<path d="M0 {y} H390" stroke="#B8946A" stroke-width="1.5"/>' for y in (344, 372, 404, 440))
bg = (
 '<rect width="390" height="322" fill="#E6E0D6"/><rect y="322" width="390" height="148" fill="#C8A57B"/>' + planks +
 '<rect y="316" width="390" height="8" fill="#F3EFE8"/>'
 # door + hooks + coat
 '<rect x="10" y="118" width="62" height="200" fill="#F3EFE8"/><rect x="16" y="124" width="50" height="194" fill="#D9CFC0"/><circle cx="58" cy="226" r="3" fill="#B39C74"/>'
 '<rect x="80" y="148" width="40" height="4" rx="2" fill="#7A5A43"/><circle cx="88" cy="154" r="2.5" fill=INK/><circle cx="112" cy="154" r="2.5" fill=INK/>'.replace('=INK', f'="{INK}"') +
 '<path d="M84 154 L80 210 L96 214 L94 154 Z" fill="#5E708A"/>'
 # window
 '<rect x="286" y="56" width="88" height="150" fill="#F4F0E9"/><rect x="292" y="62" width="76" height="138" fill="#C3D5DE"/><rect x="292" y="62" width="76" height="48" fill="#D3E1E7"/>'
 '<circle cx="320" cy="170" r="22" fill="#A6BDA6"/><circle cx="350" cy="182" r="18" fill="#94AE97"/><rect x="328" y="62" width="4" height="138" fill="#F4F0E9"/>'
 '<path d="M280 52 L300 52 Q296 130 302 212 L280 212 Z" fill="#EFEAE2" opacity=".9"/><path d="M380 52 L360 52 Q364 130 358 212 L380 212 Z" fill="#EFEAE2" opacity=".9"/>'
 '<rect x="276" y="50" width="108" height="3" fill="' + INK + '"/>'
 # art
 '<rect x="150" y="96" width="96" height="66" fill="' + INK + '"/><rect x="154" y="100" width="88" height="58" fill="#F7F4EF"/>'
 '<path d="M160 150 Q186 112 210 140 Q222 124 236 150 Z" fill="#8FA58A"/><circle cx="222" cy="116" r="8" fill="#C9785B"/>'
 # plant corner
 + sh(352, 322, 22, 3) +
 '<path d="M336 296 h32 l-4 26 h-24 Z" fill="#E7E2D9"/>'
 '<path d="M352 296 C334 280 328 254 334 238 C348 248 354 272 352 296 Z" fill="#5F7A5B"/><path d="M352 296 C368 276 378 254 372 236 C358 248 350 270 352 296 Z" fill="#6F8C69"/><path d="M352 296 C350 270 356 248 352 228 C344 248 344 272 352 296 Z" fill="#7E9B77"/>'
 # basket for toys
 + sh(90, 324, 18, 3) + '<path d="M74 298 h32 l-3 26 h-26 Z" fill="#C9B38C"/><path d="M75 308 h30 M76 316 h28" stroke="#B39C74" stroke-width="2"/><rect x="72" y="294" width="36" height="6" rx="3" fill="#B39C74"/>'
 # rug
 '<path d="M64 352 L330 352 L366 452 L28 452 Z" fill="#DCD3C4"/><path d="M76 360 L318 360 L348 444 L46 444 Z" fill="none" stroke="#C7BBA7" stroke-width="2"/>'
 # sofa
 + sh(206, 318, 112, 5) +
 '<rect x="112" y="226" width="188" height="48" rx="16" fill="#CFC4B3"/>'
 '<rect x="104" y="262" width="204" height="34" rx="10" fill="#DDD3C3"/><path d="M206 264 v30" stroke="#CFC4B3" stroke-width="2"/>'
 '<rect x="94" y="246" width="24" height="56" rx="10" fill="#CFC4B3"/><rect x="294" y="246" width="24" height="56" rx="10" fill="#CFC4B3"/>'
 '<rect x="108" y="302" width="6" height="14" fill="' + INK + '"/><rect x="298" y="302" width="6" height="14" fill="' + INK + '"/>'
 # coffee table
 + sh(206, 404, 76, 4) +
 '<rect x="136" y="366" width="140" height="10" rx="3" fill="#9C7652"/><rect x="136" y="374" width="140" height="4" fill="#86664D"/>'
 '<rect x="146" y="378" width="6" height="26" fill="#86664D"/><rect x="260" y="378" width="6" height="26" fill="#86664D"/><rect x="150" y="392" width="112" height="4" fill="#86664D" opacity=".7"/>'
 # lamp
 '<path d="M330 316 V150 Q330 120 300 118" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M286 114 h26 l-4 12 h-18 Z" fill="#D4A64A"/><rect x="322" y="314" width="18" height="4" rx="2" fill="' + INK + '"/>')
save('bg', bg)

def cushion(x, y, rot, c, d):
    return (f'<g transform="translate({x} {y}) rotate({rot})"><rect x="0" y="0" width="42" height="30" rx="9" fill="{c}"/>'
            f'<path d="M3 22 Q21 30 39 22 L39 24 Q21 33 3 24 Z" fill="{d}"/><circle cx="21" cy="14" r="2.5" fill="{d}"/></g>')
save('cushions_tidy', cushion(128, 236, -6, '#B4613F', '#954E32') + cushion(244, 236, 6, '#8FA58A', '#728A6D'))
save('cushions_messy', sh(86, 394, 44, 4) + cushion(44, 360, -24, '#B4613F', '#954E32') + cushion(86, 366, 18, '#8FA58A', '#728A6D'))
save('blanket_tidy', '<path d="M290 246 h30 v40 h-30 Z" fill="#5E708A"/><path d="M290 254 h30 M290 262 h30" stroke="#EFE6D6" stroke-width="2"/><path d="M290 284 h30 v6 h-30 Z" fill="#4A5A70"/>')
save('blanket_messy', '<path d="M168 268 C176 248 204 246 222 256 C238 250 252 262 246 276 C252 290 230 298 210 292 C190 298 166 292 168 268 Z" fill="#5E708A"/>'
     '<path d="M180 270 C196 278 214 276 232 266 M196 258 C204 266 216 266 226 260" stroke="#4A5A70" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
     '<path d="M184 284 h52" stroke="#EFE6D6" stroke-width="2" opacity=".7"/>')
save('table_tidy',
 '<rect x="160" y="358" width="54" height="8" rx="2" fill="' + INK + '"/>'
 '<rect x="168" y="346" width="12" height="12" rx="2" fill="#F7F4EF"/><path d="M174 346 v-4" stroke="#D4A64A" stroke-width="2"/>'
 '<rect x="190" y="350" width="18" height="8" rx="1" fill="#EFE6D6"/>'
 '<rect x="226" y="358" width="34" height="5" fill="#B4613F"/><rect x="228" y="353" width="30" height="5" fill="#8FA58A"/><rect x="227" y="348" width="32" height="5" fill="#EFE6D6"/>')
save('table_messy',
 '<path d="M146 362 L176 356 L180 366 L150 368 Z" fill="#EFE6D6"/><path d="M150 360 l24 -4" stroke="#C9BEAC" stroke-width="1.2"/>'
 '<rect x="184" y="352" width="12" height="14" rx="2" fill="#C9785B"/><path d="M196 355 q5 0 5 4 q0 4 -5 4" fill="none" stroke="#C9785B" stroke-width="2"/>'
 '<rect x="206" y="356" width="12" height="10" rx="2" fill="#F7F4EF" transform="rotate(70 212 361)"/>'
 '<path d="M224 362 q12 -10 26 0 Z" fill="#E7E2D9"/><circle cx="232" cy="358" r="2" fill="#D4A64A"/><circle cx="240" cy="357" r="2" fill="#D4A64A"/><circle cx="244" cy="360" r="1.6" fill="#D4A64A"/>'
 '<rect x="254" y="360" width="20" height="5" rx="2" fill="' + INK + '" transform="rotate(-14 264 362)"/>'
 '<circle cx="230" cy="372" r="1.5" fill="#D4A64A"/><circle cx="160" cy="372" r="1.3" fill="#D4A64A"/>')
def shoe(x, y, rot=0, c='#F2EFE9'):
    return (f'<g transform="translate({x} {y}) rotate({rot})"><path d="M-18 3 Q-17 -5 -10 -6 L-2 -5 Q3 -10 10 -5 L15 -1 Q19 2 17 5 L-18 5 Z" fill="{c}"/>'
            f'<rect x="-18" y="3" width="35" height="3" rx="1.5" fill="{INK}"/></g>')
save('shoes_tidy', '<rect x="14" y="320" width="58" height="6" rx="2" fill="#B39C74"/>' + shoe(30, 314) + shoe(50, 316) +
     '<path d="M98 154 q-8 24 2 40 h16 q8 -16 0 -40 Z" fill="#B4613F"/>')
save('shoes_messy', sh(64, 440, 50, 4) + shoe(38, 424, -30) + shoe(84, 434, 160) +
     '<path d="M74 404 q-4 -18 12 -20 q16 2 14 20 Z" fill="#B4613F" transform="rotate(-70 88 398)"/><path d="M80 386 q8 -10 16 0" fill="none" stroke="#954E32" stroke-width="2"/>')
save('rack_tidy', '')
save('rack_messy', sh(342, 334, 44, 4) +
 '<path d="M300 330 L318 240 M384 330 L366 240 M318 240 H366 M306 300 H378 M311 272 H373" stroke="#B9B9B4" stroke-width="3" fill="none" stroke-linecap="round"/>'
 '<path d="M322 240 v34 h14 v-34 Z" fill="#EFE6D6"/><path d="M342 240 v46 h16 v-46 Z" fill="#8FA58A"/><path d="M314 272 v22 h10 v-22 Z" fill="#B4613F"/>'
 '<path d="M348 272 v24 h8 v-24 Z M360 272 v20 h8 v-20 Z" fill="#5E708A"/>')
save('toys_tidy', '<circle cx="84" cy="292" r="7" fill="#D4A64A"/><path d="M92 294 q6 -10 12 -2" stroke="#B4613F" stroke-width="4" fill="none" stroke-linecap="round"/>')
save('toys_messy', sh(250, 444, 52, 3) +
 '<circle cx="214" cy="430" r="9" fill="#D4A64A"/><path d="M208 424 q6 6 12 0" stroke="#B88C34" stroke-width="1.5" fill="none"/>'
 '<path d="M240 438 q12 -14 26 -4 q10 8 24 -2" stroke="#B4613F" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="240" cy="438" r="4" fill="#954E32"/><circle cx="290" cy="432" r="4" fill="#954E32"/>'
 '<g transform="rotate(-20 286 416)"><rect x="270" y="412" width="30" height="7" rx="3.5" fill="#EFE6D6"/><circle cx="270" cy="412" r="5" fill="#EFE6D6"/><circle cx="270" cy="420" r="5" fill="#EFE6D6"/><circle cx="300" cy="412" r="5" fill="#EFE6D6"/><circle cx="300" cy="420" r="5" fill="#EFE6D6"/></g>')
ORDER = ['cushions', 'blanket', 'table', 'shoes', 'rack', 'toys']
def comp(st):
    body = open(f'{OUT}/bg.svg').read().split('>', 1)[1].rsplit('</svg>', 1)[0]
    for k in ORDER: body += open(f'{OUT}/{k}_{st}.svg').read().split('>', 1)[1].rsplit('</svg>', 1)[0]
    return svg(body)
open('/home/claude/pirl/prev/s_m.svg', 'w').write(comp('messy')); open('/home/claude/pirl/prev/s_t.svg', 'w').write(comp('tidy'))
print(sorted(os.listdir(OUT)))
