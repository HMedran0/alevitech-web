"""Ilustraciones de producto para la demo (SVG → WebP 480x360, ~10-20 KB c/u).

Uso: python scripts/generar-imagenes.py   (requiere rsvg-convert y Pillow)
Salida: src/assets/productos/*.webp
Son ilustraciones propias: no se usan fotos de terceros. Para un cliente real, se reemplazan por sus fotos.
"""
import io, os, subprocess
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "assets", "productos")
os.makedirs(OUT, exist_ok=True)

BG = {"hamb": "#FFE8CC", "perro": "#FFE3D6", "papas": "#FFF1C7", "bebida": "#DDF3F5", "extra": "#F3EBDD", "picada": "#FCE3D0"}

def wrap(body, bg):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">'
            f'<rect width="480" height="360" fill="{bg}"/>'
            f'<ellipse cx="240" cy="292" rx="170" ry="26" fill="#000" opacity=".08"/>{body}</svg>')

def bun_top(y, w=300, col="#E8A24C"):
    seeds = "".join(f'<ellipse cx="{240+dx}" cy="{y-48+dy}" rx="7" ry="3.5" fill="#FFF3D6" transform="rotate({r} {240+dx} {y-48+dy})"/>'
                    for dx, dy, r in ((-70, 10, -20), (-30, -8, 10), (10, 4, -15), (50, -6, 25), (80, 14, -5), (-100, 30, 15), (100, 34, 20)))
    return (f'<path d="M{240-w/2},{y} C{240-w/2},{y-110} {240+w/2},{y-110} {240+w/2},{y} Z" fill="{col}"/>'
            f'<path d="M{240-w/2+20},{y-30} C{240-w/2+40},{y-80} {240-30},{y-95} {240+20},{y-92}" stroke="#F6C47E" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>{seeds}')

def layer(y, h, col, w=310, wave=False):
    if wave:
        pts = " ".join(f"{240-w/2+i*w/12},{y+(10 if i%2 else 0)}" for i in range(13))
        return f'<polygon points="{240-w/2},{y-h} {240+w/2},{y-h} {240+w/2},{y} {pts}" fill="{col}"/>'
    return f'<rect x="{240-w/2}" y="{y-h}" width="{w}" height="{h}" rx="{h/2}" fill="{col}"/>'

def burger(patties=1, extra=None, chicken=False):
    g = ['<rect x="80" y="250" width="320" height="34" rx="17" fill="#E09A45"/>']  # pan base
    y = 250
    if extra == "maduro":
        g.append(layer(y, 14, "#F2B33D", 300)); y -= 12
    for _ in range(patties):
        if chicken:
            g.append(f'<path d="M95,{y} C100,{y-40} 380,{y-44} 385,{y} C360,{y+6} 120,{y+6} 95,{y}Z" fill="#D98B2B"/>')
            g.append("".join(f'<circle cx="{120+i*28}" cy="{y-18+(i%3)*5}" r="6" fill="#B96D1C"/>' for i in range(10)))
            y -= 36
        else:
            g.append(layer(y, 34, "#6B3A1E", 316)); y -= 30
        g.append(layer(y, 12, "#FFC93C", 330, wave=True)); y -= 10
    if extra == "tocineta":
        g.append(f'<path d="M100,{y} q40,-18 80,0 t80,0 t80,0 t60,0" stroke="#C2453A" stroke-width="14" fill="none" stroke-linecap="round"/>'); y -= 14
    g.append(layer(y, 12, "#E2453A", 300)); y -= 10   # tomate
    g.append(layer(y, 12, "#6DBE45", 336, wave=True)); y -= 8  # lechuga
    g.append(bun_top(y + 4))
    return "".join(g)

