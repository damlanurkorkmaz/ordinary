import os
OUT = '/home/claude/pirl/room'
os.makedirs(OUT, exist_ok=True)
VB = '0 0 390 470'
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{VB}">{body}</svg>'
def save(n, b): open(f'{OUT}/{n}.svg', 'w').write(svg(b))

SH = '<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#2B2420" opacity=".10"/>'
def shadow(x, y, rx, ry): return SH.format(x=x, y=y, rx=rx, ry=ry)

# ---------------- background ----------------
planks = ''.join(f'<path d="M0 {y} H390" stroke="#B8946A" stroke-width="1.5"/>' for y in (356, 384, 416, 452))
joints = ''.join(f'<path d="M{x} {y1} V{y2}" stroke="#B8946A" stroke-width="1.5"/>' for x, y1, y2 in
                 [(70, 332, 356), (230, 332, 356), (150, 356, 384), (330, 356, 384), (40, 384, 416), (260, 384, 416), (120, 416, 452), (300, 416, 452), (200, 452, 470)])
channels = ''.join(f'<path d="M{x} 222 V300" stroke="#8D9987" stroke-width="2"/>' for x in range(222, 380, 22))
bg = (
 '<rect width="390" height="332" fill="#E8E2D9"/><rect width="390" height="10" fill="#DED7CB"/>'
 '<rect y="332" width="390" height="138" fill="#C8A57B"/>' + planks + joints +
 '<rect y="324" width="390" height="9" fill="#F3EFE8"/><path d="M0 333 H390" stroke="#D8D0C3" stroke-width="1"/>'
 # window
 '<rect x="38" y="46" width="116" height="158" fill="#F4F0E9"/>'
 '<rect x="46" y="54" width="100" height="142" fill="#C3D5DE"/>'
 '<rect x="46" y="54" width="100" height="50" fill="#D3E1E7"/>'
 '<circle cx="74" cy="176" r="30" fill="#A6BDA6"/><circle cx="114" cy="186" r="26" fill="#94AE97"/><circle cx="92" cy="160" r="20" fill="#B3C8B1"/>'
 '<rect x="94" y="54" width="4" height="142" fill="#F4F0E9"/><rect x="46" y="122" width="100" height="4" fill="#F4F0E9"/>'
 '<rect x="32" y="202" width="128" height="7" fill="#EDE7DE"/><rect x="32" y="208" width="128" height="3" fill="#D9D1C5"/>'
 '<rect x="128" y="188" width="16" height="14" rx="2" fill="#B4613F"/>'
 '<ellipse cx="132" cy="182" rx="5" ry="9" fill="#6F8C69" transform="rotate(-20 132 182)"/><ellipse cx="141" cy="180" rx="5" ry="10" fill="#7E9B77" transform="rotate(18 141 180)"/>'
 '<rect x="22" y="40" width="148" height="3" rx="1.5" fill="#3A3836"/><circle cx="22" cy="41.5" r="3.5" fill="#3A3836"/><circle cx="170" cy="41.5" r="3.5" fill="#3A3836"/>'
 # prints
 '<rect x="226" y="76" width="56" height="70" fill="#3A3836"/><rect x="230" y="80" width="48" height="62" fill="#F7F4EF"/>'
 '<circle cx="254" cy="104" r="12" fill="#C9785B"/><rect x="240" y="118" width="28" height="12" fill="#8FA58A"/>'
 '<rect x="292" y="94" width="42" height="52" fill="#3A3836"/><rect x="296" y="98" width="34" height="44" fill="#F7F4EF"/>'
 '<path d="M302 132 Q313 106 324 132" fill="none" stroke="#8FA58A" stroke-width="4"/><path d="M302 112 H324" stroke="#D4A64A" stroke-width="3"/>'
 # rug
 '<path d="M44 398 L346 398 L380 464 L10 464 Z" fill="#DCD3C4"/>'
 '<path d="M56 404 L336 404 L364 458 L26 458 Z" fill="none" stroke="#C7BBA7" stroke-width="2"/>'
 '<path d="M80 431 H310" stroke="#C7BBA7" stroke-width="2" stroke-dasharray="6 6"/>'
 # basket
 + shadow(34, 347, 28, 4) +
 '<path d="M10 300 L58 300 L53 346 L15 346 Z" fill="#C9B38C"/>'
 '<path d="M12 312 H56 M13 324 H55 M14 336 H54" stroke="#B39C74" stroke-width="2"/>'
 '<path d="M22 300 V346 M34 300 V346 M46 300 V346" stroke="#B39C74" stroke-width="1.2" opacity=".7"/>'
 '<rect x="7" y="295" width="54" height="7" rx="3.5" fill="#B39C74"/>'
 # nightstand + lamp
 + shadow(149, 334, 34, 4) +
 '<rect x="120" y="266" width="58" height="66" fill="#7A5A43"/><rect x="116" y="261" width="66" height="7" rx="1.5" fill="#6A4C38"/>'
 '<rect x="126" y="274" width="46" height="18" rx="1.5" fill="#86664D"/><rect x="145" y="281" width="8" height="3" rx="1.5" fill="#D9C7A8"/>'
 '<rect x="126" y="298" width="46" height="28" fill="#4E392C"/>'
 '<rect x="144" y="236" width="4" height="25" fill="#3A3836"/><ellipse cx="146" cy="261" rx="11" ry="2.5" fill="#3A3836"/>'
 '<path d="M126 238 L166 238 L160 210 L132 210 Z" fill="#EFE6D6"/><path d="M160 210 L166 238 L156 238 L152 210 Z" fill="#E2D7C3"/>'
 # bed
 '<rect x="196" y="212" width="188" height="96" rx="12" fill="#9AA693"/>' + channels +
 '<path d="M200 306 L380 306 L398 384 L182 384 Z" fill="#ECE6DC"/>'
 '<rect x="182" y="384" width="216" height="22" fill="#E4DDD1"/>'
 '<rect x="178" y="406" width="222" height="16" rx="2" fill="#6E5240"/>'
 '<rect x="186" y="422" width="8" height="12" fill="#5A4334"/><rect x="384" y="422" width="8" height="12" fill="#5A4334"/>'
 + shadow(290, 436, 110, 5) +
 '<rect x="210" y="280" width="76" height="32" rx="13" fill="#FAF8F4"/><path d="M214 304 Q248 314 282 304 L282 306 Q248 318 214 306 Z" fill="#E4DED3"/>'
 '<rect x="294" y="280" width="76" height="32" rx="13" fill="#FAF8F4"/><path d="M298 304 Q332 314 366 304 L366 306 Q332 318 298 306 Z" fill="#E4DED3"/>'
)
save('bg', bg)

