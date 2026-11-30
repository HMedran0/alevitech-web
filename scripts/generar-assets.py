"""Genera los assets vectoriales de ALEVITECH (SVG): logo, ilustraciones y portadas.

Uso:  pip install fonttools brotli
      python scripts/generar-assets.py
Salida: assets/marca/svg/. Exportar a PNG HD, por ejemplo:  rsvg-convert -w 2400 archivo.svg -o archivo.png
El wordmark se convierte a trazos desde Space Grotesk 700 (src/fonts/SpaceGrotesk-Variable.woff2).
"""
import math, random, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "marca", "svg")
os.makedirs(OUT, exist_ok=True)

C = dict(bg="#060A13", s1="#0B1220", s2="#111A2E", line="#1E2A44", cyan="#22D3EE", cyanL="#67E8F9",
         cyanD="#0891B2", blue="#3B82F6", blueD="#1D4ED8", orange="#FB923C", orangeD="#F97316",
         orangeL="#FDBA74", text="#E6EDF7", muted="#94A3B8", violet="#8B5CF6")

def save(name, body, w, h, bg=None):
    bgr = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    with open(f"{OUT}/{name}.svg", "w") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{bgr}{body}</svg>')

def pts(p): return " ".join(f"{x:.2f},{y:.2f}" for x, y in p)

# ---------------- Isotipo ----------------
LEFT = [(10, 112), (54, 14), (74, 14), (32, 112)]
RIGHT = [(74, 14), (118, 112), (98, 112), (66, 32)]
BAR = [(18, 92), (112, 56), (104, 70), (26, 100)]

ISO_DEFS = f'''<defs>
<linearGradient id="gL" x1="0" y1="1" x2="0.6" y2="0"><stop offset="0" stop-color="{C['cyanD']}"/><stop offset="1" stop-color="{C['cyanL']}"/></linearGradient>
<linearGradient id="gR" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="{C['cyan']}"/><stop offset="1" stop-color="{C['blue']}"/></linearGradient>
<linearGradient id="gB" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="{C['orangeD']}"/><stop offset="1" stop-color="{C['orangeL']}"/></linearGradient>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
</defs>'''

def isotipo(tx=0, ty=0, s=1.0, glow=True, depth=True):
    def T(p): return [(tx + x * s, ty + y * s) for x, y in p]
    g = []
    if depth:
        d = (5 * s, 4 * s)
        for poly, col in ((RIGHT, "#1E3A8A"), (LEFT, "#0E4F66")):
            g.append(f'<polygon points="{pts([(x+d[0], y+d[1]) for x, y in T(poly)])}" fill="{col}"/>')
    g.append(f'<polygon points="{pts(T(RIGHT))}" fill="url(#gR)"/>')
    g.append(f'<polygon points="{pts(T(LEFT))}" fill="url(#gL)"/>')
    if glow:
        g.append(f'<polygon points="{pts(T(BAR))}" fill="{C["orange"]}" opacity="0.75" filter="url(#glow)"/>')
    g.append(f'<polygon points="{pts(T(BAR))}" fill="url(#gB)"/>')
    return "".join(g)

# ---------------- Wordmark (Space Grotesk 700 -> paths) ----------------
font = TTFont(os.path.join(ROOT, "src", "fonts", "SpaceGrotesk-Variable.woff2"))
if "fvar" in font:
    from fontTools.varLib.instancer import instantiateVariableFont
    font = instantiateVariableFont(font, {"wght": 700})
gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font["head"].unitsPerEm
hmtx = font["hmtx"]

def word(text, x, y, size, color, tracking=0.04):
    sc = size / upm; out = []; cx = x
    for ch in text:
        gn = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        tp = TransformPen(pen, (sc, 0, 0, -sc, cx, y))
        gs[gn].draw(tp)
        out.append(f'<path d="{pen.getCommands()}" fill="{color}"/>')
        cx += hmtx[gn][0] * sc + size * tracking
    return "".join(out), cx - size * tracking - x

def wordmark(x, y, size, light=True):
    a, wa = word("ALEVI", x, y, size, C["text"] if light else C["s1"])
    b, wb = word("TECH", x + wa + size * 0.04, y, size, C["cyan"] if light else C["cyanD"])
    return a + b, wa + wb + size * 0.04

# Isotipo solo
save("alevitech-isotipo", ISO_DEFS + isotipo(), 132, 124)
# App icon / favicon
icon = ISO_DEFS + f'<rect width="512" height="512" rx="112" fill="{C["s1"]}"/><rect x="1.5" y="1.5" width="509" height="509" rx="110" fill="none" stroke="{C["line"]}" stroke-width="3"/>' + isotipo(108, 118, 2.3)
save("alevitech-app-icon", icon, 512, 512)
# Horizontal (fondo oscuro y claro)
for light, nm in ((True, "alevitech-logo-horizontal-oscuro"), (False, "alevitech-logo-horizontal-claro")):
    wm, ww = wordmark(150, 92, 78, light)
    W = int(150 + ww + 10)
    save(nm, ISO_DEFS + isotipo(0, 0, 1.0) + wm, W, 124)
# Vertical
wm, ww = wordmark(0, 0, 64, True)
vw = int(ww + 20)
wm, _ = wordmark(10, 330, 64, True)
save("alevitech-logo-vertical", ISO_DEFS + isotipo((vw - 132 * 2) / 2, 10, 2.0) + wm, vw, 350)