def hotdog(especial=False):
    g = ['<path d="M70,230 C70,290 410,290 410,230 L400,214 C330,250 150,250 80,214Z" fill="#E09A45"/>',
         '<rect x="60" y="186" width="360" height="52" rx="26" fill="#B5462E"/>',
         '<path d="M80,180 C150,150 330,150 400,180 L400,196 C330,170 150,170 80,196Z" fill="#E8A24C"/>',
         '<path d="M90,206 q30,-16 60,0 t60,0 t60,0 t60,0 t60,0" stroke="#FFC93C" stroke-width="7" fill="none" stroke-linecap="round"/>']
    if especial:
        g.append('<path d="M95,196 q30,-14 60,0 t60,0 t60,0 t60,0 t60,0" stroke="#F4E8C1" stroke-width="10" fill="none" stroke-linecap="round" opacity=".95"/>')
        g.append("".join(f'<rect x="{110+i*26}" y="{168+(i%2)*6}" width="14" height="6" rx="2" fill="#F2C14E"/>' for i in range(10)))
        g.append('<path d="M100,184 q40,-12 80,0 t80,0 t80,0 t40,0" stroke="#C2453A" stroke-width="8" fill="none" stroke-linecap="round"/>')
    return "".join(g)

def fries(n=11, box="#E2453A", h=1.0):
    g = []
    for i in range(n):
        x = 150 + i * (180 / (n - 1)); top = 95 + (i * 37 % 40)
        g.append(f'<rect x="{x-9}" y="{top}" width="18" height="{150*h}" rx="5" fill="#F7C548" transform="rotate({(i-n/2)*2.2} {x} 240)"/>')
    g.append(f'<path d="M140,170 L340,170 L318,290 L162,290Z" fill="{box}"/>')
    g.append('<path d="M150,190 L330,190" stroke="#fff" stroke-width="8" opacity=".5"/>')
    return "".join(g)

def salchipapa(familiar=False):
    g = ['<path d="M70,200 L410,200 L380,290 L100,290Z" fill="#F3EEE6"/>', '<path d="M70,200 L410,200 L404,214 L76,214Z" fill="#D9D1C3"/>']
    k = 18 if familiar else 11
    for i in range(k):
        x = 110 + (i * 53) % 260; y = 150 + (i * 29) % 50
        g.append(f'<rect x="{x}" y="{y}" width="16" height="70" rx="5" fill="#F7C548" transform="rotate({(i*37)%70-35} {x} {y+35})"/>')
    for i in range(7 if familiar else 4):
        x = 140 + i * (200 / (6 if familiar else 3)); y = 180 + (i % 2) * 14
        g.append(f'<rect x="{x-26}" y="{y}" width="52" height="20" rx="10" fill="#B5462E" transform="rotate({(i*25)%40-20} {x} {y+10})"/>')
    g.append('<path d="M120,176 q40,-20 80,0 t80,0 t80,0" stroke="#F4E8C1" stroke-width="8" fill="none" stroke-linecap="round" opacity=".9"/>')
    g.append('<path d="M150,168 q30,-12 60,0 t60,0 t60,0" stroke="#E2453A" stroke-width="5" fill="none" stroke-linecap="round"/>')
    return "".join(g)

def picada():
    g = ['<ellipse cx="240" cy="236" rx="200" ry="70" fill="#9C6B3F"/>', '<ellipse cx="240" cy="226" rx="190" ry="62" fill="#C08A55"/>']
    for i in range(6):
        g.append(f'<rect x="{110+i*44}" y="{196+(i%2)*14}" width="40" height="24" rx="10" fill="#7A3B22"/>')
    for i in range(5):
        g.append(f'<rect x="{140+i*40}" y="{176+(i%2)*10}" width="30" height="18" rx="6" fill="#B5462E"/>')
    for i in range(4):
        g.append(f'<ellipse cx="{150+i*60}" cy="{236+(i%2)*10}" rx="22" ry="10" fill="#F2B33D"/>')
    for i in range(8):
        g.append(f'<rect x="{120+i*30}" y="{150+(i*13)%20}" width="12" height="50" rx="4" fill="#F7C548" transform="rotate({(i*29)%50-25} {126+i*30} 175)"/>')
    g.append('<circle cx="340" cy="190" r="18" fill="#FDF6E3"/><circle cx="340" cy="190" r="10" fill="#6DBE45"/>')
    return "".join(g)

