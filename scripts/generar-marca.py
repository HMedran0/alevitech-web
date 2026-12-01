"""Genera la marca de ALEVITECH v2: isotipo, logos, íconos, imagen Open Graph y hero 3D.

Uso:  pip install fonttools brotli pillow   (y rsvg-convert para exportar PNG)
      python scripts/generar-marca.py
Salidas:
  assets/marca/svg|png/   originales (isotipo, logos, ícono de app, hero)
  public/images/marca/    SVG publicados · public/images/hero/hero-a-3d.png · public/icon-*.png
  src/app/icon.svg · src/app/apple-icon.png · src/app/opengraph-image.png

Isotipo v2 (ver docs/diseno/marca.md): A facetada en dos tonos (azul prisma), un barrido cian que
cruza la A como travesaño y sale en punta hacia arriba a la derecha (crecimiento) y la pata derecha
inferior en cobre (la chispa naranja de la marca). Los circuitos solo aparecen en tamaños grandes.
"""
import os, random, math, subprocess
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SVG = os.path.join(ROOT, "assets", "marca", "svg")
PNG = os.path.join(ROOT, "assets", "marca", "png")
PUB = os.path.join(ROOT, "public")
os.makedirs(SVG, exist_ok=True); os.makedirs(PNG, exist_ok=True)

C = dict(bg="#060A13", s1="#0B1220", s2="#111A2E", line="#1E2A44", cyan="#22D3EE", cyanL="#67E8F9",
         ice="#A5F3FC", cyanD="#0891B2", teal="#0E4F66", blue="#3B82F6", blueD="#1D4ED8", navy="#172554",
         orange="#FB923C", orangeD="#EA580C", orangeL="#FDBA74", copper="#9A3412", text="#E6EDF7",
         muted="#94A3B8")

def pts(p): return " ".join(f"{x:.2f},{y:.2f}" for x, y in p)

# ---------------- Geometría del isotipo (caja 132 x 124) ----------------
# Pata izquierda: cara iluminada (A) y cara en sombra (B), separadas por la arista central.
LEFT_A = [(6, 118), (64, 4), (64, 25.6), (17, 118)]
LEFT_B = [(17, 118), (64, 25.6), (64, 47), (28, 118)]
# Pata derecha superior (azul) y su continuación inferior en cobre; los cortes quedan bajo el barrido.
RUP_B = [(64, 4), (91.5, 58), (84.4, 66), (64, 25.6)]
RUP_A = [(64, 25.6), (84.4, 66), (77.7, 74), (64, 47)]
COP_B = [(98.6, 72), (122, 118), (111, 118), (91.7, 80)]
COP_A = [(91.7, 80), (111, 118), (100, 118), (83.8, 86)]
# Barrido cian: sombra completa y cara iluminada (superior).
SW = "M 2 116 C 28 94 58 84 80 62 L 108 28 L 132 0 L 128 26 L 104 62 C 86 86 54 102 2 116 Z"
SW_HI = "M 2 116 C 28 94 58 84 80 62 L 108 28 L 132 0 L 117 30 L 93 61 C 76 82 48 98 2 116 Z"
SW_EDGE = "M 2 116 C 28 94 58 84 80 62 L 108 28 L 132 0"
CIRCUITOS = (
    '<path d="M 18 106 C 40 92 60 84 76 68 L 82 62 L 90 62"/><path d="M 34 100 L 44 96 L 48 99"/>'
    '<path d="M 56 90 C 68 82 78 74 86 64 L 102 44 L 108 44"/><path d="M 96 48 L 117 20"/>'
    '<path d="M 24 96 L 34 76 L 39 76 L 44 63"/>'
)
NODOS = [(90, 62), (48, 99), (108, 44), (117, 20), (24, 96), (44, 63)]

def defs(p="v"):
    return f'''<linearGradient id="{p}L1" x1="0" y1="1" x2="0.5" y2="0"><stop offset="0" stop-color="{C['blueD']}"/><stop offset="1" stop-color="{C['cyanL']}"/></linearGradient>
<linearGradient id="{p}L2" x1="0" y1="1" x2="0.5" y2="0"><stop offset="0" stop-color="{C['navy']}"/><stop offset="1" stop-color="{C['blue']}"/></linearGradient>
<linearGradient id="{p}C1" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="{C['orangeL']}"/><stop offset="1" stop-color="{C['orange']}"/></linearGradient>
<linearGradient id="{p}C2" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="{C['orangeD']}"/><stop offset="1" stop-color="{C['copper']}"/></linearGradient>
<linearGradient id="{p}S1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="{C['cyanD']}"/><stop offset=".55" stop-color="{C['cyan']}"/><stop offset="1" stop-color="{C['ice']}"/></linearGradient>
<linearGradient id="{p}S2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="{C['teal']}"/><stop offset="1" stop-color="{C['cyanD']}"/></linearGradient>'''