# ---------------- Extrusión 3D genérica ----------------
def extrude(poly, d, front, side, back, hl=None):
    n = len(poly); g = []
    backp = [(x + d[0], y + d[1]) for x, y in poly]
    g.append(f'<polygon points="{pts(backp)}" fill="{back}"/>')
    # orientación del polígono
    area = sum(poly[i][0]*poly[(i+1)%n][1] - poly[(i+1)%n][0]*poly[i][1] for i in range(n))
    for i in range(n):
        p, q = poly[i], poly[(i+1) % n]
        ex, ey = q[0]-p[0], q[1]-p[1]
        nx, ny = (ey, -ex) if area > 0 else (-ey, ex)
        if nx*d[0] + ny*d[1] > 0:
            g.append(f'<polygon points="{pts([p, q, (q[0]+d[0], q[1]+d[1]), (p[0]+d[0], p[1]+d[1])])}" fill="{side}"/>')
    g.append(f'<polygon points="{pts(poly)}" fill="{front}"/>')
    if hl:
        g.append(f'<polyline points="{pts([poly[1], poly[2]])}" stroke="{hl}" stroke-width="3" opacity="0.8" fill="none"/>')
    return "".join(g)

# ---------------- Hero ----------------
def hero():
    W, H = 1600, 1200; random.seed(7); g = []
    g.append(f'''<defs>
<linearGradient id="hL" x1="0" y1="1" x2="0.6" y2="0"><stop offset="0" stop-color="{C['cyanD']}"/><stop offset="1" stop-color="{C['cyanL']}"/></linearGradient>
<linearGradient id="hR" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="{C['cyan']}"/><stop offset="1" stop-color="{C['blue']}"/></linearGradient>
<linearGradient id="hB" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="{C['orangeD']}"/><stop offset="1" stop-color="{C['orangeL']}"/></linearGradient>
<linearGradient id="side1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E4F66"/><stop offset="1" stop-color="#062433"/></linearGradient>
<linearGradient id="side2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1E3A8A"/><stop offset="1" stop-color="#0B1640"/></linearGradient>
<linearGradient id="side3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9A3412"/><stop offset="1" stop-color="#431407"/></linearGradient>
<radialGradient id="halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{C['cyan']}" stop-opacity="0.45"/><stop offset="1" stop-color="{C['cyan']}" stop-opacity="0"/></radialGradient>
<radialGradient id="haloO" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{C['orange']}" stop-opacity="0.55"/><stop offset="1" stop-color="{C['orange']}" stop-opacity="0"/></radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient>
<mask id="floor"><rect x="0" y="760" width="{W}" height="440" fill="url(#fade)"/></mask>
<filter id="b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="b20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
</defs>''')
    # suelo en perspectiva
    fl = []
    vx, vy = 800, 760
    for i in range(-16, 17):
        fl.append(f'<line x1="{vx}" y1="{vy}" x2="{vx + i*130}" y2="{H}" />')
    for k in range(1, 9):
        y = vy + (H - vy) * (k / 8) ** 1.8
        fl.append(f'<line x1="0" y1="{y:.1f}" x2="{W}" y2="{y:.1f}"/>')
    g.append(f'<g mask="url(#floor)" stroke="{C["cyan"]}" stroke-opacity="0.35" stroke-width="1.4">{"".join(fl)}</g>')
    # halos
    g.append(f'<ellipse cx="800" cy="560" rx="560" ry="460" fill="url(#halo)"/>')
    g.append(f'<ellipse cx="830" cy="640" rx="420" ry="200" fill="url(#haloO)"/>')
    # órbitas
    g.append(f'<g fill="none" transform="rotate(-14 800 600)">'
             f'<ellipse cx="800" cy="600" rx="640" ry="170" stroke="{C["cyan"]}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="2 14" stroke-linecap="round"/>'
             f'<ellipse cx="800" cy="600" rx="520" ry="130" stroke="{C["cyan"]}" stroke-opacity="0.25" stroke-width="1.5"/>'
             f'<ellipse cx="800" cy="600" rx="700" ry="200" stroke="{C["orange"]}" stroke-opacity="0.25" stroke-width="1.5" stroke-dasharray="80 30 4 30"/>'
             f'<circle cx="1320" cy="600" r="7" fill="{C["cyanL"]}"/><circle cx="1320" cy="600" r="18" fill="{C["cyan"]}" opacity="0.5" filter="url(#b8)"/>'
             f'<circle cx="140" cy="660" r="6" fill="{C["orangeL"]}"/><circle cx="140" cy="660" r="16" fill="{C["orange"]}" opacity="0.6" filter="url(#b8)"/></g>')
    # A extruida
    s, tx, ty = 7.0, 800 - 64 * 7.0, 140
    T = lambda p: [(tx + x * s, ty + y * s) for x, y in p]
    d = (34, 26)
    g.append(f'<polygon points="{pts(T(BAR))}" fill="{C["orange"]}" opacity="0.8" filter="url(#b20)" transform="translate(10 10)"/>')
    g.append(extrude(T(RIGHT), d, "url(#hR)", "url(#side2)", "#0B1640", C["cyanL"]))
    g.append(extrude(T(LEFT), d, "url(#hL)", "url(#side1)", "#062433", "#CFFAFE"))
    g.append(extrude(T(BAR), (18, 14), "url(#hB)", "url(#side3)", "#431407", "#FFEDD5"))
    # brillo superior
    g.append(f'<circle cx="{tx+64*s}" cy="{ty+14*s}" r="10" fill="#fff" opacity="0.9" filter="url(#b8)"/>')
    # partículas
    for _ in range(110):
        x, y = random.uniform(40, W-40), random.uniform(40, 1000)
        if abs(x-800) < 330 and 120 < y < 940: continue
        r = random.choice([1.2, 1.6, 2.2, 3])
        col = C["orangeL"] if random.random() < 0.18 else C["cyanL"]
        g.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="{col}" opacity="{random.uniform(.3,.9):.2f}"/>')
    # HUD
    for cx, cy, r in ((230, 260, 70), (1380, 300, 54), (1290, 980, 40)):
        ticks = "".join(f'<line x1="{cx + (r+6)*math.cos(a):.1f}" y1="{cy + (r+6)*math.sin(a):.1f}" x2="{cx + (r+14)*math.cos(a):.1f}" y2="{cy + (r+14)*math.sin(a):.1f}"/>' for a in [i*math.pi/12 for i in range(24)])
        g.append(f'<g fill="none" stroke="{C["cyan"]}" stroke-opacity="0.5" stroke-width="1.5"><circle cx="{cx}" cy="{cy}" r="{r}" stroke-dasharray="{r*1.6:.0f} {r*0.5:.0f}"/><circle cx="{cx}" cy="{cy}" r="{r*0.55:.0f}" stroke-opacity="0.3"/>{ticks}</g>')
    save("hero-a-3d", "".join(g), W, H)

