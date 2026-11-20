import os
from PIL import Image, ImageDraw, ImageFont

# 1. Render latest SVGs to PNG
os.system("npx -y @resvg/resvg-js-cli --fit-width 400 assets/logo_option1.svg /tmp/logo1.png")
os.system("npx -y @resvg/resvg-js-cli --fit-width 400 assets/logo_option2.svg /tmp/logo2.png")
os.system("npx -y @resvg/resvg-js-cli --fit-width 400 assets/logo_option3.svg /tmp/logo3.png")

# Load rendered logo images
logo1_path = "/tmp/logo1.png"
logo2_path = "/tmp/logo2.png"
logo3_path = "/tmp/logo3.png"

img1 = Image.open(logo1_path).convert("RGBA")
img2 = Image.open(logo2_path).convert("RGBA")
img3 = Image.open(logo3_path).convert("RGBA")

# Canvas dimensions
canvas_width = 1280
canvas_height = 720
background_color = (11, 15, 25) # #0b0f19

canvas = Image.new("RGBA", (canvas_width, canvas_height), background_color)
draw = ImageDraw.Draw(canvas)

# Fonts
try:
    font_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 32)
    font_subtitle = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 17)
    font_card_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 19)
    font_card_sub = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 13)
    font_badge = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 11)
    font_desc = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 13)
except Exception:
    font_title = ImageFont.load_default()
    font_subtitle = ImageFont.load_default()
    font_card_title = ImageFont.load_default()
    font_card_sub = ImageFont.load_default()
    font_badge = ImageFont.load_default()
    font_desc = ImageFont.load_default()

# Header text
draw.text((canvas_width // 2, 45), "CIENCIA i TERRITORIO", fill=(255, 255, 255), font=font_title, anchor="ms")
draw.text((canvas_width // 2, 78), "Rediseño de Isotipos Contemporáneos — 3 Variantes de Identidad Visual", fill=(56, 189, 248), font=font_subtitle, anchor="ms")

# Cards setup
cards_data = [
    {
        "badge": "OPCIÓN 1 (RECOMENDADA)",
        "badge_color": (56, 189, 248),
        "badge_bg": (15, 45, 75),
        "title": "Emblema Ciencia + Territorio",
        "sub": "Topografía Andina + Nodos + Brújula",
        "img": img1,
        "features": [
            "• Brújula dorada en punto cénit",
            "• Curvas topográficas andinas",
            "• Constelación cian de nodos"
        ]
    },
    {
        "badge": "OPCIÓN 2",
        "badge_color": (255, 195, 0),
        "badge_bg": (60, 48, 10),
        "title": "Marco NatGeo Evolucionado",
        "sub": "Marco Rectangular + Mar & Átomo",
        "img": img2,
        "features": [
            "• Marco amarillo icónico NatGeo",
            "• Cumbre glaciar + Océano profundo",
            "• Núcleo y órbitas atómicas"
        ]
    },
    {
        "badge": "OPCIÓN 3",
        "badge_color": (52, 211, 153),
        "badge_bg": (12, 50, 38),
        "title": "Isotipo Bio-Tech Hexagonal",
        "sub": "Escudo Bio-Digital + Eje Dorado",
        "img": img3,
        "features": [
            "• Hoja esmeralda orgánica",
            "• Malla cyber-cian digital",
            "• Columna vertebral dorada"
        ]
    }
]

card_width = 370
card_height = 560
card_y = 115
start_x = 45
gap = 35

for idx, card in enumerate(cards_data):
    cx = start_x + idx * (card_width + gap)
    
    # Card Container
    card_box = [cx, card_y, cx + card_width, card_y + card_height]
    draw.rounded_rectangle(card_box, radius=18, fill=(17, 24, 39), outline=(31, 41, 55), width=2)
    
    # Badge
    badge_x = cx + 25
    badge_y = card_y + 25
    draw.rounded_rectangle([badge_x, badge_y, badge_x + 190, badge_y + 26], radius=13, fill=card["badge_bg"], outline=card["badge_color"], width=1)
    draw.text((badge_x + 95, badge_y + 13), card["badge"], fill=card["badge_color"], font=font_badge, anchor="mm")
    
    # Title & Subtitle
    draw.text((cx + 25, card_y + 66), card["title"], fill=(248, 250, 252), font=font_card_title)
    draw.text((cx + 25, card_y + 92), card["sub"], fill=(148, 163, 184), font=font_card_sub)
    
    # Logo Preview Box
    logo_box_bg = [cx + 25, card_y + 120, cx + card_width - 25, card_y + 375]
    draw.rounded_rectangle(logo_box_bg, radius=14, fill=(7, 10, 18), outline=(30, 41, 59), width=1)
    
    # Paste Logo
    logo_img = card["img"].resize((230, 230), Image.Resampling.LANCZOS)
    logo_x = cx + (card_width - 230) // 2
    logo_y = card_y + 132
    canvas.paste(logo_img, (logo_x, logo_y), logo_img)
    
    # Features
    feat_y = card_y + 395
    for feat in card["features"]:
        draw.text((cx + 25, feat_y), feat, fill=(203, 213, 225), font=font_desc)
        feat_y += 25

output_repo_path = "/Users/danielsantander/Documents/Ciencia i Territorio/assets/logos_side_by_side.png"
output_artifact_path = "/Users/danielsantander/.gemini/antigravity-ide/brain/660ab513-85c8-4f1d-b962-b28d9502c26a/logos_side_by_side.png"

canvas.save(output_repo_path, "PNG")
canvas.save(output_artifact_path, "PNG")

print(f"Generated clean side-by-side PNG image:\n- {output_repo_path}\n- {output_artifact_path}")