# ---------------- item layers ----------------
quilt = ''.join(f'<path d="M{200+i*30} 330 L{186+i*36} 384" stroke="#ECE6DB" stroke-width="1.5"/>' for i in range(1, 6))
save('duvet_tidy',
 '<path d="M199 318 L381 318 L398 384 L182 384 Z" fill="#F7F4EF"/>' + quilt +
 '<path d="M199 318 L381 318 L384 332 L196 332 Z" fill="#EAE4DA"/>'
 '<rect x="182" y="383" width="216" height="25" fill="#F1EDE6"/>'
 '<path d="M188 356 L392 356 L398 384 L182 384 Z" fill="#B4613F"/><rect x="182" y="383" width="216" height="20" fill="#A65839"/>'
 '<path d="M186 366 H394 M184 374 H396" stroke="#C9785B" stroke-width="2"/><path d="M182 392 H398" stroke="#C9785B" stroke-width="2"/>')
save('duvet_messy',
 shadow(178, 450, 56, 6) +
 '<path d="M230 330 C262 314 312 320 334 340 C356 358 346 382 318 388 C300 402 270 406 252 400 C242 422 222 442 192 448 C160 454 130 448 126 431 C122 414 140 404 160 400 C176 390 194 388 204 372 C198 350 208 336 230 330 Z" fill="#F5F1EA"/>'
 '<path d="M240 350 C262 362 292 357 314 347 M210 380 C232 394 252 392 274 384 M150 424 C172 432 192 428 212 416 M268 340 C276 356 270 370 258 378" fill="none" stroke="#DCD3C5" stroke-width="3" stroke-linecap="round"/>'
 '<path d="M330 362 C350 352 380 356 394 368 L396 392 C380 400 356 398 344 390 C334 384 326 372 330 362 Z" fill="#B4613F"/>'
 '<path d="M340 372 C356 380 374 380 390 374" fill="none" stroke="#9A5034" stroke-width="2.5" stroke-linecap="round"/>')