def isotipo(tx=0, ty=0, s=1.0, circuitos=False, p="v", brillo=True):
    g = [
        f'<polygon points="{pts(RUP_B)}" fill="url(#{p}L2)"/><polygon points="{pts(RUP_A)}" fill="url(#{p}L1)"/>',
        f'<polygon points="{pts(LEFT_B)}" fill="url(#{p}L2)"/><polygon points="{pts(LEFT_A)}" fill="url(#{p}L1)"/>',
        f'<polygon points="{pts(COP_B)}" fill="url(#{p}C2)"/><polygon points="{pts(COP_A)}" fill="url(#{p}C1)"/>',
        f'<path d="{SW}" fill="url(#{p}S2)"/><path d="{SW_HI}" fill="url(#{p}S1)"/>',
    ]
    if brillo:
        g.append(f'<path d="{SW_EDGE}" fill="none" stroke="#ECFEFF" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>')
    if circuitos:
        g.append(f'<g fill="none" stroke="#ECFEFF" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round" opacity=".75">{CIRCUITOS}</g>')
        g.append(f'<g fill="#ECFEFF">{"".join(f"<circle cx=\"{x}\" cy=\"{y}\" r=\"1.3\"/>" for x, y in NODOS)}</g>')
    return f'<g transform="translate({tx:.2f} {ty:.2f}) scale({s})">{"".join(g)}</g>'

def save(nombre, body, w, h, extra_defs="", bg=None, carpeta=SVG):
    fondo = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    ruta = os.path.join(carpeta, f"{nombre}.svg")
    with open(ruta, "w") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
                f'<defs>{defs()}{extra_defs}</defs>{fondo}{body}</svg>')
    return ruta

def png(svg, salida, ancho):
    subprocess.run(["rsvg-convert", "-w", str(ancho), svg, "-o", salida], check=True)

# ---------------- Wordmark (Space Grotesk 700 -> trazos) ----------------
font = TTFont(os.path.join(ROOT, "src", "fonts", "SpaceGrotesk-Variable.woff2"))
if "fvar" in font:
    from fontTools.varLib.instancer import instantiateVariableFont
    font = instantiateVariableFont(font, {"wght": 700})
gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font["head"].unitsPerEm; hmtx = font["hmtx"]

def word(text, x, y, size, color, tracking=0.04):
    sc = size / upm; out = []; cx = x
    for ch in text:
        gn = cmap[ord(ch)]; pen = SVGPathPen(gs)
        gs[gn].draw(TransformPen(pen, (sc, 0, 0, -sc, cx, y)))
        out.append(f'<path d="{pen.getCommands()}" fill="{color}"/>')
        cx += hmtx[gn][0] * sc + size * tracking
    return "".join(out), cx - size * tracking - x

def wordmark(x, y, size, oscuro=True):
    a, wa = word("ALEVI", x, y, size, C["text"] if oscuro else C["s1"])
    b, wb = word("TECH", x + wa + size * 0.04, y, size, C["cyan"] if oscuro else C["cyanD"])
    return a + b, wa + wb + size * 0.04

# ---------------- Isotipo, logos e íconos ----------------
def marca():
    rutas = {}
    rutas["iso"] = save("alevitech-isotipo", isotipo(0, 2), 134, 124)
    rutas["iso-c"] = save("alevitech-isotipo-circuitos", isotipo(0, 2, circuitos=True), 134, 124)
    icono = (f'<rect width="512" height="512" rx="112" fill="{C["s1"]}"/>'
             f'<rect x="1.5" y="1.5" width="509" height="509" rx="110" fill="none" stroke="{C["line"]}" stroke-width="3"/>'
             + isotipo(256 - 67 * 2.6, 256 - 60 * 2.6, 2.6))
    rutas["icon"] = save("alevitech-app-icon", icono, 512, 512)
    for oscuro, nombre in ((True, "alevitech-logo-horizontal-oscuro"), (False, "alevitech-logo-horizontal-claro")):
        wm, ww = wordmark(156, 92, 78, oscuro)
        rutas[nombre] = save(nombre, isotipo(0, 2) + wm, int(156 + ww + 8), 124)
    _, ww = wordmark(0, 0, 64)
    vw = int(ww + 20)
    wm, _ = wordmark(10, 330, 64)
    rutas["vertical"] = save("alevitech-logo-vertical", isotipo((vw - 134 * 2) / 2, 12, 2.0, circuitos=True) + wm, vw, 350)
    return rutas