hero()

# ---------------- Isométrico ----------------
COS, SIN = math.cos(math.pi/6), math.sin(math.pi/6)
def mk_iso(ox, oy, s):
    def P(x, y, z): return (ox + (x - y) * COS * s, oy + (x + y) * SIN * s - z * s)
    return P

def box(P, x, y, z, w, d, h, top, left, right, stroke=None, op=1):
    t = [P(x, y, z+h), P(x+w, y, z+h), P(x+w, y+d, z+h), P(x, y+d, z+h)]
    l = [P(x, y+d, z), P(x+w, y+d, z), P(x+w, y+d, z+h), P(x, y+d, z+h)]
    r = [P(x+w, y, z), P(x+w, y+d, z), P(x+w, y+d, z+h), P(x+w, y, z+h)]
    st = f' stroke="{stroke}" stroke-width="1.2" stroke-linejoin="round"' if stroke else ""
    return (f'<g opacity="{op}"><polygon points="{pts(l)}" fill="{left}"{st}/><polygon points="{pts(r)}" fill="{right}"{st}/>'
            f'<polygon points="{pts(t)}" fill="{top}"{st}/></g>')

def plane(P, x, y, z, w, d, fill, extra=""):
    return f'<polygon points="{pts([P(x,y,z),P(x+w,y,z),P(x+w,y+d,z),P(x,y+d,z)])}" fill="{fill}" {extra}/>'

ILL_DEFS = f'''<defs>
<linearGradient id="tC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C['cyanL']}"/><stop offset="1" stop-color="{C['cyan']}"/></linearGradient>
<linearGradient id="lC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C['cyanD']}"/><stop offset="1" stop-color="#0B3B4D"/></linearGradient>
<linearGradient id="rC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#155E75"/><stop offset="1" stop-color="#082430"/></linearGradient>
<linearGradient id="tB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93C5FD"/><stop offset="1" stop-color="{C['blue']}"/></linearGradient>
<linearGradient id="lB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C['blueD']}"/><stop offset="1" stop-color="#172554"/></linearGradient>
<linearGradient id="rB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E3A8A"/><stop offset="1" stop-color="#0B1640"/></linearGradient>
<linearGradient id="tO" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C['orangeL']}"/><stop offset="1" stop-color="{C['orange']}"/></linearGradient>
<linearGradient id="lO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C['orangeD']}"/><stop offset="1" stop-color="#7C2D12"/></linearGradient>
<linearGradient id="rO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2410C"/><stop offset="1" stop-color="#431407"/></linearGradient>
<linearGradient id="tD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1F2B45"/><stop offset="1" stop-color="#141D33"/></linearGradient>
<linearGradient id="lD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121A2E"/><stop offset="1" stop-color="#0A0F1C"/></linearGradient>
<linearGradient id="rD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1526"/><stop offset="1" stop-color="#070B14"/></linearGradient>
<radialGradient id="gl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{C['cyan']}" stop-opacity="0.35"/><stop offset="1" stop-color="{C['cyan']}" stop-opacity="0"/></radialGradient>
<radialGradient id="glO" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{C['orange']}" stop-opacity="0.4"/><stop offset="1" stop-color="{C['orange']}" stop-opacity="0"/></radialGradient>
<filter id="b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>'''
CYAN = ("url(#tC)", "url(#lC)", "url(#rC)"); BLUE = ("url(#tB)", "url(#lB)", "url(#rB)")
ORNG = ("url(#tO)", "url(#lO)", "url(#rO)"); DARK = ("url(#tD)", "url(#lD)", "url(#rD)")

def base_platform(P, size=8):
    g = [box(P, 0, 0, -0.6, size, size, 0.6, *DARK, stroke=C["line"])]
    for i in range(1, size):
        g.append(f'<line x1="{P(i,0,0)[0]:.1f}" y1="{P(i,0,0)[1]:.1f}" x2="{P(i,size,0)[0]:.1f}" y2="{P(i,size,0)[1]:.1f}" stroke="{C["cyan"]}" stroke-opacity="0.12"/>')
        g.append(f'<line x1="{P(0,i,0)[0]:.1f}" y1="{P(0,i,0)[1]:.1f}" x2="{P(size,i,0)[0]:.1f}" y2="{P(size,i,0)[1]:.1f}" stroke="{C["cyan"]}" stroke-opacity="0.12"/>')
    return "".join(g)