def vaso(liquido, tapa="#FFFFFF", hielo=True, fruta=None):
    g = [f'<path d="M170,90 L310,90 L292,290 L188,290Z" fill="#FFFFFF" opacity=".55"/>',
         f'<path d="M176,130 L304,130 L290,286 L190,286Z" fill="{liquido}"/>']
    if hielo:
        g.append('<rect x="200" y="140" width="34" height="30" rx="6" fill="#fff" opacity=".55"/><rect x="246" y="150" width="30" height="28" rx="6" fill="#fff" opacity=".45"/>')
    if fruta == "limon":
        g.append('<circle cx="304" cy="110" r="34" fill="#9CCB3B"/><circle cx="304" cy="110" r="26" fill="#D8EE8A"/><path d="M304,84 V136 M278,110 H330 M286,92 L322,128 M322,92 L286,128" stroke="#9CCB3B" stroke-width="3"/>')
    if fruta == "mora":
        g.append("".join(f'<circle cx="{292+dx}" cy="{104+dy}" r="10" fill="#5B1F4A"/>' for dx, dy in ((0, 0), (16, 4), (8, 16), (-8, 12), (20, 20))))
    g.append('<rect x="250" y="40" width="10" height="120" rx="5" fill="#E2453A" transform="rotate(12 255 100)"/>')
    return "".join(g)

def gaseosa():
    return ('<path d="M210,70 h60 v30 c0,10 30,30 30,60 v120 c0,10 -8,14 -16,14 h-88 c-8,0 -16,-4 -16,-14 v-120 c0,-30 30,-50 30,-60z" fill="#3A1F1A"/>'
            '<rect x="204" y="170" width="72" height="56" rx="6" fill="#E2453A"/><path d="M214,198 q26,-20 52,0" stroke="#fff" stroke-width="6" fill="none"/>'
            '<rect x="212" y="56" width="56" height="18" rx="4" fill="#E2453A"/>'
            '<path d="M222,110 v150" stroke="#fff" stroke-width="6" opacity=".25" stroke-linecap="round"/>')

def queso():
    return ('<path d="M120,250 L360,250 L360,180 L120,130Z" fill="#F7C548"/><path d="M120,130 L360,180 L392,160 L160,112Z" fill="#FFD86B"/>'
            '<circle cx="200" cy="200" r="16" fill="#E8AF2E"/><circle cx="290" cy="220" r="12" fill="#E8AF2E"/><circle cx="250" cy="170" r="9" fill="#E8AF2E"/><circle cx="330" cy="196" r="7" fill="#E8AF2E"/>')

def tocineta():
    return "".join(f'<path d="M110,{150+i*42} q50,-26 100,0 t100,0 t60,0" stroke="#B5362C" stroke-width="26" fill="none" stroke-linecap="round"/>'
                   f'<path d="M110,{150+i*42} q50,-26 100,0 t100,0 t60,0" stroke="#F2B9A8" stroke-width="7" fill="none" stroke-linecap="round"/>' for i in range(3))

PRODUCTOS = {
    "hamburguesa-clasica": (lambda: burger(1), "hamb"),
    "hamburguesa-doble": (lambda: burger(2), "hamb"),
    "hamburguesa-pollo": (lambda: burger(1, chicken=True), "hamb"),
    "hamburguesa-ranchera": (lambda: burger(1, extra="tocineta") + "", "hamb"),
    "perro-sencillo": (lambda: hotdog(False), "perro"),
    "perro-especial": (lambda: hotdog(True), "perro"),
    "salchipapa-personal": (lambda: salchipapa(False), "papas"),
    "salchipapa-familiar": (lambda: salchipapa(True), "papas"),
    "picada-para-dos": (picada, "picada"),
    "gaseosa": (gaseosa, "bebida"),
    "limonada-natural": (lambda: vaso("#E7F5B8", fruta="limon"), "bebida"),
    "jugo-de-mora": (lambda: vaso("#8E2C5C", fruta="mora"), "bebida"),
    "papas-francesa": (lambda: fries(), "extra"),
    "queso-extra": (queso, "extra"),
    "tocineta-extra": (tocineta, "extra"),
}

for nombre, (fn, bg) in PRODUCTOS.items():
    svg = wrap(fn(), BG[bg])
    png = subprocess.run(["rsvg-convert", "-w", "480", "-h", "360"], input=svg.encode(), capture_output=True, check=True).stdout
    im = Image.open(io.BytesIO(png)).convert("RGB")
    im.save(os.path.join(OUT, f"{nombre}.webp"), "WEBP", quality=80, method=6)
print("ok", len(PRODUCTOS))
