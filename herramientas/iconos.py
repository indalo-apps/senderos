# © 2026 Carlos Moreno Otto. Todos los derechos reservados.
# Dibuja el icono de Senderos (sierra, sol y un sendero que sube) y la imagen para compartir (og.png).
# Uso: python3 herramientas/iconos.py
from PIL import Image, ImageDraw, ImageFont
import os
R = os.path.join(os.path.dirname(__file__), "..")
VERDE, CREMA, CLARO, SOL, TIERRA = (47, 85, 70), (244, 236, 216), (190, 208, 196), (232, 176, 74), (154, 79, 36)

def dibujo(S, margen=0.0):
    """Icono cuadrado de S px; margen = parte del borde que se deja libre (para el icono «maskable»)."""
    k = 4; N = S * k
    im = Image.new("RGB", (N, N), VERDE); d = ImageDraw.Draw(im)
    m = margen * N; W = N - 2 * m
    P = lambda x, y: (m + x * W, m + y * W)
    d.ellipse([*P(0.62, 0.14), *P(0.84, 0.36)], fill=SOL)                                  # sol
    d.polygon([P(-0.05, 0.86), P(0.30, 0.40), P(0.46, 0.58), P(0.66, 0.30), P(1.05, 0.86)], fill=CLARO)   # sierra de atrás
    d.polygon([P(-0.05, 1.05), P(-0.05, 0.80), P(0.22, 0.56), P(0.42, 0.74), P(0.58, 0.60), P(1.05, 0.92), P(1.05, 1.05)], fill=CREMA)  # sierra de delante
    # el sendero: línea discontinua que sube en zigzag hasta el collado
    pts = [P(0.30, 1.0), P(0.52, 0.90), P(0.34, 0.82), P(0.50, 0.73), P(0.42, 0.68)]
    import math
    w = max(2, int(W * 0.035)); dash = W * 0.06; gap = W * 0.04
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        L = math.hypot(x2 - x1, y2 - y1); t = 0
        while t < L:
            a = t / L; b = min(1, (t + dash) / L)
            d.line([(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a), (x1 + (x2 - x1) * b, y1 + (y2 - y1) * b)], fill=TIERRA, width=w)
            t += dash + gap
    return im.resize((S, S), Image.LANCZOS)

def guardar(im, nombre): im.save(os.path.join(R, nombre), optimize=True); print(nombre)

for s, n in [(1024, "icon-1024.png"), (512, "icon-512.png"), (192, "icon-192.png"), (167, "icon-167.png"), (152, "icon-152.png"), (180, "apple-touch-icon.png"), (32, "favicon-32.png")]:
    guardar(dibujo(s), n)
guardar(dibujo(512, 0.1), "icon-maskable-512.png")

# og.png 1200×630
og = Image.new("RGB", (1200, 630), (244, 240, 232)); d = ImageDraw.Draw(og)
og.paste(dibujo(420), (60, 105))
def fuente(t, b=True):
    for f in ["/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf" if b else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(f): return ImageFont.truetype(f, t)
    return ImageFont.load_default()
d.text((530, 170), "Senderos", font=fuente(92), fill=VERDE)
d.text((534, 290), "Rutas a pie por Almería", font=fuente(44, False), fill=(31, 38, 35))
d.text((534, 360), "Buscador, mapa, fichas sin cobertura", font=fuente(30, False), fill=(82, 93, 87))
d.text((534, 402), "y tus rutas hechas.", font=fuente(30, False), fill=(82, 93, 87))
d.text((534, 480), "Contenido de senderosdealmeria.es (CC BY 4.0)", font=fuente(24, False), fill=(82, 93, 87))
guardar(og, "og.png")