def glowdot(x, y, r, col):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r*2.6:.1f}" fill="{col}" opacity="0.5" filter="url(#b6)"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{col}"/>'

def ill_backend():
    P = mk_iso(400, 250, 34); g = [ILL_DEFS, '<ellipse cx="400" cy="330" rx="330" ry="210" fill="url(#gl)"/>', base_platform(P)]
    for k in range(3):
        z = k * 1.5
        g.append(box(P, 1.2, 1.2, z, 3.2, 3.2, 1.15, *(CYAN if k != 1 else BLUE)))
        for j in range(4):
            x, y = P(1.6 + j*0.45, 4.4, z + 0.58)
            g.append(glowdot(x, y, 2.4, C["orangeL"] if j == 0 else C["cyanL"]))
        a, b = P(3.0, 4.4, z+0.35), P(4.3, 4.4, z+0.35)
        g.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#CFFAFE" stroke-opacity="0.5" stroke-width="2"/>')
    # base de datos
    cx, cy = P(6.2, 5.6, 0)
    for k in range(3):
        y0 = cy - 20 - k * 30
        g.append(f'<path d="M{cx-34},{y0} v-22 a34,13 0 0 0 68,0 v22 a34,13 0 0 1 -68,0z" fill="url(#lO)"/>')
        g.append(f'<ellipse cx="{cx}" cy="{y0-22}" rx="34" ry="13" fill="url(#tO)"/>')
    # cables
    a = P(4.4, 2.8, 0.6); b = (cx, cy - 60)
    g.append(f'<path d="M{a[0]:.0f},{a[1]:.0f} C{a[0]+60:.0f},{a[1]+10:.0f} {b[0]-60:.0f},{b[1]-40:.0f} {b[0]:.0f},{b[1]-40:.0f}" fill="none" stroke="{C["cyan"]}" stroke-width="2.5" stroke-dasharray="6 8"/>')
    for (x, y, z) in ((0.6, 6.6, 0), (7.2, 1.2, 0)):
        g.append(box(P, x, y, z, 0.9, 0.9, 0.9, *BLUE))
    g.append(glowdot(*P(4.4, 2.8, 0.6), 4, C["cyanL"]))
    return "".join(g)

def ill_frontend():
    P = mk_iso(400, 240, 34); g = [ILL_DEFS, '<ellipse cx="400" cy="330" rx="330" ry="210" fill="url(#gl)"/>', base_platform(P)]
    layers = [(0.4, "#0F1A2F", 0.7), (1.6, "#13213B", 0.85), (2.8, "#172A4A", 1)]
    for i, (z, col, op) in enumerate(layers):
        x0, y0 = 0.9 + i*0.25, 0.9 + i*0.25
        g.append(box(P, x0, y0, z, 5.6, 5.0, 0.18, col, "#0B1220", "#080D18", stroke=C["cyan"], op=op))
        zt = z + 0.19
        g.append(plane(P, x0, y0, zt, 5.6, 0.6, "#1E3A5F"))
        for j, c in enumerate((C["orange"], C["cyan"], C["cyanL"])):
            px, py = P(x0 + 0.3 + j*0.3, y0 + 0.3, zt)
            g.append(f'<ellipse cx="{px:.1f}" cy="{py:.1f}" rx="4" ry="2.5" fill="{c}"/>')
        if i == 2:
            g.append(plane(P, x0+0.4, y0+1.0, zt, 2.4, 1.6, "url(#tC)"))
            g.append(plane(P, x0+3.0, y0+1.0, zt, 2.2, 0.35, "#334155"))
            g.append(plane(P, x0+3.0, y0+1.55, zt, 1.6, 0.35, "#334155"))
            g.append(plane(P, x0+3.0, y0+2.1, zt, 1.2, 0.5, "url(#tO)"))
            for k in range(3):
                g.append(plane(P, x0+0.4 + k*1.75, y0+3.0, zt, 1.5, 1.6, "#1E293B", f'stroke="{C["cyan"]}" stroke-opacity="0.4"'))
                g.append(plane(P, x0+0.55 + k*1.75, y0+3.15, zt, 1.2, 0.7, ["url(#tB)", "url(#tC)", "url(#tO)"][k]))
    # cursor
    cx, cy = P(5.0, 3.2, 3.6)
    g.append(f'<path d="M{cx:.0f},{cy:.0f} l0,34 l9,-9 l7,15 l6,-3 l-7,-14 l12,0z" fill="#fff" stroke="{C["s1"]}" stroke-width="2"/>')
    return "".join(g)

def ill_ia():
    random.seed(3); W = 800; g = [ILL_DEFS, '<ellipse cx="400" cy="300" rx="340" ry="250" fill="url(#gl)"/>']
    P = mk_iso(400, 250, 34)
    nodes = []
    for layer, n in ((0, 4), (1, 5), (3, 5), (4, 4)):
        for k in range(n):
            ang = (k + 0.5) / n
            x = 110 + layer * 145; y = 130 + ang * 360
            nodes.append((layer, x, y))
    lines = []
    for l1, l2 in ((0, 1), (3, 4)):
        for a in [n for n in nodes if n[0] == l1]:
            for b in [n for n in nodes if n[0] == l2]:
                lines.append(f'<line x1="{a[1]}" y1="{a[2]:.0f}" x2="{b[1]}" y2="{b[2]:.0f}"/>')
    for a in [n for n in nodes if n[0] in (1, 3)]:
        lines.append(f'<line x1="{a[1]}" y1="{a[2]:.0f}" x2="400" y2="310"/>')
    g.append(f'<g stroke="{C["cyan"]}" stroke-opacity="0.28" stroke-width="1.4">{"".join(lines)}</g>')
    # chip central isométrico
    P = mk_iso(400, 220, 30)
    g.append(box(P, 0, 0, 0, 4, 4, 0.7, *DARK, stroke=C["cyan"]))
    g.append(box(P, 0.8, 0.8, 0.7, 2.4, 2.4, 0.4, *CYAN))
    for k in range(6):
        for (x, y) in ((0.4 + k*0.6, 4), ):
            a = P(x, y, 0.35); b = P(x, y + 0.6, 0.35)
            g.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{C["cyanL"]}" stroke-width="3"/>')
            a = P(4, x, 0.35); b = P(4.6, x, 0.35)
            g.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{C["cyanL"]}" stroke-width="3"/>')
    t = P(2, 2, 1.1)
    g.append(f'<text x="{t[0]:.0f}" y="{t[1]+8:.0f}" text-anchor="middle" font-family="Space Grotesk, Inter, sans-serif" font-weight="700" font-size="26" fill="{C["s1"]}">AI</text>')
    for layer, x, y in nodes:
        col = C["orangeL"] if (layer == 4 and y > 300 and y < 420) else C["cyanL"]
        g.append(glowdot(x, y, 7, col))
        g.append(f'<circle cx="{x}" cy="{y:.0f}" r="13" fill="none" stroke="{col}" stroke-opacity="0.5"/>')
    return "".join(g)

def ill_software():
    P = mk_iso(400, 250, 36); g = [ILL_DEFS, '<ellipse cx="400" cy="330" rx="330" ry="210" fill="url(#gl)"/>', base_platform(P)]
    blocks = [(1, 1, 0, CYAN), (2.2, 1, 0, BLUE), (1, 2.2, 0, BLUE), (2.2, 2.2, 0, CYAN), (3.4, 1, 0, CYAN),
              (1, 3.4, 0, CYAN), (1, 1, 1.2, BLUE), (2.2, 1, 1.2, CYAN), (1, 2.2, 1.2, CYAN), (1, 1, 2.4, CYAN), (5.4, 5.0, 0, DARK)]
    for x, y, z, c in sorted(blocks, key=lambda b: b[0] + b[1] + b[2]):
        g.append(box(P, x, y, z, 1.1, 1.1, 1.1, *c))
    # bloque naranja flotando + destino punteado
    tgt = [P(2.2, 2.2, 2.3), P(3.3, 2.2, 2.3), P(3.3, 3.3, 2.3), P(2.2, 3.3, 2.3)]
    g.append(f'<polygon points="{pts(tgt)}" fill="{C["orange"]}" fill-opacity="0.12" stroke="{C["orange"]}" stroke-dasharray="6 6" stroke-width="2"/>')
    g.append(f'<ellipse cx="{P(2.75,2.75,5)[0]:.0f}" cy="{P(2.75,2.75,5)[1]:.0f}" rx="80" ry="50" fill="url(#glO)"/>')
    g.append(box(P, 2.2, 2.2, 4.0, 1.1, 1.1, 1.1, *ORNG))
    a, b = P(2.75, 2.75, 4.0), P(2.75, 2.75, 2.4)
    g.append(f'<line x1="{a[0]:.0f}" y1="{a[1]:.0f}" x2="{b[0]:.0f}" y2="{b[1]:.0f}" stroke="{C["orangeL"]}" stroke-width="2" stroke-dasharray="3 6"/>')
    # engranaje
    gx, gy = P(6.3, 1.5, 0.2)
    teeth = "".join(f'<rect x="{gx-7}" y="{gy-62}" width="14" height="18" rx="3" transform="rotate({k*45} {gx} {gy-28}) " fill="url(#tB)"/>' for k in range(8))
    g.append(f'<g>{teeth}<circle cx="{gx}" cy="{gy-28}" r="38" fill="url(#tB)"/><circle cx="{gx}" cy="{gy-28}" r="15" fill="{C["s1"]}"/></g>')
    return "".join(g)

def ill_motion():
    P = mk_iso(400, 210, 40); g = [ILL_DEFS, '<ellipse cx="400" cy="300" rx="330" ry="240" fill="url(#glO)"/>']
    g.append(f'<ellipse cx="400" cy="300" rx="300" ry="90" fill="none" stroke="{C["cyan"]}" stroke-opacity="0.45" stroke-width="2" transform="rotate(-12 400 300)"/>')
    g.append(box(P, 0, 0, 0, 3, 3, 3, *ORNG))
    # cara con triángulo play (cara izquierda)
    a, b, c = P(0.9, 3, 0.8), P(0.9, 3, 2.2), P(2.2, 3, 1.5)
    g.append(f'<polygon points="{pts([a,b,c])}" fill="#FFF7ED" opacity="0.95"/>')
    g.append(f'<path d="M100,300 A300,90 0 0 0 700,300" fill="none" stroke="{C["cyan"]}" stroke-opacity="0.9" stroke-width="2.5" transform="rotate(-12 400 300)"/>')
    g.append(glowdot(690, 236, 6, C["cyanL"]))
    for (x, y, z, s, c) in ((-2.4, 1, 3.6, 0.9, CYAN), (4.4, -0.4, 3.9, 0.7, BLUE), (3.8, 3.8, -0.2, 0.8, CYAN)):
        g.append(box(P, x, y, z, s, s, s, *c))
    # timeline
    y0 = 520
    g.append(f'<rect x="110" y="{y0-34}" width="580" height="68" rx="14" fill="{C["s2"]}" stroke="{C["line"]}"/>')
    g.append(f'<path d="M140,{y0+14} C230,{y0+14} 250,{y0-20} 330,{y0-20} S450,{y0+16} 520,{y0+10} S640,{y0-18} 660,{y0-18}" fill="none" stroke="{C["cyan"]}" stroke-width="2.5"/>')
    for x, yy, col in ((140, y0+14, C["cyanL"]), (330, y0-20, C["orangeL"]), (520, y0+10, C["cyanL"]), (660, y0-18, C["cyanL"])):
        g.append(f'<rect x="{x-7}" y="{yy-7}" width="14" height="14" transform="rotate(45 {x} {yy})" fill="{col}"/>')
    g.append(f'<line x1="430" y1="{y0-34}" x2="430" y2="{y0+34}" stroke="{C["orange"]}" stroke-width="2.5"/><polygon points="422,{y0-42} 438,{y0-42} 430,{y0-32}" fill="{C["orange"]}"/>')
    return "".join(g)

for nm, fn in (("servicio-backend", ill_backend), ("servicio-frontend", ill_frontend), ("servicio-ia", ill_ia),
               ("servicio-software-medida", ill_software), ("servicio-motion-3d", ill_motion)):
    save(nm, fn(), 800, 600)

# ---------------- Portadas de portafolio (opacas) ----------------
def cover_bg(W, H, tint):
    return (f'<defs><radialGradient id="cg" cx="0.75" cy="0.2" r="0.8"><stop offset="0" stop-color="{tint}" stop-opacity="0.35"/><stop offset="1" stop-color="{tint}" stop-opacity="0"/></radialGradient>'
            f'<pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#fff" fill-opacity="0.07"/></pattern></defs>'
            f'<rect width="{W}" height="{H}" fill="{C["s1"]}"/><rect width="{W}" height="{H}" fill="url(#dots)"/><rect width="{W}" height="{H}" fill="url(#cg)"/>')

def win(x, y, w, h, r=18):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="#0F172A" stroke="{C["line"]}" stroke-width="2"/>'
            f'<circle cx="{x+26}" cy="{y+24}" r="6" fill="{C["orange"]}"/><circle cx="{x+46}" cy="{y+24}" r="6" fill="#475569"/><circle cx="{x+66}" cy="{y+24}" r="6" fill="#475569"/>')

