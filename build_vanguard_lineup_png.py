import os
from PIL import Image, ImageDraw, ImageFont

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/660ab513-85c8-4f1d-b962-b28d9502c26a"

# 1. Render all 3 vanguard SVGs to PNG
for i in range(1, 4):
    os.system(f"npx -y @resvg/resvg-js-cli --fit-width 500 assets/logo_vanguard{i}.svg /tmp/logo_v{i}.png")

logos = [Image.open(f"/tmp/logo_v{i}.png").convert("RGBA") for i in range(1, 4)]

canvas_w = 1350
canvas_h = 620
bg_color = (11, 15, 25)

canvas = Image.new("RGBA", (canvas_w, canvas_h), bg_color)
draw = ImageDraw.Draw(canvas)

try:
    font_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 34)
    font_sub = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 16)
    font_card_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 20)
    font_card_sub = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 13)
    font_badge = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 11)
except Exception:
    font_title = ImageFont.load_default()
    font_sub = ImageFont.load_default()
    font_card_title = ImageFont.load_default()
    font_card_sub = ImageFont.load_default()
    font_badge = ImageFont.load_default()

# Header
draw.text((canvas_w // 2, 45), "CIENCIA i TERRITORIO", fill=(255, 255, 255), font=font_title, anchor="ms")
draw.text((canvas_w // 2, 78), "Diseño de Identidad Isotípica Vanguardista — 0% Medallas / 100% Vectorial Orgánico & Fluido", fill=(56, 189, 248), font=font_sub, anchor="ms")

cards = [
    {
        "badge": "OPCIÓN 1 — RECOMENDADA",
        "color": (56, 189, 248),
        "bg": (15, 45, 75),
        "title": "Nodo Territorio",
        "sub": "Línea Monolínea Andina + Destello Ceníte",
        "img": logos[0]
    },
    {
        "badge": "OPCIÓN 2 — CRISTALINO",
        "color": (52, 211, 153),
        "bg": (12, 50, 38),
        "title": "Faro Prismático Facetado",
        "sub": "Geometría Cristalina + Divulgación",
        "img": logos[1]
    },
    {
        "badge": "OPCIÓN 3 — CIBERNÉTICO",
        "color": (251, 191, 36),
        "bg": (60, 48, 10),
        "title": "Bucle Infinito Monograma C+T",
        "sub": "Trazo Fluido Asimétrico + Red de Nodos",
        "img": logos[2]
    }
]

card_w = 390
card_h = 470
start_x = 45
start_y = 115
gap = 45

for idx, card in enumerate(cards):
    cx = start_x + idx * (card_w + gap)
    cy = start_y
    
    # Card base
    draw.rounded_rectangle([cx, cy, cx + card_w, cy + card_h], radius=20, fill=(17, 24, 39), outline=(31, 41, 55), width=2)
    
    # Badge
    badge_x = cx + 25
    badge_y = cy + 25
    draw.rounded_rectangle([badge_x, badge_y, badge_x + 195, badge_y + 26], radius=13, fill=card["bg"], outline=card["color"], width=1)
    draw.text((badge_x + 97, badge_y + 13), card["badge"], fill=card["color"], font=font_badge, anchor="mm")
    
    # Title & Sub
    draw.text((cx + 25, cy + 68), card["title"], fill=(248, 250, 252), font=font_card_title)
    draw.text((cx + 25, cy + 94), card["sub"], fill=(148, 163, 184), font=font_card_sub)
    
    # Preview Box
    draw.rounded_rectangle([cx + 25, cy + 125, cx + card_w - 25, cy + card_h - 25], radius=14, fill=(7, 10, 18), outline=(30, 41, 59), width=1)
    
    # Paste logo
    resized_logo = card["img"].resize((260, 260), Image.Resampling.LANCZOS)
    canvas.paste(resized_logo, (cx + (card_w - 260) // 2, cy + 140), resized_logo)

output_repo = f"{assets_dir}/vanguard_logos_side_by_side.png"
output_art = f"{artifact_dir}/vanguard_logos_side_by_side.png"

canvas.save(output_repo, "PNG")
canvas.save(output_art, "PNG")

print(f"Generated Vanguard Logos Side-by-Side PNG at:\n- {output_repo}\n- {output_art}")
