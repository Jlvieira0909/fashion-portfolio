import math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

random.seed(7); np.random.seed(7)
D = "public/recortes/"

def grao(w, h, cor, forca=9, trama=0):
    a = np.array(cor, float) + np.random.normal(0, forca, (h, w, 1))
    m = Image.fromarray(np.random.randint(0, 255, (h // 40, w // 40), np.uint8)).resize((w, h), 3)
    a += (np.array(m, float)[..., None] - 127) * .045
    if trama:
        a += np.random.normal(0, trama, (h, 1, 1)) + np.random.normal(0, trama, (1, w, 1))
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), "RGB")

grao(900, 900, (232, 227, 216), 6).save(D + "papel.jpg", quality=82)
grao(800, 800, (178, 170, 156), 7, 13).save(D + "linho.jpg", quality=78)
grao(1200, 900, (25, 23, 23), 5, 5).save(D + "fundo.jpg", quality=75)

m = grao(1200, 900, (214, 196, 163), 6); d = ImageDraw.Draw(m)
for k in range(7):
    p = [np.array([random.randint(-100, 1300), random.randint(-100, 1000)]) for _ in range(3)]
    pts = [tuple((1-t)**2*p[0] + 2*(1-t)*t*p[1] + t*t*p[2]) for t in np.linspace(0, 1, 90)]
    for i in range(0, 89, 3 if k % 2 else 1):
        d.line(pts[i:i+2], fill=(92, 72, 52), width=2)
    for i in range(10, 89, 26):
        x, y = pts[i]; d.polygon([(x-9, y), (x+9, y), (x, y+15)], outline=(92, 72, 52))
m.save(D + "molde.jpg", quality=80)

S = 1400; c = S // 2
mask = Image.new("L", (S, S), 0); d = ImageDraw.Draw(mask)
def disco(r, a, raio, v):
    x, y = c + r*math.cos(a), c + r*math.sin(a)
    d.ellipse([x-raio, y-raio, x+raio, y+raio], fill=v)
for i in range(36): disco(610, i*math.tau/36, 68, 255)
disco(0, 0, 615, 255)
for r, n, raio in [(645, 36, 24), (575, 72, 17), (470, 30, 38), (300, 20, 33), (150, 12, 27)]:
    for i in range(n): disco(r, i*math.tau/n, raio, 0)
for r0, r1 in [(340, 425), (190, 260)]:
    for r in range(r0, r1, 17):
        d.ellipse([c-r, c-r, c+r, c+r], outline=0, width=6)
    for i in range(120):
        a = i*math.tau/120
        d.line([c+r0*math.cos(a), c+r0*math.sin(a), c+r1*math.cos(a+.25), c+r1*math.sin(a+.25)], fill=255, width=5)
for i in range(16):
    a = i*math.tau/16
    for j in range(6): disco(530, a + (j-2.5)*.001, 1, 255); disco(520 + 22*math.cos(j*1.05), a + .045*math.sin(j*1.05), 13, 0)
r = grao(S, S, (238, 234, 225), 12, 8).convert("RGBA"); r.putalpha(mask)
r.resize((800, 800), 1).save(D + "renda.png")

def metal(nome, w, h, linhas):
    im = Image.new("RGBA", (w, h))
    d = ImageDraw.Draw(im)
    for larg, cor, o in [(26, (70, 70, 74), 0), (18, (150, 150, 156), -1), (7, (245, 245, 248), -4)]:
        for l in linhas:
            d.line([(x+o, y+o) for x, y in l], fill=cor + (255,), width=larg, joint="curve")
    im.resize((w//2, h//2), 1).save(D + nome)

def arco(cx, cy, r, a, b):
    return [(cx + r*math.cos(t), cy + r*math.sin(t)) for t in np.linspace(a, b, 40)]

pi = math.pi
metal("clipe.png", 220, 560, [[(150, 150), (150, 420)] + arco(100, 420, 50, 0, pi) + [(50, 110)] + arco(115, 110, 65, pi, 2*pi) + [(180, 450)] + arco(105, 450, 75, 0, pi) + [(30, 190)]])
metal("alfinete.png", 700, 220, [[(620, 60), (150, 60)] + arco(100, 100, 45, -pi/2, -2.5*pi) + [(150, 150), (640, 140)], arco(630, 75, 32, 0, 2*pi), [(640, 110), (660, 140)]])

def rasgado(nome, w, h, cor, trama=0):
    pts = [(x, 18 + random.randint(-9, 9)) for x in range(15, w-15, 14)]
    pts += [(w - 18 + random.randint(-5, 5), y) for y in range(20, h-20, 14)]
    pts += [(x, h - 18 + random.randint(-9, 9)) for x in range(w-15, 15, -14)]
    pts += [(18 + random.randint(-5, 5), y) for y in range(h-20, 20, -14)]
    k = Image.new("L", (w, h), 0); ImageDraw.Draw(k).polygon(pts, fill=255)
    im = grao(w, h, cor, 7, trama).convert("RGBA"); im.putalpha(k)
    im.save(D + nome)

rasgado("rasgo.png", 900, 700, (236, 232, 222))
rasgado("retalho.png", 600, 600, (198, 190, 178), 16)

S = 400
k = Image.new("L", (S, S), 0); d = ImageDraw.Draw(k)
d.ellipse([10, 10, 390, 390], fill=255)
for x in (150, 250):
    for y in (150, 250):
        d.ellipse([x-24, y-24, x+24, y+24], fill=0)
b = grao(S, S, (62, 46, 40), 6).convert("RGBA"); d = ImageDraw.Draw(b)
d.arc([14, 14, 386, 386], 150, 310, fill=(150, 126, 112, 255), width=12)
d.ellipse([52, 52, 348, 348], outline=(28, 20, 17, 255), width=14)
d.line([(150, 150), (250, 250)], fill=(225, 216, 200, 255), width=20)
d.line([(250, 150), (150, 250)], fill=(225, 216, 200, 255), width=20)
b.putalpha(k); b.resize((200, 200), 1).save(D + "botao.png")