def bar(x, y, w, h=12, col="#334155", r=6): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{col}"/>'

def cover_dashboard():
    W, H = 1200, 800; g = [cover_bg(W, H, C["cyan"]), win(110, 90, 980, 640)]
    g.append(f'<rect x="112" y="140" width="190" height="588" fill="#0B1220"/>')
    for i in range(7): g.append(bar(140, 180 + i*48, 120 if i != 1 else 130, 14, C["cyan"] if i == 1 else "#273449"))
    for i, col in enumerate((C["cyan"], C["blue"], C["orange"])):
        x = 330 + i*245
        g.append(f'<rect x="{x}" y="170" width="225" height="120" rx="14" fill="#111A2E" stroke="{C["line"]}"/>')
        g.append(bar(x+22, 196, 90, 10)); g.append(bar(x+22, 226, 130, 26, col, 8)); g.append(bar(x+22, 266, 60, 8, "#273449"))
    g.append(f'<rect x="330" y="315" width="470" height="385" rx="14" fill="#111A2E" stroke="{C["line"]}"/>')
    random.seed(11)
    for i in range(10):
        h = random.randint(60, 260); g.append(bar(360 + i*43, 670 - h, 26, h, C["cyan"] if i % 3 else C["blue"], 6))
    g.append(f'<rect x="820" y="315" width="245" height="385" rx="14" fill="#111A2E" stroke="{C["line"]}"/>')
    g.append(f'<circle cx="942" cy="440" r="70" fill="none" stroke="#273449" stroke-width="22"/><circle cx="942" cy="440" r="70" fill="none" stroke="{C["orange"]}" stroke-width="22" stroke-dasharray="290 440" transform="rotate(-90 942 440)"/><circle cx="942" cy="440" r="70" fill="none" stroke="{C["cyan"]}" stroke-width="22" stroke-dasharray="100 440" stroke-dashoffset="-295" transform="rotate(-90 942 440)"/>')
    for i in range(4): g.append(bar(850, 560 + i*30, 180 - i*25, 10, "#273449"))
    return "".join(g)