# ---------------- Hero 3D ----------------
def extruir(formas, d, pasos, lado):
    """Extrusión por apilado: copias desplazadas en el color del costado; luego las caras al frente.
    `formas` es una lista de (plantilla, relleno) de una misma pieza, así sus facetas no se tapan."""
    g = []
    for k in range(pasos, 0, -1):
        tr = f'transform="translate({d[0]*k/pasos:.2f} {d[1]*k/pasos:.2f})"'
        g += [f.replace("FILL", lado).replace("TR", tr) for f, _ in formas]
    g += [f.replace("FILL", r).replace("TR", "") for f, r in formas]
    return "".join(g)

def poly(p): return f'<polygon points="{pts(p)}" fill="FILL" TR/>'
def path(d): return f'<path d="{d}" fill="FILL" TR/>'

def letra_3d(p="h"):
    d, n = (3.2, 2.6), 14  # profundidad en unidades del isotipo
    g = []
    g.append(extruir([(poly(RUP_B), f"url(#{p}L2)"), (poly(RUP_A), f"url(#{p}L1)")], d, n, "#0B1640"))
    g.append(extruir([(poly(LEFT_B), f"url(#{p}L2)"), (poly(LEFT_A), f"url(#{p}L1)")], d, n, "#081233"))
    g.append(extruir([(poly(COP_B), f"url(#{p}C2)"), (poly(COP_A), f"url(#{p}C1)")], d, n, "#431407"))
    # sombra del barrido sobre la pata de cobre
    g.append(f'<path d="{SW}" fill="#020617" opacity=".55" transform="translate(2.5 5)" filter="url(#hb2)"/>')
    g.append(extruir([(path(SW), f"url(#{p}S2)")], d, n, "#052f3d"))
    g.append(f'<path d="{SW_HI}" fill="url(#{p}S1)"/>')
    # reflejo especular en el vidrio
    g.append(f'<path d="{SW_HI}" fill="url(#hSpec)"/><polygon points="{pts(LEFT_A)}" fill="url(#hSpec)"/>')
    # aristas brillantes
    g.append(f'<g fill="none" stroke="#ECFEFF" stroke-linecap="round" stroke-linejoin="round">'
             f'<path d="{SW_EDGE}" stroke-width=".55" opacity=".9"/>'
             f'<polyline points="{pts([LEFT_A[0], LEFT_A[1]])}" stroke-width=".45" opacity=".7"/>'
             f'<polyline points="{pts([RUP_B[0], RUP_B[1]])}" stroke="{C["cyanL"]}" stroke-width=".35" opacity=".6"/>'
             f'<polyline points="{pts([COP_A[1], COP_A[0]])}" stroke="#FFEDD5" stroke-width=".35" opacity=".7"/></g>')
    # circuitos con brillo
    g.append(f'<g fill="none" stroke="{C["cyanL"]}" stroke-width=".9" stroke-linecap="round" opacity=".55" filter="url(#hb1)">{CIRCUITOS}</g>')
    g.append(f'<g fill="none" stroke="#ECFEFF" stroke-width=".35" stroke-linecap="round" stroke-linejoin="round" opacity=".9">{CIRCUITOS}</g>')
    g.append(f'<g fill="#ECFEFF">{"".join(f"<circle cx=\"{x}\" cy=\"{y}\" r=\".9\"/>" for x, y in NODOS)}</g>')
    return "".join(g)

