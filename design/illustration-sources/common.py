import os
OUT = '/home/claude/pirl/adult'
os.makedirs(OUT, exist_ok=True)
def svg(vb, body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{body}</svg>'
def save(n, vb, b): open(f'{OUT}/{n}.svg', 'w').write(svg(vb, b))
def sh(x, y, rx, ry, o=.10): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#2B2420" opacity="{o}"/>'
INK = '#2F2D2A'

# ---------------- PETS (160) ----------------
def frame(bg='#EDE6DB'): return f'<circle cx="80" cy="80" r="76" fill="{bg}"/>'
def cat():
    c, d, l = '#C98B4F', '#A86E3A', '#F1E2CC'
    return (frame() + sh(80, 142, 40, 5) +
     f'<path d="M48 140 C44 112 52 92 70 86 L92 86 C110 92 118 112 114 140 Z" fill="{c}"/>'
     f'<path d="M66 138 C64 118 70 100 80 100 C90 100 96 118 94 138 Z" fill="{l}"/>'
     f'<path d="M52 108 q8 2 10 10 M110 108 q-8 2 -10 10 M54 124 q7 1 9 8 M108 124 q-7 1 -9 8" stroke="{d}" stroke-width="4" stroke-linecap="round" fill="none"/>'
     f'<path d="M110 138 C130 140 140 128 136 116 C134 110 128 112 130 118 C132 126 124 132 108 130 Z" fill="{c}"/>'
     f'<path d="M50 140 C70 146 120 146 116 136 C112 130 96 134 80 134 C66 134 52 132 50 140 Z" fill="{d}" opacity=".35"/>'
     f'<path d="M54 52 L50 22 L74 38 Z" fill="{c}"/><path d="M106 52 L110 22 L86 38 Z" fill="{c}"/>'
     f'<path d="M57 46 L55 30 L68 39 Z" fill="#D9A6A0"/><path d="M103 46 L105 30 L92 39 Z" fill="#D9A6A0"/>'
     f'<path d="M80 30 C104 30 116 46 116 62 C116 82 100 94 80 94 C60 94 44 82 44 62 C44 46 56 30 80 30 Z" fill="{c}"/>'
     f'<path d="M72 34 l2 10 M80 32 v12 M88 34 l-2 10" stroke="{d}" stroke-width="3.5" stroke-linecap="round"/>'
     f'<path d="M66 72 C70 68 90 68 94 72 C96 82 88 90 80 90 C72 90 64 82 66 72 Z" fill="{l}"/>'
     f'<path d="M60 62 q6 -5 12 0 q-6 4 -12 0 Z M88 62 q6 -5 12 0 q-6 4 -12 0 Z" fill="{INK}"/>'
     f'<path d="M77 72 h6 l-3 3 z" fill="#B9706A"/><path d="M80 75 v3" stroke="{INK}" stroke-width="1.5"/>')
def dog():
    c, d, l = '#D2B48C', '#A8875F', '#EFE3CF'
    return (frame('#E3E8DF') + sh(80, 142, 42, 5) +
     f'<path d="M50 140 C46 110 56 90 72 86 L88 86 C104 90 114 110 110 140 Z" fill="{c}"/>'
     f'<path d="M66 138 C64 116 72 102 80 102 C88 102 96 116 94 138 Z" fill="{l}"/>'
     f'<path d="M56 96 Q80 106 104 96 L104 103 Q80 113 56 103 Z" fill="#B4613F"/><circle cx="80" cy="110" r="4.5" fill="#D4A64A"/>'
     f'<path d="M80 26 C104 26 114 42 114 60 C114 80 100 92 80 92 C60 92 46 80 46 60 C46 42 56 26 80 26 Z" fill="{c}"/>'
     f'<path d="M50 34 C36 36 32 60 38 76 C42 84 52 80 54 70 C56 56 58 42 50 34 Z" fill="{d}"/>'
     f'<path d="M110 34 C124 36 128 60 122 76 C118 84 108 80 106 70 C104 56 102 42 110 34 Z" fill="{d}"/>'
     f'<path d="M64 70 C66 62 94 62 96 70 C98 82 90 90 80 90 C70 90 62 82 64 70 Z" fill="{l}"/>'
     f'<ellipse cx="80" cy="70" rx="7" ry="5" fill="{INK}"/><path d="M80 75 v5 M74 82 q6 4 12 0" stroke="{INK}" stroke-width="2" fill="none" stroke-linecap="round"/>'
     f'<circle cx="66" cy="56" r="3.6" fill="{INK}"/><circle cx="94" cy="56" r="3.6" fill="{INK}"/>'
     f'<path d="M60 49 q6 -3 11 0 M89 49 q6 -3 11 0" stroke="{d}" stroke-width="3" stroke-linecap="round" fill="none"/>')
def rabbit():
    c, d = '#CFC6BA', '#B3A898'
    return (frame('#EEE3E0') + sh(84, 142, 44, 5) +
     f'<circle cx="122" cy="122" r="10" fill="#F4F0EA"/>'
     f'<path d="M50 140 C44 116 56 92 86 90 C114 90 128 110 124 132 C122 140 114 142 104 142 Z" fill="{c}"/>'
     f'<path d="M60 140 C58 128 66 120 76 122 C84 124 84 136 80 142 Z" fill="{d}"/>'
     f'<path d="M66 50 C56 26 58 8 66 8 C76 8 80 30 78 52 Z" fill="{c}"/><path d="M68 44 C62 28 63 16 67 16 C71 16 73 30 72 44 Z" fill="#D9AFA8"/>'
     f'<path d="M80 50 C80 24 88 8 96 10 C104 12 98 34 88 54 Z" fill="{d}"/>'
     f'<path d="M72 46 C94 42 108 56 106 74 C104 92 88 100 72 98 C54 96 44 82 46 68 C48 56 58 48 72 46 Z" fill="{c}"/>'
     f'<circle cx="90" cy="66" r="3.6" fill="{INK}"/><path d="M104 76 q-3 3 -6 1" stroke="{INK}" stroke-width="2" fill="none" stroke-linecap="round"/>'
     f'<ellipse cx="105" cy="73" rx="2.6" ry="2" fill="#B9706A"/>')
def hamster():
    c, d, l = '#D9A36A', '#B9824B', '#F3E4CE'
    return (frame('#EBE7DD') + sh(80, 136, 46, 5) +
     f'<circle cx="62" cy="62" r="9" fill="{d}"/><circle cx="62" cy="62" r="4.5" fill="#D9AFA8"/>'
     f'<path d="M34 112 C30 80 52 58 82 58 C114 58 132 80 128 108 C126 128 108 136 80 136 C54 136 36 128 34 112 Z" fill="{c}"/>'
     f'<path d="M70 132 C60 120 66 100 84 98 C104 96 122 106 124 118 C120 130 104 136 80 136 Z" fill="{l}"/>'
     f'<ellipse cx="112" cy="94" rx="10" ry="7" fill="{l}"/>'
     f'<circle cx="104" cy="82" r="3.6" fill="{INK}"/><ellipse cx="124" cy="92" rx="2.6" ry="2" fill="#B9706A"/>'
     f'<path d="M96 118 q4 -4 8 0 M108 120 q4 -4 8 0" stroke="{d}" stroke-width="3" stroke-linecap="round" fill="none"/>'
     f'<ellipse cx="62" cy="136" rx="9" ry="3.5" fill="{d}"/><ellipse cx="98" cy="136" rx="9" ry="3.5" fill="{d}"/>')
for n, f in [('cat', cat), ('dog', dog), ('rabbit', rabbit), ('hamster', hamster)]:
    save(n, '0 0 160 160', f())

# ---------------- HOUSE (640x400) ----------------
def sleeping_cat(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})">'
            '<path d="M0 20 C0 6 16 0 34 2 C52 4 62 12 60 22 C58 28 50 30 30 30 C12 30 0 28 0 20 Z" fill="#C98B4F"/>'
            '<path d="M2 18 C-2 8 6 2 14 4 L12 -4 L20 2 L24 -2 L24 8 C26 16 20 24 10 24 C6 24 3 22 2 18 Z" fill="#C98B4F"/>'
            '<path d="M8 14 q3 2 6 0" stroke="#2F2D2A" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
            '<path d="M30 6 l2 8 M40 6 l1 8 M50 10 l-1 7" stroke="#A86E3A" stroke-width="3" stroke-linecap="round"/>'
            '<path d="M58 24 C64 28 58 34 44 32 C36 31 30 30 24 30" stroke="#C98B4F" stroke-width="6" stroke-linecap="round" fill="none"/></g>')
