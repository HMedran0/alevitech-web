"""Ilustraciones isométricas de las líneas de servicio añadidas en la spec 003.

Uso:  python scripts/generar-ilustraciones-servicios.py
Salida: assets/marca/svg/servicio-*.svg  (exportar a PNG con: rsvg-convert -w 1600 archivo.svg -o archivo.png)
Mismo lenguaje visual que scripts/generar-assets.py (plataforma oscura, prismas cian/azul, acento naranja).
"""
import math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "marca", "svg")
os.makedirs(OUT, exist_ok=True)
C = dict(s1="#0B1220", line="#1E2A44", cyan="#22D3EE", cyanL="#67E8F9", cyanD="#0891B2", blue="#3B82F6",
         orange="#FB923C", orangeL="#FDBA74", text="#E6EDF7")

def pts(p): return " ".join(f"{x:.1f},{y:.1f}" for x, y in p)
COS, SIN = math.cos(math.pi / 6), math.sin(math.pi / 6)
def mk(ox, oy, s):
    return lambda x, y, z: (ox + (x - y) * COS * s, oy + (x + y) * SIN * s - z * s)

def box(P, x, y, z, w, d, h, top, left, right, stroke=None):
    t = [P(x, y, z+h), P(x+w, y, z+h), P(x+w, y+d, z+h), P(x, y+d, z+h)]
    l = [P(x, y+d, z), P(x+w, y+d, z), P(x+w, y+d, z+h), P(x, y+d, z+h)]
    r = [P(x+w, y, z), P(x+w, y+d, z), P(x+w, y+d, z+h), P(x+w, y, z+h)]
    st = f' stroke="{stroke}" stroke-width="1.2" stroke-linejoin="round"' if stroke else ""
    return f'<polygon points="{pts(l)}" fill="{left}"{st}/><polygon points="{pts(r)}" fill="{right}"{st}/><polygon points="{pts(t)}" fill="{top}"{st}/>'

def plane(P, x, y, z, w, d, fill, extra=""):
    return f'<polygon points="{pts([P(x,y,z),P(x+w,y,z),P(x+w,y+d,z),P(x,y+d,z)])}" fill="{fill}" {extra}/>'

DEFS = f'''<defs>
<linearGradient id="tC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C['cyanL']}"/><stop offset="1" stop-color="{C['cyan']}"/></linearGradient>
<linearGradient id="lC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C['cyanD']}"/><stop offset="1" stop-color="#0B3B4D"/></linearGradient>
<linearGradient id="rC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#155E75"/><stop offset="1" stop-color="#082430"/></linearGradient>
<linearGradient id="tB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93C5FD"/><stop offset="1" stop-color="{C['blue']}"/></linearGradient>
<linearGradient id="lB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D4ED8"/><stop offset="1" stop-color="#172554"/></linearGradient>
<linearGradient id="rB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E3A8A"/><stop offset="1" stop-color="#0B1640"/></linearGradient>
<linearGradient id="tO" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C['orangeL']}"/><stop offset="1" stop-color="{C['orange']}"/></linearGradient>
<linearGradient id="lO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F97316"/><stop offset="1" stop-color="#7C2D12"/></linearGradient>
<linearGradient id="rO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2410C"/><stop offset="1" stop-color="#431407"/></linearGradient>
<linearGradient id="tD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1F2B45"/><stop offset="1" stop-color="#141D33"/></linearGradient>
<linearGradient id="lD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121A2E"/><stop offset="1" stop-color="#0A0F1C"/></linearGradient>
<linearGradient id="rD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1526"/><stop offset="1" stop-color="#070B14"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C['cyanL']}"/><stop offset="1" stop-color="{C['blue']}"/></linearGradient>
<radialGradient id="gl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{C['cyan']}" stop-opacity="0.35"/><stop offset="1" stop-color="{C['cyan']}" stop-opacity="0"/></radialGradient>
<radialGradient id="glO" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{C['orange']}" stop-opacity="0.4"/><stop offset="1" stop-color="{C['orange']}" stop-opacity="0"/></radialGradient>
<filter id="b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>'''
CYAN = ("url(#tC)", "url(#lC)", "url(#rC)"); BLUE = ("url(#tB)", "url(#lB)", "url(#rB)")
ORNG = ("url(#tO)", "url(#lO)", "url(#rO)"); DARK = ("url(#tD)", "url(#lD)", "url(#rD)")