def cushion(x, y, rot):
    return (f'<g transform="translate({x} {y}) rotate({rot})"><rect x="0" y="0" width="68" height="30" rx="11" fill="#A3B09C"/>'
            f'<path d="M4 22 Q34 32 64 22 L64 24 Q34 36 4 24 Z" fill="#8E9C87"/><rect x="28" y="12" width="12" height="6" rx="3" fill="#8E9C87"/></g>')
save('pillow_tidy', cushion(256, 292, 0))
save('pillow_messy', shadow(56, 446, 36, 5) + cushion(20, 412, -14))
def book(x, y, w, h, c, rot=0, band='#F3EEE4'):
    return (f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="1.5" fill="{c}"/>'
            f'<rect x="{x+2}" y="{y+h-3}" width="{w-4}" height="2" fill="{band}"/></g>')
save('books_tidy',
 book(130, 316, 40, 8, '#B4613F') + book(132, 308, 36, 8, '#5F7A5B') + book(129, 300, 38, 8, '#D4A64A'))
save('books_messy',
 shadow(128, 464, 36, 4) +
 book(96, 450, 34, 10, '#5F7A5B', -18) + book(138, 452, 36, 10, '#D4A64A', 12) +
 '<path d="M108 444 L126 436 L144 444 L126 450 Z" fill="#F7F3EA"/><path d="M126 436 L126 450" stroke="#D9D1C2" stroke-width="1.5"/>'
 '<path d="M106 445 L126 452 L146 445 L146 448 L126 455 L106 448 Z" fill="#B4613F"/>'
 '<path d="M112 442 L122 438 M130 438 L140 442" stroke="#CFC6B5" stroke-width="1.2"/>')
def mug(x, y):
    return (f'<rect x="{x}" y="{y}" width="14" height="14" rx="2" fill="#C9785B"/><path d="M{x+14} {y+3} q6 0 6 4 q0 4 -6 4" fill="none" stroke="#C9785B" stroke-width="2.5"/>'
            f'<rect x="{x}" y="{y}" width="14" height="3" fill="#B4613F"/>')
save('mug_tidy', mug(162, 247))
save('mug_messy', '<ellipse cx="272" cy="434" rx="11" ry="3.5" fill="#8A6A48" opacity=".35"/>' + shadow(267, 427, 11, 3) + mug(260, 412) +
     '<ellipse cx="292" cy="438" rx="6" ry="2" fill="#8A6A48" opacity=".3"/>')
def shirt_flat():
    return ('<path d="M30 356 L50 351 Q58 360 66 351 L86 357 L97 372 L84 378 L82 393 L34 395 L32 380 L17 375 Z" fill="#7F93A8"/>'
            '<path d="M50 351 Q58 362 66 351 L64 351 Q58 357 52 351 Z" fill="#6B7F94"/>'
            '<path d="M44 370 Q58 378 74 368" fill="none" stroke="#6B7F94" stroke-width="2.5" stroke-linecap="round"/>')
save('clothes_messy', shadow(70, 398, 60, 5) + shirt_flat() +
 '<path d="M66 372 L118 364 L130 372 L124 383 L100 387 L136 393 L130 404 L72 399 Z" fill="#4E6178"/>'
 '<path d="M72 386 L124 383 M100 387 L74 392" stroke="#3F5066" stroke-width="1.8"/><circle cx="80" cy="378" r="1.5" fill="#D4A64A"/>'
 '<path d="M124 352 q10 -4 16 4 l-4 8 q-6 -4 -12 -2 Z" fill="#E8E2D9"/><path d="M124 352 q10 -4 16 4" fill="none" stroke="#5F7A5B" stroke-width="3"/>')