def hero():
    W, H = 1600, 1200; random.seed(11); g = []
    s = 7.0; ox, oy = 800 - 67 * s, 170
    ex = f'''<radialGradient id="hBg" cx=".55" cy=".42" r=".55"><stop offset="0" stop-color="#16233d"/><stop offset=".6" stop-color="#0a1222"/><stop offset="1" stop-color="{C['bg']}"/></radialGradient>
<radialGradient id="hHalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="{C['cyan']}" stop-opacity=".22"/><stop offset=".6" stop-color="{C['blue']}" stop-opacity=".07"/><stop offset="1" stop-color="{C['blue']}" stop-opacity="0"/></radialGradient>
<radialGradient id="hHaloO" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="{C['orange']}" stop-opacity=".28"/><stop offset="1" stop-color="{C['orange']}" stop-opacity="0"/></radialGradient>
<radialGradient id="hVig" cx=".5" cy=".5" r=".5"><stop offset=".74" stop-color="{C['bg']}" stop-opacity="0"/><stop offset="1" stop-color="{C['bg']}"/></radialGradient>
<linearGradient id="hSpec" x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="hFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="hFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="hMaskR"><rect x="0" y="{oy+118*s}" width="{W}" height="{H}" fill="url(#hFade)"/></mask>
<mask id="hMaskF"><rect x="0" y="{oy+118*s-40}" width="{W}" height="{H}" fill="url(#hFloor)"/></mask>
<filter id="hb1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"/></filter>
<filter id="hb2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter>
<filter id="hb8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="hb30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>'''
    ex = ex.replace('id="h', 'id="h')
    g.append(f'<rect width="{W}" height="{H}" fill="url(#hBg)"/>')
    # suelo: rejilla en perspectiva suave
    vx, vy = 800, oy + 118 * s - 10
    fl = [f'<line x1="{vx}" y1="{vy}" x2="{vx + i*150}" y2="{H}"/>' for i in range(-14, 15)]
    fl += [f'<line x1="0" y1="{vy + (H - vy) * (k / 7) ** 1.7:.1f}" x2="{W}" y2="{vy + (H - vy) * (k / 7) ** 1.7:.1f}"/>' for k in range(1, 8)]
    g.append(f'<g mask="url(#hMaskF)" stroke="{C["cyan"]}" stroke-opacity=".22" stroke-width="1.2">{"".join(fl)}</g>')
    # halos contenidos (sin disco saturado)
    g.append(f'<ellipse cx="820" cy="560" rx="620" ry="470" fill="url(#hHalo)"/>')
    g.append(f'<ellipse cx="{ox+105*s}" cy="{oy+100*s}" rx="260" ry="150" fill="url(#hHaloO)"/>')
    # órbitas finas
    g.append(f'<g fill="none" transform="rotate(-16 800 620)">'
             f'<ellipse cx="800" cy="620" rx="660" ry="168" stroke="{C["cyan"]}" stroke-opacity=".28" stroke-width="1.6" stroke-dasharray="2 14" stroke-linecap="round"/>'
             f'<ellipse cx="800" cy="620" rx="730" ry="210" stroke="{C["orange"]}" stroke-opacity=".2" stroke-width="1.4" stroke-dasharray="90 30 4 30"/>'
             f'<circle cx="1460" cy="620" r="6" fill="{C["cyanL"]}"/><circle cx="1460" cy="620" r="16" fill="{C["cyan"]}" opacity=".5" filter="url(#hb8)"/>'
             f'<circle cx="70" cy="640" r="5" fill="{C["orangeL"]}"/><circle cx="70" cy="640" r="14" fill="{C["orange"]}" opacity=".55" filter="url(#hb8)"/></g>')
    # HUD holográfico junto a la punta del barrido (como en la referencia)
    hx, hy = ox + 124 * s, oy + 8 * s
    ticks = "".join(f'<line x1="{hx + 92*math.cos(a):.1f}" y1="{hy + 92*math.sin(a):.1f}" x2="{hx + 102*math.cos(a):.1f}" y2="{hy + 102*math.sin(a):.1f}"/>'
                    for a in [i * math.pi / 18 for i in range(36)])
    g.append(f'<g fill="none" stroke="{C["cyan"]}" stroke-opacity=".45" stroke-width="1.4">'
             f'<circle cx="{hx}" cy="{hy}" r="78" stroke-dasharray="120 40 30 40"/><circle cx="{hx}" cy="{hy}" r="46" stroke-opacity=".3"/>{ticks}'
             f'<path d="M {hx+110} {hy+70} h 90 v 60 h -40" stroke-opacity=".3"/><path d="M {hx-150} {hy-40} h -80 v -50" stroke-opacity=".25"/></g>')
    # reflejo en el suelo
    g.append(f'<g mask="url(#hMaskR)" opacity=".35"><g transform="translate(0 {2*(oy+118*s)}) scale(1 -1)">'
             f'<g transform="translate({ox} {oy}) scale({s})">{letra_3d()}</g></g></g>')
    # sombra de contacto
    g.append(f'<ellipse cx="{ox+64*s}" cy="{oy+120*s}" rx="{62*s}" ry="18" fill="#000" opacity=".55" filter="url(#hb8)"/>')
    # resplandor detrás del barrido
    g.append(f'<path d="{SW}" transform="translate({ox} {oy}) scale({s})" fill="{C["cyan"]}" opacity=".35" filter="url(#hb30)"/>')
    g.append(f'<g transform="translate({ox} {oy}) scale({s})">{letra_3d()}</g>')
    # destello en la punta
    tx_, ty_ = ox + 132 * s, oy
    g.append(f'<circle cx="{tx_}" cy="{ty_}" r="14" fill="#fff" opacity=".85" filter="url(#hb8)"/>'
             f'<path d="M {tx_-46} {ty_} H {tx_+46} M {tx_} {ty_-46} V {ty_+46}" stroke="#fff" stroke-width="1.5" opacity=".6"/>')
    # partículas
    for _ in range(120):
        x, y = random.uniform(30, W - 30), random.uniform(30, 1050)
        if ox - 40 < x < ox + 140 * s and oy - 20 < y < oy + 125 * s: continue
        col = C["orangeL"] if random.random() < .16 else C["cyanL"]
        g.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.choice([1, 1.4, 2, 2.6])}" fill="{col}" opacity="{random.uniform(.25, .85):.2f}"/>')
    # viñeta: los bordes se funden con el fondo del sitio (sin recuadro visible)
    g.append(f'<rect width="{W}" height="{H}" fill="url(#hVig)"/>')
    return save("hero-a-3d", "".join(g), W, H, defs("h") + ex)