house = (
 sh(320, 390, 300, 8, .08) + '<rect x="486" y="52" width="30" height="70" fill="#2F2E2B"/>' +
 '<path d="M24 146 L320 26 L616 146 Z" fill="#3B3A37"/><path d="M60 146 L320 40 L580 146 Z" fill="#46443F"/>'
  '<circle cx="320" cy="96" r="20" fill="#C7D4DA"/><rect x="318" y="76" width="4" height="40" fill="#46443F"/>'
 '<rect x="40" y="146" width="560" height="236" fill="#F2EEE7"/>'
 '<rect x="40" y="262" width="560" height="12" fill="#E2DBD0"/><rect x="314" y="146" width="12" height="236" fill="#E2DBD0"/>'
 # kitchen
 '<rect x="52" y="158" width="262" height="104" fill="#E4E8DF"/>'
 '<rect x="52" y="248" width="262" height="14" fill="#C8A57B"/>'
 '<path d="M110 158 V176" stroke="#3B3A37" stroke-width="2"/><path d="M98 176 h24 l-4 10 h-16 Z" fill="#3B3A37"/><ellipse cx="110" cy="188" rx="9" ry="3" fill="#FFF3D6" opacity=".8"/>'
 '<path d="M182 158 V172" stroke="#3B3A37" stroke-width="2"/><path d="M170 172 h24 l-4 10 h-16 Z" fill="#3B3A37"/>'
 '<rect x="64" y="200" width="174" height="10" fill="#B88E62"/>'
 '<rect x="64" y="210" width="174" height="38" fill="#8FA58A"/><path d="M122 212 v34 M180 212 v34" stroke="#7E9479" stroke-width="2"/>'
 '<rect x="112" y="226" width="6" height="2" fill="#D9C7A8"/><rect x="126" y="226" width="6" height="2" fill="#D9C7A8"/><rect x="170" y="226" width="6" height="2" fill="#D9C7A8"/><rect x="186" y="226" width="6" height="2" fill="#D9C7A8"/>'
 '<rect x="200" y="166" width="52" height="4" fill="#B88E62"/>'
 '<rect x="204" y="152" width="10" height="14" rx="2" fill="#EFE6D6"/><rect x="218" y="154" width="10" height="12" rx="2" fill="#D4A64A"/><rect x="232" y="150" width="12" height="16" rx="2" fill="#B4613F"/>'
 '<path d="M140 200 h30 v-14 q0 -5 -5 -5 h-20 q-5 0 -5 5 Z" fill="#B4613F"/><path d="M138 182 h34" stroke="#3B3A37" stroke-width="3" stroke-linecap="round"/>'
 '<path d="M150 176 q-4 -6 0 -12 M160 176 q-4 -6 0 -12" stroke="#C3CBC0" stroke-width="2" fill="none" stroke-linecap="round"/>'
 '<rect x="80" y="188" width="14" height="12" fill="#F2EEE7"/><path d="M87 188 q-10 -8 -6 -18 q8 6 6 18 Z" fill="#5F7A5B"/><path d="M87 188 q8 -12 2 -20 q-6 8 -2 20 Z" fill="#6F8C69"/>'
 '<rect x="256" y="164" width="46" height="84" rx="3" fill="#F7F4EF"/><path d="M256 192 h46" stroke="#E2DBD0" stroke-width="2"/><rect x="262" y="174" width="3" height="10" fill="#B9B2A6"/><rect x="262" y="200" width="3" height="16" fill="#B9B2A6"/>'
 # living
 '<rect x="326" y="158" width="262" height="104" fill="#ECE5DA"/>'
 '<rect x="326" y="248" width="262" height="14" fill="#B8946A"/>'
 '<rect x="350" y="174" width="44" height="54" fill="#3B3A37"/><rect x="353" y="177" width="38" height="48" fill="#F7F4EF"/><circle cx="372" cy="196" r="9" fill="#B4613F"/><rect x="360" y="208" width="24" height="10" fill="#8FA58A"/>'
 '<path d="M548 248 V196 Q548 172 520 170" stroke="#3B3A37" stroke-width="3" fill="none"/><path d="M508 168 h24 l-4 10 h-16 Z" fill="#D4A64A"/><rect x="540" y="246" width="16" height="3" fill="#3B3A37"/>'
 '<ellipse cx="460" cy="256" rx="96" ry="6" fill="#D9CFBF"/>'
 '<rect x="404" y="200" width="124" height="30" rx="8" fill="#D8CFC0"/>'
 '<rect x="396" y="222" width="140" height="22" rx="6" fill="#E6DED1"/><rect x="396" y="212" width="16" height="32" rx="6" fill="#D8CFC0"/><rect x="520" y="212" width="16" height="32" rx="6" fill="#D8CFC0"/>'
 '<rect x="404" y="244" width="4" height="8" fill="#3B3A37"/><rect x="524" y="244" width="4" height="8" fill="#3B3A37"/>'
 '<rect x="416" y="204" width="28" height="20" rx="5" fill="#B4613F" transform="rotate(-6 430 214)"/>'
 '<rect x="486" y="204" width="28" height="20" rx="5" fill="#8FA58A" transform="rotate(6 500 214)"/>'
 + sleeping_cat(446, 196, .7) +
 '<rect x="336" y="228" width="18" height="20" fill="#B4613F"/>'
 '<path d="M345 228 C330 214 332 192 340 188 C346 200 346 214 345 228 Z" fill="#5F7A5B"/><path d="M345 228 C358 210 362 196 354 186 C346 198 344 214 345 228 Z" fill="#6F8C69"/>'
 # bathroom (needs attention)
 '<rect x="52" y="274" width="262" height="96" fill="#DCDFDC"/>'
 '<rect x="52" y="356" width="262" height="14" fill="#C9CEC9"/>'
 '<path d="M52 300 H314 M52 326 H314" stroke="#CDD2CD" stroke-width="2"/>'
 '<rect x="88" y="282" width="40" height="30" rx="15" fill="#C3CED2"/><circle cx="100" cy="292" r="3" fill="#B0A89C" opacity=".7"/><circle cx="114" cy="302" r="2.4" fill="#B0A89C" opacity=".7"/>'
 '<path d="M86 320 h44 q0 12 -22 12 q-22 0 -22 -12 Z" fill="#F7F4EF"/><rect x="104" y="332" width="8" height="24" fill="#F7F4EF"/>'
 '<rect x="164" y="314" width="138" height="8" rx="4" fill="#EDEAE4"/>'
 '<path d="M170 322 h126 v4 q0 28 -28 28 h-70 q-28 0 -28 -28 Z" fill="#F7F4EF"/>'
 '<rect x="186" y="352" width="6" height="6" fill="#3B3A37"/><rect x="274" y="352" width="6" height="6" fill="#3B3A37"/>'
 '<path d="M290 314 V288 q0 -8 -8 -8 h-10" stroke="#3B3A37" stroke-width="3" fill="none"/><rect x="262" y="278" width="12" height="6" rx="1" fill="#3B3A37"/>'
 '<path d="M144 356 C140 344 150 336 160 340 C166 346 172 340 176 348 C178 352 176 356 174 356 Z" fill="#8FA58A"/>'
 '<rect x="134" y="350" width="8" height="6" rx="1" fill="#D4A64A" transform="rotate(-70 138 353)"/><rect x="226" y="348" width="7" height="10" rx="2" fill="#B4613F" transform="rotate(80 229 353)"/>'
 '<circle cx="70" cy="362" r="2" fill="#A39C90"/><circle cx="210" cy="364" r="1.6" fill="#A39C90"/><circle cx="300" cy="362" r="2" fill="#A39C90"/><circle cx="240" cy="364" r="1.4" fill="#A39C90"/>'
 '<rect x="52" y="274" width="262" height="96" fill="#8C8A82" opacity=".10"/>'
 # bedroom
 '<rect x="326" y="274" width="262" height="96" fill="#EFE5E0"/>'
 '<rect x="326" y="356" width="262" height="14" fill="#C8A57B"/>'
 '<rect x="344" y="286" width="44" height="36" fill="#F7F4EF"/><rect x="348" y="290" width="36" height="28" fill="#C3D5DE"/><rect x="364" y="290" width="3" height="28" fill="#F7F4EF"/>'
 '<rect x="400" y="328" width="28" height="28" fill="#7A5A43"/><rect x="404" y="334" width="20" height="8" fill="#86664D"/>'
 '<rect x="412" y="310" width="3" height="18" fill="#3B3A37"/><path d="M404 312 h20 l-3 -12 h-14 Z" fill="#EFE6D6"/>'
 '<rect x="440" y="292" width="140" height="44" rx="8" fill="#9AA693"/>'
 '<rect x="436" y="326" width="148" height="20" rx="3" fill="#F7F4EF"/><path d="M470 326 h114 v20 h-114 Z" fill="#B4613F"/><rect x="470" y="326" width="114" height="4" fill="#A65839"/>'
 '<rect x="446" y="316" width="30" height="12" rx="5" fill="#FAF8F4"/>'
 '<rect x="436" y="346" width="148" height="8" fill="#6E5240"/>')
