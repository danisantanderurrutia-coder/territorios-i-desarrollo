import math
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# Target resolution
WIDTH = 1920
HEIGHT = 1080
CARD_W = 560
CARD_H = 820
CARD_Y = 180
GAP = 40
START_X = (WIDTH - (3 * CARD_W + 2 * GAP)) // 2

# Colors
BG_DARK = (11, 15, 25)          # #0b0f19
CARD_BG = (17, 24, 39)          # #111827
CARD_BORDER = (31, 41, 55)      # #1f2937
TEXT_WHITE = (243, 244, 246)
TEXT_MUTED = (156, 163, 175)

# Palette
NATGEO_YELLOW = (255, 195, 0)   # #ffc300
CYAN_ACCENT = (56, 189, 248)    # #38bdf8
TEAL_GREEN = (16, 185, 129)     # #10b981
NAVY_DEEP = (15, 23, 42)       # #0f172a
GOLD_WARM = (244, 162, 97)      # #f4a261

def create_base_canvas():
    img = Image.new("RGBA", (WIDTH, HEIGHT), BG_DARK + (255,))
    draw = ImageDraw.Draw(img)
    
    # Title Header
    try:
        title_font = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 42, index=1)
        subtitle_font = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 20, index=0)
        card_title_font = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 24, index=1)
        sub_font = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 16, index=0)
        brand_font_big = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 22, index=1)
        brand_sub_font = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 13, index=0)
    except Exception:
        title_font = ImageFont.load_default()
        subtitle_font = title_font
        card_title_font = title_font
        sub_font = title_font
        brand_font_big = title_font
        brand_sub_font = title_font

    # Draw Header
    draw.text((WIDTH//2, 50), "CIENCIA i TERRITORIO", fill=(255, 255, 255), font=title_font, anchor="mm")
    draw.text((WIDTH//2, 105), "Propuestas de Rediseño de Isotipo y Logotipo — Comparativa Visual", fill=CYAN_ACCENT, font=subtitle_font, anchor="mm")

    return img, draw, {
        'title': title_font,
        'subtitle': subtitle_font,
        'card_title': card_title_font,
        'sub': sub_font,
        'brand_big': brand_font_big,
        'brand_sub': brand_sub_font
    }

def draw_option_card(img, draw, fonts, index, title, subtitle):
    x = START_X + index * (CARD_W + GAP)
    y = CARD_Y
    
    # Draw card background
    card_img = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    cdraw = ImageDraw.Draw(card_img)
    
    # Rounded card rect
    cdraw.rounded_rectangle([0, 0, CARD_W, CARD_H], radius=16, fill=CARD_BG + (255,), outline=CARD_BORDER + (255,), width=2)
    
    # Header tag
    cdraw.rounded_rectangle([20, 20, 140, 50], radius=8, fill=(30, 41, 59, 255), outline=CYAN_ACCENT + (255,), width=1)
    cdraw.text((80, 35), f"OPCIÓN {index+1}", fill=CYAN_ACCENT, font=fonts['sub'], anchor="mm")
    
    # Card Title
    cdraw.text((20, 75), title, fill=TEXT_WHITE, font=fonts['card_title'])
    cdraw.text((20, 110), subtitle, fill=TEXT_MUTED, font=fonts['sub'])
    
    img.paste(card_img, (x, y), card_img)
    return x, y

def render_logo_1(cx, cy, size=180):
    # Option 1: Emblema Ciencia + Territorio (Circular Topography + Scientific Nodes Compass)
    logo_img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ldraw = ImageDraw.Draw(logo_img)
    
    r = size // 2
    # Outer glowing ring
    ldraw.ellipse([4, 4, size-4, size-4], fill=(15, 23, 42, 255), outline=CYAN_ACCENT + (255,), width=4)
    
    # Inner topographic mountain curves
    # Mountain 1 (Back)
    ldraw.polygon([(30, 120), (70, 70), (110, 110), (140, 80), (160, 120)], fill=(30, 58, 138, 255))
    # Mountain 2 (Front Andes peaks)
    ldraw.polygon([(20, 135), (60, 85), (95, 130), (130, 65), (165, 135)], fill=(16, 185, 129, 220))
    
    # Topographic contour lines (yellow gold)
    for offset in range(15, 60, 12):
        ldraw.arc([r-offset, r-offset, r+offset, r+offset], start=190, end=350, fill=NATGEO_YELLOW, width=2)

    # Compass Star / North Node at Top Summit
    ldraw.line([(r, 20), (r, 55)], fill=NATGEO_YELLOW, width=3)
    ldraw.line([(r-18, 38), (r+18, 38)], fill=NATGEO_YELLOW, width=3)
    ldraw.ellipse([r-5, 38-5, r+5, 38+5], fill=TEXT_WHITE)

    # Constellation Network Nodes
    nodes = [(45, 90), (75, 60), (120, 75), (145, 100), (95, 110), (60, 125)]
    for n in nodes:
        ldraw.ellipse([n[0]-4, n[1]-4, n[0]+4, n[1]+4], fill=CYAN_ACCENT)
    for i in range(len(nodes)-1):
        ldraw.line([nodes[i], nodes[i+1]], fill=(56, 189, 248, 180), width=2)
        
    return logo_img

def render_logo_2(cx, cy, size=180):
    # Option 2: Marco NatGeo Evolucionado (Iconic Yellow Frame with Eco-Science Emblem Inside)
    logo_img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ldraw = ImageDraw.Draw(logo_img)
    
    # Yellow Frame
    fw = 110
    fh = 160
    fx = (size - fw) // 2
    fy = (size - fh) // 2
    
    # Yellow rectangle with thick border
    ldraw.rectangle([fx, fy, fx+fw, fy+fh], fill=(15, 23, 42, 255), outline=NATGEO_YELLOW, width=8)
    
    # Inside content: Mountain + Atom / Orbit + Wave
    # Deep Blue Ocean wave at bottom inside frame
    ldraw.chord([fx+10, fy+fh-60, fx+fw-10, fy+fh-10], start=0, end=180, fill=(0, 119, 182, 255))
    
    # Mountain Peak
    ldraw.polygon([(fx+20, fy+fh-30), (fx+fw//2, fy+35), (fx+fw-20, fy+fh-30)], fill=(16, 185, 129, 230))
    
    # Scientific Atom Orbit in Gold/Cyan
    ldraw.ellipse([fx+25, fy+45, fx+fw-25, fy+95], fill=None, outline=CYAN_ACCENT, width=3)
    ldraw.ellipse([fx+35, fy+35, fx+fw-35, fy+105], fill=None, outline=NATGEO_YELLOW, width=2)
    # Core glowing proton/node
    ldraw.ellipse([fx+fw//2-7, fy+70-7, fx+fw//2+7, fy+70+7], fill=TEXT_WHITE)

    return logo_img

def render_logo_3(cx, cy, size=180):
    # Option 3: Isotipo Abstracto Geométrico (Organic Node Mesh + Andes Contour & Leaf Motif)
    logo_img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ldraw = ImageDraw.Draw(logo_img)
    
    r = size // 2
    
    # Hexagonal / Diamond Shield Frame in Emerald & Cyan
    points = [
        (r, 15), (r+75, 50), (r+75, 130), (r, 165), (r-75, 130), (r-75, 50)
    ]
    ldraw.polygon(points, fill=(15, 23, 42, 255), outline=(16, 185, 129, 255), width=3)
    
    # Organic leaf & mountain vectors inside
    # Leaf half (left)
    ldraw.pieslice([r-60, 40, r+10, 140], start=90, end=270, fill=(16, 185, 129, 200))
    # Mountain/Tech grid half (right)
    ldraw.polygon([(r, 40), (r+55, 95), (r, 140)], fill=(56, 189, 248, 180))
    
    # Geometric Tech Grid Lines
    grid_lines = [
        ((r, 40), (r+35, 60)), ((r+35, 60), (r+20, 100)), ((r+20, 100), (r+55, 95)),
        ((r, 90), (r+55, 95)), ((r, 140), (r+35, 60))
    ]
    for start, end in grid_lines:
        ldraw.line([start, end], fill=NATGEO_YELLOW, width=2)
        
    # Data Nodes
    nodes = [(r, 40), (r+35, 60), (r+20, 100), (r+55, 95), (r, 90), (r, 140), (r-35, 70), (r-40, 110)]
    for n in nodes:
        ldraw.ellipse([n[0]-4, n[1]-4, n[0]+4, n[1]+4], fill=TEXT_WHITE)

    return logo_img

def main():
    img, draw, fonts = create_base_canvas()
    
    options = [
        ("CIENCIA & TERRITORIO", "Emblema Brújula + Topografía + Nodos", render_logo_1),
        ("MARCO NATGEO EVOLUCIONADO", "Marco Amarillo + Isotipo Eco-Científico", render_logo_2),
        ("ISOTIPO GEOMÉTRICO TECH", "Malla de Nodos + Escudo Bio-Territorial", render_logo_3),
    ]
    
    for idx, (title, subtitle, render_func) in enumerate(options):
        cx, cy = draw_option_card(img, draw, fonts, idx, title, subtitle)
        
        # 1. Preview Dark Background Box (Isotipo Alone)
        box1_y = cy + 150
        draw.rounded_rectangle([cx + 30, box1_y, cx + CARD_W - 30, box1_y + 200], radius=12, fill=(15, 23, 42), outline=(51, 65, 85), width=1)
        draw.text((cx + 45, box1_y + 15), "ISOTIPO (Solo Ícono en Fondo Oscuro):", fill=TEXT_MUTED, font=fonts['sub'])
        
        logo = render_func(0, 0, size=140)
        img.paste(logo, (cx + CARD_W//2 - 70, box1_y + 45), logo)
        
        # 2. Preview Header Brand Integration (Logo + Text Layout)
        box2_y = box1_y + 220
        draw.rounded_rectangle([cx + 30, box2_y, cx + CARD_W - 30, box2_y + 140], radius=12, fill=(248, 250, 252), outline=(203, 213, 225), width=1)
        draw.text((cx + 45, box2_y + 12), "LOGOTIPO COMPLETO (En Cabecera Clara):", fill=(71, 85, 105), font=fonts['sub'])
        
        # Header sample inside light box
        logo_small = render_func(0, 0, size=70)
        img.paste(logo_small, (cx + 50, box2_y + 45), logo_small)
        
        # Brand text
        draw.text((cx + 135, box2_y + 50), "CIENCIA i TERRITORIO", fill=(15, 23, 42), font=fonts['brand_big'])
        draw.text((cx + 135, box2_y + 80), "Soberanía & Popularización del Conocimiento", fill=(100, 116, 139), font=fonts['brand_sub'])

        # 3. Description bullet points
        box3_y = box2_y + 160
        draw.rounded_rectangle([cx + 30, box3_y, cx + CARD_W - 30, box3_y + 250], radius=12, fill=(30, 41, 59), outline=(51, 65, 85), width=1)
        draw.text((cx + 45, box3_y + 15), "Puntos Fuertes & Significado:", fill=CYAN_ACCENT, font=fonts['sub'])
        
        bullets = []
        if idx == 0:
            bullets = [
                "• Une topografía andina/territorial con brújula.",
                "• Red de nodos que simboliza la ciencia popular.",
                "• Sensación institucional, académica y exploratoria.",
                "• Altamente versátil en favicon y membretes."
            ]
        elif idx == 1:
            bullets = [
                "• Mantiene la identidad icónica del marco NatGeo.",
                "• Incorpora dentro la ola oceánica y átomo/red.",
                "• Transición directa desde la versión actual.",
                "• Reconocimiento de marca inmediato y limpio."
            ]
        else:
            bullets = [
                "• Estética moderna, limpia, de vanguardia.",
                "• Escudo bio-tech con hoja verde y malla de datos.",
                "• Representa la soberanía tecnológica y ambiental.",
                "• Súper legible en dispositivos móviles y app."
            ]
            
        by = box3_y + 50
        for b in bullets:
            draw.text((cx + 45, by), b, fill=TEXT_WHITE, font=fonts['sub'])
            by += 42

    output_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/769aeda0-bd17-4dbf-9fa1-3d9994f24c84"
    os.makedirs(output_dir, exist_ok=True)
    out_path = os.path.join(output_dir, "logo_comparison.png")
    img.save(out_path, "PNG")
    print(f"Saved logo comparison image to: {out_path}")

if __name__ == "__main__":
    main()