def og(hero_png):
    """Imagen Open Graph 1200x630: hero a la derecha y logo + lema a la izquierda."""
    from PIL import Image, ImageDraw
    base = Image.new("RGB", (1200, 630), C["bg"])
    h = Image.open(hero_png).convert("RGB").resize((840, 630))
    base.paste(h, (500, 0))
    # degradado de fusión hacia la izquierda
    grad = Image.new("L", (420, 630)); d = ImageDraw.Draw(grad)
    for x in range(420): d.line([(x, 0), (x, 630)], fill=int(255 * (1 - x / 420)))
    base.paste(Image.new("RGB", (420, 630), C["bg"]), (500, 0), grad)
    tmp = os.path.join(PNG, "_og-logo.png")
    png(os.path.join(SVG, "alevitech-logo-horizontal-oscuro.svg"), tmp, 560)
    logo = Image.open(tmp).convert("RGBA"); base.paste(logo, (70, 240), logo); os.remove(tmp)
    lema = word("Soluciones tech integrales para tu negocio", 0, 0, 26, C["muted"], 0)
    ls = save("_og-lema", f'<g transform="translate(4 32)">{lema[0]}</g>', int(lema[1] + 8), 44)
    png(ls, tmp, int(lema[1] + 8)); os.remove(ls)
    t = Image.open(tmp).convert("RGBA"); base.paste(t, (74, 370), t); os.remove(tmp)
    base.save(os.path.join(ROOT, "src", "app", "opengraph-image.png"), optimize=True)

if __name__ == "__main__":
    r = marca()
    hs = hero()
    # PNG HD (originales) y publicados
    for nombre, ancho in (("alevitech-isotipo", 2048), ("alevitech-isotipo-circuitos", 2048), ("alevitech-app-icon", 1024),
                          ("alevitech-logo-horizontal-oscuro", 3200), ("alevitech-logo-horizontal-claro", 3200),
                          ("alevitech-logo-vertical", 2400), ("hero-a-3d", 3200)):
        png(os.path.join(SVG, f"{nombre}.svg"), os.path.join(PNG, f"{nombre}.png"), ancho)
    for nombre in ("alevitech-isotipo", "alevitech-logo-horizontal-oscuro", "alevitech-logo-horizontal-claro", "alevitech-logo-vertical"):
        with open(os.path.join(SVG, f"{nombre}.svg")) as f, open(os.path.join(PUB, "images", "marca", f"{nombre}.svg"), "w") as o:
            o.write(f.read())
    with open(os.path.join(SVG, "alevitech-app-icon.svg")) as f, open(os.path.join(ROOT, "src", "app", "icon.svg"), "w") as o:
        o.write(f.read())
    png(r["icon"], os.path.join(ROOT, "src", "app", "apple-icon.png"), 180)
    png(r["icon"], os.path.join(PUB, "icon-192.png"), 192)
    png(r["icon"], os.path.join(PUB, "icon-512.png"), 512)
    png(hs, os.path.join(PUB, "images", "hero", "hero-a-3d.png"), 1600)
    og(os.path.join(PNG, "hero-a-3d.png"))
    print("Marca v2 generada.")