def phone(x, y, w=250, h=500):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="38" fill="#0F172A" stroke="#334155" stroke-width="5"/><rect x="{x+w/2-40}" y="{y+14}" width="80" height="16" rx="8" fill="#020617"/>'

def cover_mobile():
    W, H = 1200, 800; g = [cover_bg(W, H, C["orange"])]
    g.append(f'<g transform="rotate(-8 420 420)">{phone(300, 150)}' + bar(330, 210, 120, 16, C["text"]) + bar(330, 240, 180, 10) +
             f'<rect x="330" y="275" width="190" height="130" rx="18" fill="url(#cg)" stroke="{C["orange"]}"/>' + bar(350, 300, 100, 14, C["orange"]) + bar(350, 330, 140, 30, C["orangeL"], 8) +
             "".join(f'<rect x="330" y="{425+i*62}" width="190" height="50" rx="12" fill="#111A2E"/><circle cx="356" cy="{450+i*62}" r="12" fill="{[C["cyan"],C["orange"],C["blue"]][i]}"/>' + bar(380, 440+i*62, 110, 9) + bar(380, 456+i*62, 70, 7, "#273449") for i in range(3)) + '</g>')
    g.append(f'<g transform="rotate(6 760 400)">{phone(640, 130)}' + bar(670, 190, 140, 16, C["text"]) +
             "".join(f'<rect x="{670 + (i%2)*98}" y="{230 + (i//2)*110}" width="88" height="96" rx="14" fill="#111A2E" stroke="{C["line"]}"/><rect x="{684 + (i%2)*98}" y="{244 + (i//2)*110}" width="32" height="32" rx="9" fill="{[C["cyan"],C["blue"],C["orange"],C["cyan"]][i]}"/>' + bar(684 + (i%2)*98, 290 + (i//2)*110, 56, 8) for i in range(4)) +
             f'<rect x="670" y="460" width="186" height="52" rx="26" fill="{C["cyan"]}"/>' + bar(720, 480, 86, 12, C["s1"]) + '</g>')
    return "".join(g)

def cover_aiflow():
    W, H = 1200, 800; g = [cover_bg(W, H, C["violet"])]
    nodes = [(170, 330, C["cyan"]), (450, 200, C["blue"]), (450, 460, C["orange"]), (740, 330, C["cyan"]), (1000, 200, C["blue"]), (1000, 470, C["cyan"])]
    edges = [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4), (3, 5)]
    for a, b in edges:
        (x1, y1, _), (x2, y2, _) = nodes[a], nodes[b]
        g.append(f'<path d="M{x1+90},{y1+40} C{(x1+x2)/2+60},{y1+40} {(x1+x2)/2+20},{y2+40} {x2-10},{y2+40}" fill="none" stroke="{C["cyan"]}" stroke-opacity="0.6" stroke-width="3" stroke-dasharray="8 8"/>')
    for i, (x, y, col) in enumerate(nodes):
        g.append(f'<rect x="{x-10}" y="{y}" width="200" height="80" rx="16" fill="#111A2E" stroke="{col}" stroke-width="2"/>')
        g.append(f'<rect x="{x+8}" y="{y+18}" width="44" height="44" rx="12" fill="{col}" fill-opacity="0.2"/><circle cx="{x+30}" cy="{y+40}" r="9" fill="{col}"/>')
        g.append(bar(x+66, y+26, 96, 11, C["text"] if i == 3 else "#475569")); g.append(bar(x+66, y+46, 64, 9, "#273449"))
    g.append(f'<rect x="170" y="600" width="860" height="110" rx="20" fill="#0F172A" stroke="{C["line"]}"/>' + bar(200, 630, 380, 14, "#334155") + bar(200, 660, 260, 12, "#273449") + f'<rect x="900" y="625" width="100" height="56" rx="16" fill="{C["orange"]}"/>')
    return "".join(g)

def cover_api():
    W, H = 1200, 800; g = [cover_bg(W, H, C["blue"]), win(110, 100, 620, 600)]
    random.seed(5)
    cols = [C["cyan"], C["orange"], "#64748B", C["blue"], "#94A3B8"]
    for i in range(14):
        x = 150 + (i in (2, 3, 4, 8, 9, 10)) * 36 + (i in (3, 9)) * 36
        n = random.randint(2, 4)
        cx = x
        for j in range(n):
            w = random.randint(40, 130); g.append(bar(cx, 160 + i*36, w, 12, random.choice(cols))); cx += w + 12
    for i, (m, col) in enumerate((("GET", C["cyan"]), ("POST", C["orange"]), ("PUT", C["blue"]), ("DEL", "#F472B6"))):
        y = 140 + i*140
        g.append(f'<rect x="780" y="{y}" width="310" height="110" rx="16" fill="#111A2E" stroke="{C["line"]}"/><rect x="805" y="{y+28}" width="70" height="30" rx="8" fill="{col}" fill-opacity="0.2" stroke="{col}"/>')
        g.append(bar(895, y+36, 160, 12, "#475569")); g.append(bar(805, y+76, 220, 10, "#273449"))
    return "".join(g)

def cover_motion():
    W, H = 1200, 800; inner = ill_motion()
    return cover_bg(W, H, C["orange"]) + f'<g transform="translate(200 100)">{inner}</g>'

def cover_web():
    W, H = 1200, 800; g = [cover_bg(W, H, C["cyan"]), win(140, 80, 920, 680)]
    g.append(f'<rect x="142" y="130" width="916" height="1" fill="{C["line"]}"/>')
    g.append(bar(180, 160, 110, 16, C["cyan"])); [g.append(bar(640 + i*90, 162, 64, 10)) for i in range(4)]
    g.append(bar(180, 240, 420, 34, C["text"], 10)); g.append(bar(180, 290, 340, 34, C["text"], 10)); g.append(bar(180, 350, 360, 12)); g.append(bar(180, 374, 280, 12))
    g.append(f'<rect x="180" y="420" width="170" height="50" rx="25" fill="{C["cyan"]}"/><rect x="366" y="420" width="150" height="50" rx="25" fill="none" stroke="#475569" stroke-width="2"/>')
    g.append(f'<rect x="650" y="210" width="370" height="270" rx="20" fill="url(#cg)" stroke="{C["line"]}"/>')
    g.append(f'<g transform="translate(735 225) scale(1.55)"><use href="#isoA"/></g>')
    for i in range(3):
        g.append(f'<rect x="{180 + i*285}" y="520" width="265" height="200" rx="16" fill="#111A2E" stroke="{C["line"]}"/><rect x="{200 + i*285}" y="542" width="48" height="48" rx="12" fill="{[C["cyan"],C["orange"],C["blue"]][i]}" fill-opacity="0.25"/>')
        g.append(bar(200 + i*285, 610, 150, 14, "#64748B")); g.append(bar(200 + i*285, 640, 200, 10, "#273449")); g.append(bar(200 + i*285, 660, 170, 10, "#273449"))
    return ISO_DEFS.replace("</defs>", f'<g id="isoA">{isotipo(0,0,1,glow=False)}</g></defs>') + "".join(g)

for nm, fn in (("caso-plataforma-gestion", cover_dashboard), ("caso-app-movil", cover_mobile), ("caso-automatizacion-ia", cover_aiflow),
               ("caso-api-backend", cover_api), ("caso-motion-3d", cover_motion), ("caso-sitio-web", cover_web)):
    body = fn()
    if nm in ("caso-motion-3d",):
        body = body  # ill_motion ya trae sus defs
    save(nm, body, 1200, 800)

# ---------------- Innovación: esfera de red ----------------
def network_sphere():
    W = H = 1200; random.seed(21); g = []
    g.append(f'<defs><radialGradient id="sg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{C["cyan"]}" stop-opacity="0.3"/><stop offset="0.6" stop-color="{C["blue"]}" stop-opacity="0.08"/><stop offset="1" stop-color="{C["blue"]}" stop-opacity="0"/></radialGradient>'
             f'<filter id="b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs>')
    g.append(f'<circle cx="600" cy="600" r="560" fill="url(#sg)"/>')
    N = 170; R = 420; ps = []
    ga = math.pi * (3 - math.sqrt(5))
    rot = 0.5
    for i in range(N):
        y = 1 - (i / (N - 1)) * 2; r = math.sqrt(1 - y*y); th = ga * i
        x, z = math.cos(th) * r, math.sin(th) * r
        x, y2 = x, y * math.cos(rot) - z * math.sin(rot); z = y * math.sin(rot) + z * math.cos(rot)
        ps.append((600 + x * R, 600 + y2 * R, z))
    lines = []
    for i, a in enumerate(ps):
        ds = sorted(((math.dist(a[:2], b[:2]) + abs(a[2]-b[2])*80, j) for j, b in enumerate(ps) if j != i))[:3]
        for _, j in ds:
            if j > i:
                b = ps[j]; op = 0.1 + 0.35 * ((a[2] + b[2]) / 2 + 1) / 2
                lines.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke-opacity="{op:.2f}"/>')
    g.append(f'<g stroke="{C["cyan"]}" stroke-width="1.3">{"".join(lines)}</g>')
    for x, y, z in sorted(ps, key=lambda p: p[2]):
        f = (z + 1) / 2; r = 2 + 4 * f
        col = C["orangeL"] if random.random() < 0.1 else C["cyanL"]
        if f > 0.75 and random.random() < 0.3:
            g.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r*3:.1f}" fill="{col}" opacity="0.6" filter="url(#b5)"/>')
        g.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{col}" opacity="{0.35 + 0.65*f:.2f}"/>')
    g.append(f'<ellipse cx="600" cy="600" rx="540" ry="120" fill="none" stroke="{C["orange"]}" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="4 14" stroke-linecap="round" transform="rotate(-20 600 600)"/>')
    save("innovacion-red-neuronal", "".join(g), W, H)

network_sphere()

# ---------------- Mapa estilizado ----------------
def mapa():
    W, H = 1000, 700; random.seed(9); g = [f'<defs><radialGradient id="pg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{C["orange"]}" stop-opacity="0.5"/><stop offset="1" stop-color="{C["orange"]}" stop-opacity="0"/></radialGradient></defs>',
                                              f'<rect width="{W}" height="{H}" fill="#0A1120"/>']
    g.append(f'<path d="M-20,520 C180,470 260,600 470,560 S760,420 1020,470 L1020,560 C760,510 640,650 470,650 S160,560 -20,610Z" fill="#0E2A3A"/>')
    for i in range(14):
        x = random.randint(0, W); g.append(f'<line x1="{x}" y1="0" x2="{x + random.randint(-120,120)}" y2="{H}" stroke="#1A2740" stroke-width="{random.choice([3,5,8])}"/>')
    for i in range(10):
        y = random.randint(0, H); g.append(f'<line x1="0" y1="{y}" x2="{W}" y2="{y + random.randint(-90,90)}" stroke="#1A2740" stroke-width="{random.choice([3,5,8])}"/>')
    g.append(f'<path d="M0,300 C200,280 380,360 500,330 S800,220 1000,260" fill="none" stroke="#24406B" stroke-width="12"/>')
    g.append(f'<circle cx="500" cy="330" r="120" fill="url(#pg)"/><circle cx="500" cy="330" r="60" fill="none" stroke="{C["orange"]}" stroke-opacity="0.5" stroke-width="2"/>')
    g.append(f'<path d="M500,330 l-26,-44 a30,30 0 1 1 52,0z" fill="{C["orange"]}"/><circle cx="500" cy="270" r="11" fill="#0A1120"/>')
    save("mapa-ubicacion", "".join(g), W, H)

mapa()
print("ok")