save('house', '0 0 640 400', house)
save('kitchen', '48 150 270 116', house)

# ---------------- WARDROBE before/after (652x280) ----------------
def shirt(x, y, c, d, rot=0):
    return (f'<g transform="translate({x} {y}) rotate({rot})">'
            f'<path d="M0 0 q0 -8 6 -8 q6 0 5 7" fill="none" stroke="#3B3A37" stroke-width="2"/>'
            f'<path d="M-22 11 L0 1 L22 11" fill="none" stroke="#9C7652" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M-12 7 L-24 16 L-19 32 L-12 28 L-12 80 L12 80 L12 28 L19 32 L24 16 L12 7 Q0 14 -12 7 Z" fill="{c}"/>'
            f'<path d="M4 11 L12 7 L12 80 L4 80 Z" fill="{d}" opacity=".45"/>'
            f'<path d="M-6 8 L0 18 L6 8 Z" fill="{d}"/>'
            f'<path d="M0 18 V80" stroke="{d}" stroke-width="1.5"/></g>')
def folded(x, y, w, c, d):
    return f'<rect x="{x}" y="{y}" width="{w}" height="11" rx="2" fill="{c}"/><rect x="{x}" y="{y+8}" width="{w}" height="3" fill="{d}" opacity=".6"/>'