def base(P, size=8):
    g = [box(P, 0, 0, -0.6, size, size, 0.6, *DARK, stroke=C["line"])]
    for i in range(1, size):
        for a, b in (((i, 0), (i, size)), ((0, i), (size, i))):
            p, q = P(a[0], a[1], 0), P(b[0], b[1], 0)
            g.append(f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="{C["cyan"]}" stroke-opacity="0.12"/>')
    return "".join(g)

def dot(x, y, r, col):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r*2.6:.1f}" fill="{col}" opacity="0.5" filter="url(#b6)"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{col}"/>'

def save(name, body):
    with open(os.path.join(OUT, f"{name}.svg"), "w") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">{DEFS}{body}</svg>')

def ciberseguridad():
    P = mk(400, 260, 34); g = ['<ellipse cx="400" cy="320" rx="330" ry="220" fill="url(#gl)"/>', base(P)]
    g.append(box(P, 1.0, 4.6, 0, 2.2, 2.2, 1.6, *DARK, stroke=C["line"]))
    for k in range(3):
        x, y = P(1.4 + k * 0.5, 6.8, 0.9); g.append(dot(x, y, 2.4, C["cyanL"] if k else C["orangeL"]))
    # escudo frontal
    cx, cy = P(4.2, 3.6, 3.2)
    s = 1.45
    shield = f"M{cx},{cy-110*s} L{cx+92*s},{cy-78*s} L{cx+92*s},{cy-6*s} C{cx+92*s},{cy+58*s} {cx+44*s},{cy+96*s} {cx},{cy+116*s} C{cx-44*s},{cy+96*s} {cx-92*s},{cy+58*s} {cx-92*s},{cy-6*s} L{cx-92*s},{cy-78*s} Z"
    g.append(f'<path d="{shield}" fill="{C["cyan"]}" opacity="0.35" filter="url(#b6)" transform="translate(10 10)"/>')
    g.append(f'<path d="{shield}" fill="#0E2A3A" stroke="url(#sh)" stroke-width="7" stroke-linejoin="round"/>')
    inner = shield.replace(str(s), "x")  # no usado: el interior se dibuja con escala menor
    s2 = 1.1
    shield2 = f"M{cx},{cy-110*s2} L{cx+92*s2},{cy-78*s2} L{cx+92*s2},{cy-6*s2} C{cx+92*s2},{cy+58*s2} {cx+44*s2},{cy+96*s2} {cx},{cy+116*s2} C{cx-44*s2},{cy+96*s2} {cx-92*s2},{cy+58*s2} {cx-92*s2},{cy-6*s2} L{cx-92*s2},{cy-78*s2} Z"
    g.append(f'<path d="{shield2}" fill="url(#sh)" opacity="0.18"/>')
    # candado
    g.append(f'<path d="M{cx-30},{cy-10} v-26 a30,30 0 0 1 60,0 v26" fill="none" stroke="{C["text"]}" stroke-width="10" stroke-linecap="round"/>')
    g.append(f'<rect x="{cx-48}" y="{cy-12}" width="96" height="76" rx="14" fill="url(#tO)"/>')
    g.append(f'<circle cx="{cx}" cy="{cy+18}" r="10" fill="#431407"/><rect x="{cx-4}" y="{cy+22}" width="8" height="22" rx="3" fill="#431407"/>')
    # órbita de escaneo
    g.append(f'<ellipse cx="{cx}" cy="{cy+20}" rx="230" ry="62" fill="none" stroke="{C["cyan"]}" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="3 12" stroke-linecap="round" transform="rotate(-10 {cx} {cy+20})"/>')
    g.append(dot(cx + 222, cy - 10, 5, C["orangeL"]))
    g.append(box(P, 6.2, 0.8, 0, 1.0, 1.0, 1.0, *BLUE))
    return "".join(g)

def tienda():
    P = mk(400, 250, 34); g = ['<ellipse cx="400" cy="320" rx="330" ry="220" fill="url(#gl)"/>', base(P)]
    g.append(box(P, 1.4, 1.4, 0, 4.4, 3.4, 2.6, "#13213B", "url(#lC)", "url(#rC)"))
    # vitrina y puerta en la cara frontal (y = 4.8)
    y = 4.8
    g.append(f'<polygon points="{pts([P(1.8,y,0.4),P(3.4,y,0.4),P(3.4,y,1.8),P(1.8,y,1.8)])}" fill="#0B1220" stroke="{C["cyanL"]}" stroke-opacity=".6"/>')
    g.append(f'<polygon points="{pts([P(3.9,y,0),P(5.1,y,0),P(5.1,y,1.9),P(3.9,y,1.9)])}" fill="#0B1220" stroke="{C["cyanL"]}" stroke-opacity=".6"/>')
    # toldo a rayas
    for i in range(8):
        col = C["orange"] if i % 2 == 0 else C["text"]
        x0 = 1.4 + i * 0.55
        g.append(f'<polygon points="{pts([P(x0,y,2.6),P(x0+0.55,y,2.6),P(x0+0.55,y+0.9,2.1),P(x0,y+0.9,2.1)])}" fill="{col}"/>')
    # letrero
    g.append(box(P, 2.2, 1.4, 2.6, 2.8, 0.25, 0.8, *CYAN))
    # bolsa de compras
    bx, by = P(6.4, 5.6, 0)
    g.append(f'<path d="M{bx-36},{by-20} l8,-70 h56 l8,70 z" fill="url(#tO)"/><path d="M{bx-14},{by-88} a14,14 0 0 1 28,0" fill="none" stroke="#7C2D12" stroke-width="5"/>')
    # tarjeta de pago
    tx, ty = P(0.6, 6.4, 1.2)
    g.append(f'<g transform="rotate(-18 {tx} {ty})"><rect x="{tx-50}" y="{ty-32}" width="100" height="64" rx="10" fill="url(#tB)"/><rect x="{tx-50}" y="{ty-16}" width="100" height="12" fill="#172554"/><rect x="{tx-38}" y="{ty+8}" width="22" height="14" rx="3" fill="{C["orangeL"]}"/></g>')
    # carrito de check
    cx, cy = P(3.6, 3.1, 4.6)
    g.append(f'<circle cx="{cx}" cy="{cy}" r="30" fill="#0E2A3A" stroke="{C["cyan"]}" stroke-width="3"/><path d="M{cx-12},{cy} l8,9 l16,-18" fill="none" stroke="{C["cyanL"]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')
    return "".join(g)

def saas():
    P = mk(400, 260, 34); g = ['<ellipse cx="400" cy="320" rx="330" ry="220" fill="url(#gl)"/>', base(P)]
    for i, (z, col) in enumerate(((0.3, "#0F1A2F"), (1.5, "#13213B"), (2.7, "#172A4A"))):
        x0 = 1.2 + i * 0.3
        g.append(box(P, x0, x0, z, 5.0, 4.4, 0.18, col, "#0B1220", "#080D18", stroke=C["cyan"]))
        zt = z + 0.19
        g.append(plane(P, x0 + 0.3, x0 + 0.3, zt, 1.2, 3.8, "#1E3A5F"))
        if i == 2:
            g.append(plane(P, x0 + 1.8, x0 + 0.4, zt, 2.8, 1.4, "url(#tC)"))
            g.append(plane(P, x0 + 1.8, x0 + 2.1, zt, 1.3, 1.6, "url(#tO)"))
            g.append(plane(P, x0 + 3.3, x0 + 2.1, zt, 1.3, 1.6, "url(#tB)"))
    # nube
    cx, cy = P(4.0, 3.4, 6.4)
    g.append(f'<g opacity="0.95"><circle cx="{cx-46}" cy="{cy+6}" r="34" fill="url(#tB)"/><circle cx="{cx}" cy="{cy-14}" r="46" fill="url(#tC)"/><circle cx="{cx+50}" cy="{cy+8}" r="32" fill="url(#tB)"/><rect x="{cx-80}" y="{cy+6}" width="162" height="34" rx="17" fill="url(#tC)"/></g>')
    # flechas de suscripción (ciclo)
    g.append(f'<path d="M{cx-110},{cy+90} a120,46 0 0 1 220,0" fill="none" stroke="{C["orange"]}" stroke-width="4" stroke-dasharray="10 8"/><polygon points="{cx+118},{cy+84} {cx+104},{cy+98} {cx+124},{cy+102}" fill="{C["orange"]}"/>')
    for x, y, z in ((0.4, 6.6, 0), (6.8, 0.6, 0)):
        g.append(box(P, x, y, z, 0.8, 0.8, 0.8, *BLUE))
    return "".join(g)

def seo():
    P = mk(400, 250, 34); g = ['<ellipse cx="400" cy="320" rx="330" ry="220" fill="url(#gl)"/>', base(P)]
    # manzanas del mapa
    for (x, y, h, c) in ((0.8, 0.8, 0.7, DARK), (2.6, 0.8, 1.2, DARK), (0.8, 2.6, 0.9, DARK), (5.4, 5.2, 0.6, DARK), (5.4, 3.4, 1.0, DARK)):
        g.append(box(P, x, y, 0, 1.4, 1.4, h, *c, stroke=C["line"]))
    # calle resaltada (ruta)
    route = [P(0.4, 4.6, 0.02), P(4.6, 4.6, 0.02), P(4.6, 7.4, 0.02)]
    g.append(f'<polyline points="{pts(route)}" fill="none" stroke="{C["cyan"]}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/>')
    # barras de crecimiento
    for i, h in enumerate((1.0, 1.8, 2.8)):
        g.append(box(P, 5.6 + i * 0.75, 0.8, 0, 0.55, 0.55, h, *(ORNG if i == 2 else CYAN)))
    # pin
    px, py = P(3.2, 3.2, 0)
    g.append(f'<ellipse cx="{px}" cy="{py}" rx="46" ry="18" fill="url(#glO)"/>')
    g.append(f'<path d="M{px},{py-6} c-38,-48 -58,-78 -58,-108 a58,58 0 0 1 116,0 c0,30 -20,60 -58,108z" fill="url(#tO)"/><circle cx="{px}" cy="{py-116}" r="22" fill="#431407"/>')
    # lupa
    lx, ly = P(1.2, 6.0, 2.6)
    g.append(f'<circle cx="{lx}" cy="{ly}" r="42" fill="#0E2A3A" fill-opacity="0.7" stroke="url(#sh)" stroke-width="9"/><line x1="{lx+30}" y1="{ly+30}" x2="{lx+74}" y2="{ly+74}" stroke="{C["cyanL"]}" stroke-width="14" stroke-linecap="round"/>')
    for k in range(3):
        g.append(f'<rect x="{lx-22}" y="{ly-16+k*13}" width="{44-k*12}" height="7" rx="3" fill="{C["cyanL"]}" opacity="{0.9-k*0.25:.2f}"/>')
    return "".join(g)

def consultoria():
    P = mk(400, 250, 34); g = ['<ellipse cx="400" cy="320" rx="330" ry="220" fill="url(#gl)"/>', base(P)]
    # escalera de transformación
    steps = [(1.0, 5.4, 0.7, DARK), (2.4, 4.0, 1.5, BLUE), (3.8, 2.6, 2.4, CYAN), (5.2, 1.2, 3.4, CYAN)]
    for x, y, h, c in steps:
        g.append(box(P, x, y, 0, 1.4, 1.4, h, *c, stroke=None if c != DARK else C["line"]))
    # bandera en la cima
    fx, fy = P(5.9, 1.9, 3.4)
    g.append(f'<line x1="{fx}" y1="{fy}" x2="{fx}" y2="{fy-96}" stroke="{C["text"]}" stroke-width="4"/><polygon points="{fx},{fy-96} {fx+56},{fy-80} {fx},{fy-62}" fill="url(#tO)"/>')
    # bombillo (idea)
    bx, by = P(1.4, 2.0, 3.6)
    g.append(f'<circle cx="{bx}" cy="{by}" r="70" fill="url(#glO)"/><circle cx="{bx}" cy="{by}" r="32" fill="url(#tO)"/><rect x="{bx-14}" y="{by+28}" width="28" height="20" rx="4" fill="{C["line"]}"/><path d="M{bx-12},{by+4} l8,-10 l8,10 l8,-10" fill="none" stroke="#7C2D12" stroke-width="3"/>')
    # engranaje
    gx, gy = P(6.6, 5.8, 0.2)
    teeth = "".join(f'<rect x="{gx-6}" y="{gy-56}" width="12" height="16" rx="3" transform="rotate({k*45} {gx} {gy-26})" fill="url(#tB)"/>' for k in range(8))
    g.append(f'<g>{teeth}<circle cx="{gx}" cy="{gy-26}" r="32" fill="url(#tB)"/><circle cx="{gx}" cy="{gy-26}" r="12" fill="{C["s1"]}"/></g>')
    # trazo de ruta punteado del bombillo a la cima
    g.append(f'<path d="M{bx+40},{by+10} C{bx+120},{by+40} {fx-120},{fy-20} {fx-10},{fy-40}" fill="none" stroke="{C["cyan"]}" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/>')
    return "".join(g)

for nombre, fn in (("servicio-ciberseguridad", ciberseguridad), ("servicio-tiendas-en-linea", tienda),
                   ("servicio-saas", saas), ("servicio-seo-local", seo), ("servicio-consultoria", consultoria)):
    save(nombre, fn())
print("ok")
