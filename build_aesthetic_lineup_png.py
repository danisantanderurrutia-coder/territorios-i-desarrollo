import os
from PIL import Image, ImageDraw, ImageFont

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/660ab513-85c8-4f1d-b962-b28d9502c26a"

# 1. Render all 6 SVGs to PNG
for i in range(1, 7):
    os.system(f"npx -y @resvg/resvg-js-cli --fit-width 400 assets/logo_aesthetic{i}.svg /tmp/logo_a{i}.png")

# Load rendered logos
logos = [Image.open(f"/tmp/logo_a{i}.png").convert("RGBA") for i in range(1, 7)]

# Grid Dimensions (2 rows x 3 columns)
canvas_width = 1440
canvas_height = 980
bg_color = (11, 15, 25) # #0b0f19

canvas = Image.new("RGBA", (canvas_width, canvas_height), bg_color)
draw = ImageDraw.Draw(canvas)

# Fonts
try:
    font_header_tag = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 13)
    font_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 34)
    font_subtitle = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 17)
    font_card_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 19)
    font_card_sub = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 13)
    font_badge = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 11)
    font_desc = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 12)
except Exception:
    font_header_tag = ImageFont.load_default()
    font_title = ImageFont.load_default()
    font_subtitle = ImageFont.load_default()
    font_card_title = ImageFont.load_default()
    font_card_sub = ImageFont.load_default()
    font_badge = ImageFont.load_default()
    font_desc = ImageFont.load_default()

# Header Tag & Title
draw.rounded_rectangle([canvas_width // 2 - 160, 25, canvas_width // 2 + 160, 52], radius=14, fill=(15, 30, 55), outline=(56, 189, 248), width=1)
draw.text((canvas_width // 2, 38), "LINEUP CONTEMPORÁNEO & AESTHETIC", fill=(56, 189, 248), font=font_header_tag, anchor="mm")

draw.text((canvas_width // 2, 85), "CIENCIA i TERRITORIO — Rediseño de Isotipos Fluidos", fill=(255, 255, 255), font=font_title, anchor="ms")
draw.text((canvas_width // 2, 115), "6 Propuestas Modernas (Sin Marco Rígido de Medalla) — Variantes de Alta Estética Visual", fill=(148, 163, 184), font=font_subtitle, anchor="ms")

cards_data = [
    {
        "badge": "OPCIÓN 1 — RECOMENDADA",
        "color": (56, 189, 248),
        "badge_bg": (15, 45, 75),
        "title": "Topografía Constelada",
        "sub": "Curvas Andinas + Nodos + Estrella Ceníte",
        "img": logos[0],
        "features": ["• Formas orgánicas abiertas y fluidas", "• Constelación cian de popularización", "• Destello minimalista ceníte"]
    },
    {
        "badge": "OPCIÓN 2 — EVOLUCIONADO",
        "color": (255, 195, 0),
        "badge_bg": (60, 48, 10),
        "title": "El Faro Prisma",
        "sub": "Prisma de Divulgación + Relieve Andino",
        "img": logos[1],
        "features": ["• Reemplaza el marco postal rígido", "• Faro de luz cristalina cibernética", "• Capas de relieve marino y cordillera"]
    },
    {
        "badge": "OPCIÓN 3 — INFINITO",
        "color": (52, 211, 153),
        "badge_bg": (12, 50, 38),
        "title": "Cinta Éter Infinito",
        "sub": "Bucle Möbius + Núcleo Científico",
        "img": logos[2],
        "features": ["• Cinta continua en gradiente cyan-verde", "• Geometría fluida contemporánea", "• Núcleo cuántico de sabiduría"]
    },
    {
        "badge": "OPCIÓN 4 — HORIZONTE",
        "color": (168, 85, 247),
        "badge_bg": (45, 20, 70),
        "title": "El Libro del Horizonte",
        "sub": "Páginas Abiertas + Sabiduría & Tierra",
        "img": logos[3],
        "features": ["• Hojas que se funden en cordilleras", "• Sol naciente de conocimiento abierto", "• Adaptación de la propuesta adjunta"]
    },
    {
        "badge": "OPCIÓN 5 — PRISMA",
        "color": (56, 189, 248),
        "badge_bg": (15, 45, 75),
        "title": "Prisma de Divulgación",
        "sub": "Luz de Sabiduría + Relieve de Paisaje",
        "img": logos[4],
        "features": ["• Haz de luz prismático vertical", "• Ondas de territorio y ecosistema", "• Adaptación de la propuesta adjunta"]
    },
    {
        "badge": "OPCIÓN 6 — MONOGRAMA",
        "color": (251, 191, 36),
        "badge_bg": (60, 48, 10),
        "title": "Monograma C+T Cyber",
        "sub": "C + T Entrelazadas + Nodos de Red",
        "img": logos[5],
        "features": ["• Tipografía suiza abstracta C y T", "• Integración bio-tech de red", "• Alta estética minimalista tech"]
    }
]

card_w = 420
card_h = 360
start_x = 45
start_y = 150
gap_x = 35
gap_y = 30

for idx, card in enumerate(cards_data):
    row = idx // 3
    col = idx % 3
    
    cx = start_x + col * (card_w + gap_x)
    cy = start_y + row * (card_h + gap_y)
    
    # Card Base Container
    card_box = [cx, cy, cx + card_w, cy + card_h]
    draw.rounded_rectangle(card_box, radius=18, fill=(17, 24, 39), outline=(31, 41, 55), width=2)
    
    # Badge
    badge_x = cx + 20
    badge_y = cy + 18
    draw.rounded_rectangle([badge_x, badge_y, badge_x + 195, badge_y + 24], radius=12, fill=card["badge_bg"], outline=card["color"], width=1)
    draw.text((badge_x + 97, badge_y + 12), card["badge"], fill=card["color"], font=font_badge, anchor="mm")
    
    # Title & Subtitle
    draw.text((cx + 20, cy + 54), card["title"], fill=(248, 250, 252), font=font_card_title)
    draw.text((cx + 20, cy + 78), card["sub"], fill=(148, 163, 184), font=font_card_sub)
    
    # Logo Box (Right aligned or center)
    logo_box = [cx + 215, cy + 105, cx + card_w - 18, cy + card_h - 18]
    draw.rounded_rectangle(logo_box, radius=12, fill=(7, 10, 18), outline=(30, 41, 59), width=1)
    
    # Paste logo image inside logo box
    logo_img = card["img"].resize((180, 180), Image.Resampling.LANCZOS)
    canvas.paste(logo_img, (cx + 220, cy + 122), logo_img)
    
    # Features List on Left Side of Card
    feat_y = cy + 125
    for feat in card["features"]:
        draw.text((cx + 20, feat_y), feat, fill=(203, 213, 225), font=font_desc)
        feat_y += 32

output_repo_path = f"{assets_dir}/logos_aesthetic_lineup.png"
output_artifact_path = f"{artifact_dir}/logos_aesthetic_lineup.png"

canvas.save(output_repo_path, "PNG")
canvas.save(output_artifact_path, "PNG")

print(f"Successfully generated clean 6-logo aesthetic lineup PNG at:\n- {output_repo_path}\n- {output_artifact_path}")