P = [('#EFE6D6', '#D8CCB8'), ('#D4A64A', '#B88C34'), ('#B4613F', '#954E32'), ('#8FA58A', '#728A6D'), ('#5E708A', '#4A5A70'), ('#3B3A37', '#2A2927')]
wb = ('<rect width="652" height="280" fill="#EDE7DE"/><rect x="326" width="326" height="280" fill="#E8EBE4"/>'
 '<rect x="16" y="14" width="294" height="254" rx="4" fill="#B8946A"/><rect x="24" y="22" width="278" height="238" fill="#E6DBCB"/>'
 '<rect x="342" y="14" width="294" height="254" rx="4" fill="#B8946A"/><rect x="350" y="22" width="278" height="238" fill="#EFE6D8"/>'
 '<rect x="28" y="40" width="270" height="4" rx="2" fill="#3B3A37"/><rect x="354" y="40" width="270" height="4" rx="2" fill="#3B3A37"/>'
 '<rect x="24" y="192" width="278" height="6" fill="#B8946A"/><rect x="350" y="192" width="278" height="6" fill="#B8946A"/>'
 + shirt(64, 48, *P[4], -16) + shirt(110, 48, *P[1], 10) + shirt(168, 48, *P[2], -5) + shirt(224, 48, *P[5], 18) +
 '<g transform="translate(272 48) rotate(30)"><path d="M0 0 q0 -8 6 -8 q6 0 5 7" fill="none" stroke="#3B3A37" stroke-width="2"/><path d="M-22 11 L0 1 L22 11" fill="none" stroke="#9C7652" stroke-width="4" stroke-linecap="round"/></g>'
 + sh(100, 258, 76, 4) +
 '<path d="M30 258 Q30 236 56 232 Q74 216 104 228 Q132 220 146 240 Q160 248 156 258 Z" fill="#8FA58A"/>'
 '<path d="M64 244 Q84 252 106 242 M100 232 Q112 238 128 234" stroke="#728A6D" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
 '<path d="M140 236 Q170 232 186 246 L180 256 Q162 246 142 250 Z" fill="#8FA58A"/><path d="M182 244 l10 4 -4 10 -10 -4 Z" fill="#728A6D"/>'
 '<path d="M22 258 Q26 244 44 246 L54 258 Z" fill="#EFE6D6"/>'
 '<path d="M206 258 L222 236 L240 240 L232 252 L252 254 L250 260 Z" fill="#5E708A"/>'
 '<path d="M262 250 q8 -10 16 -4 l10 10 q-2 4 -8 4 Z" fill="#B4613F"/>'
 + ''.join(shirt(386 + i * 45, 48, c, d) for i, (c, d) in enumerate(P)) +
 '<rect x="362" y="214" width="100" height="44" rx="3" fill="#C9B38C"/><path d="M362 226 h100 M362 240 h100" stroke="#B39C74" stroke-width="2"/>'
 '<path d="M372 214 q4 -14 12 -12 l2 12 Z M392 214 q4 -14 12 -12 l2 12 Z M412 214 q4 -14 12 -12 l2 12 Z M432 214 q4 -14 12 -12 l2 12 Z" fill="#EFE6D6"/>'
 + ''.join(folded(480, 248 - i * 12, 62, c, d) for i, (c, d) in enumerate(P[:4]))
 + ''.join(folded(554, 248 - i * 12, 62, c, d) for i, (c, d) in enumerate(P[2:])) +
 '<path d="M326 0 V280" stroke="#FFFFFF" stroke-width="4"/>')