save('clothes_tidy',
 '<path d="M10 298 Q14 284 26 288 Q32 278 42 286 Q54 282 58 298 Z" fill="#7F93A8"/>'
 '<path d="M30 296 Q36 286 48 290 Q54 292 52 298 Z" fill="#4E6178"/>'
 '<path d="M54 296 Q64 300 62 316 L56 318 Q56 306 50 300 Z" fill="#7F93A8"/>')
def sneaker(x, y, rot=0, flip=False):
    sx = -1 if flip else 1
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({sx} 1)">'
            '<path d="M-24 4 Q-23 -6 -14 -7 L-4 -6 Q3 -13 12 -6 L20 -1 Q25 2 23 6 L-24 6 Z" fill="#F2EFE9"/>'
            '<rect x="-24" y="4" width="47" height="4" rx="2" fill="#3A3836"/>'
            '<path d="M-2 -6 l4 4 M2 -8 l4 4 M6 -8 l3 4" stroke="#B9B2A6" stroke-width="1.4" stroke-linecap="round"/>'
            '<path d="M-18 -2 Q-8 2 6 0" fill="none" stroke="#C9785B" stroke-width="2.5" stroke-linecap="round"/></g>')
save('shoes_messy', shadow(310, 452, 24, 4) + shadow(358, 462, 24, 4) + sneaker(310, 444, -24) + sneaker(356, 456, 18, True))
save('shoes_tidy', shadow(87, 351, 34, 3) + sneaker(80, 343) + sneaker(98, 347))
def curtain_open():
    return ('<path d="M24 43 L54 43 Q48 128 56 214 L24 214 Q28 128 24 43 Z" fill="#C7CDBE"/>'
            '<path d="M34 46 Q32 130 34 212 M44 46 Q42 130 46 212" stroke="#B3BAA9" stroke-width="2" fill="none"/>'
            '<path d="M168 43 L138 43 Q144 128 136 214 L168 214 Q164 128 168 43 Z" fill="#C7CDBE"/>'
            '<path d="M158 46 Q160 130 158 212 M148 46 Q150 130 146 212" stroke="#B3BAA9" stroke-width="2" fill="none"/>')
save('curtain_open',
 '<path d="M46 198 L146 198 L300 470 L110 470 Z" fill="#FFF3D6" opacity=".30"/>' + curtain_open())
folds = ''.join(f'<path d="M{x} 46 Q{x-2} 130 {x+1} 212" stroke="#B3BAA9" stroke-width="2" fill="none"/>' for x in (38, 54, 72, 88, 108, 124, 142, 156))
save('curtain_closed',
 '<path d="M24 43 L98 43 L98 214 L26 214 Z" fill="#C7CDBE"/><path d="M94 43 L168 43 L166 214 L94 214 Z" fill="#BFC6B5"/>' + folds +
 '<rect width="390" height="470" fill="#1C2130" opacity=".34"/>')
print(sorted(os.listdir(OUT)))

# preview compose
ORDER = ['duvet', 'pillow', 'books', 'mug', 'clothes', 'shoes', 'curtain']
def compose(state):
    body = open(f'{OUT}/bg.svg').read().split('>', 1)[1].rsplit('</svg>', 1)[0]
    for k in ORDER:
        body += open(f'{OUT}/{k}_{state[k]}.svg').read().split('>', 1)[1].rsplit('</svg>', 1)[0]
    return svg(body)
os.makedirs('/home/claude/pirl/prev', exist_ok=True)
open('/home/claude/pirl/prev/room_messy.svg', 'w').write(compose({k: ('closed' if k == 'curtain' else 'messy') for k in ORDER}))
open('/home/claude/pirl/prev/room_tidy.svg', 'w').write(compose({k: ('open' if k == 'curtain' else 'tidy') for k in ORDER}))