save('wardrobe', '0 0 652 280', wb)

# ---------------- task icons (64) ----------------
def jar(x, lid):
    return f'<rect x="{x}" y="22" width="15" height="32" rx="3" fill="#F7F4EF"/><rect x="{x}" y="16" width="15" height="7" rx="1.5" fill="{lid}"/><rect x="{x+2}" y="32" width="11" height="9" fill="#E2DBD0"/><rect x="{x}" y="44" width="15" height="10" fill="{lid}" opacity=".35"/>'
save('i-spice', '0 0 64 64', jar(6, '#B4613F') + jar(25, '#8FA58A') + jar(44, '#D4A64A') + '<rect x="2" y="54" width="60" height="3" fill="#B8946A"/>')
bk = ''.join(f'<rect x="{6+i*10}" y="{54-h}" width="9" height="{h}" fill="{c}"/><rect x="{6+i*10}" y="{58-h}" width="9" height="2" fill="#F7F4EF" opacity=".6"/>'
             for i, (c, h) in enumerate([('#B4613F', 40), ('#D4A64A', 34), ('#8FA58A', 44), ('#5E708A', 38), ('#3B3A37', 42)]))
save('i-books', '0 0 64 64', bk + '<rect x="52" y="20" width="7" height="34" fill="#EFE6D6" transform="rotate(10 55 54)"/><rect x="2" y="54" width="60" height="3" fill="#B8946A"/>')
save('i-cable', '0 0 64 64', '<path d="M28 18 C12 22 12 42 26 44 C40 46 50 38 44 30 C38 22 22 32 30 40 C36 46 48 52 56 46" fill="none" stroke="#3B3A37" stroke-width="4" stroke-linecap="round"/>'
     '<rect x="22" y="6" width="14" height="14" rx="3" fill="#F7F4EF"/><rect x="26" y="1" width="2.5" height="6" fill="#3B3A37"/><rect x="31" y="1" width="2.5" height="6" fill="#3B3A37"/>'
     '<path d="M42 48 l10 -8 l8 4 l-4 10 l-8 2 Z" fill="#D4A64A"/>')
save('i-fridge', '0 0 64 64', '<rect x="14" y="4" width="36" height="56" rx="4" fill="#F7F4EF"/><rect x="14" y="22" width="36" height="2" fill="#E2DBD0"/>'
     '<rect x="18" y="10" width="2.5" height="8" fill="#B9B2A6"/><rect x="20" y="28" width="24" height="7" rx="1" fill="#8FA58A"/><rect x="20" y="38" width="24" height="7" rx="1" fill="#D4A64A"/><rect x="20" y="48" width="24" height="7" rx="1" fill="#B4613F"/>')
print(sorted(os.listdir(OUT)))
