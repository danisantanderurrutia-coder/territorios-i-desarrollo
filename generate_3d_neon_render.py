import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/660ab513-85c8-4f1d-b962-b28d9502c26a"

canvas_w = 1200
canvas_h = 1200

# 1. Dark Futuristic Studio Background with Metallic Texture & Subtle Circuit Grid
bg = Image.new("RGBA", (canvas_w, canvas_h), (8, 10, 18, 255))
draw_bg = ImageDraw.Draw(bg)

# Metallic Grid Lines & Radial Vignette
for y in range(0, canvas_h, 40):
    draw_bg.line([(0, y), (canvas_w, y)], fill=(18, 24, 38, 180), width=1)
for x in range(0, canvas_w, 40):
    draw_bg.line([(x, 0), (x, canvas_h)], fill=(18, 24, 38, 180), width=1)

# Diagonal Tech Accents / Cables in Background
draw_bg.line([(0, 100), (300, 0)], fill=(30, 40, 65, 200), width=3)
draw_bg.line([(canvas_w, 200), (canvas_w - 400, 0)], fill=(30, 40, 65, 200), width=3)
draw_bg.line([(0, canvas_h - 200), (400, canvas_h)], fill=(30, 40, 65, 200), width=3)

# Background Ambient Neon Lights
light_layer = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
draw_light = ImageDraw.Draw(light_layer)
draw_light.ellipse([-100, -100, 500, 500], fill=(217, 70, 239, 50)) # Magenta glow
draw_light.ellipse([700, -100, 1300, 500], fill=(0, 243, 255, 50))  # Cyan glow
draw_light.ellipse([300, 700, 900, 1300], fill=(251, 191, 36, 40))  # Gold glow

light_layer = light_layer.filter(ImageFilter.GaussianBlur(120))
bg = Image.alpha_composite(bg, light_layer)

grid_positions = [
    {"cx": 320, "cy": 340, "title": "01. TOPOGRAFÍA CONSTELADA", "tag": "Relieve + Constelación Cyan"},
    {"cx": 880, "cy": 340, "title": "02. EL FARO PRISMA", "tag": "Prisma de Luz + Océano"},
    {"cx": 320, "cy": 840, "title": "03. CINTA ÉTER INFINITO", "tag": "Bucle Möbius + Núcleo Oro"},
    {"cx": 880, "cy": 840, "title": "04. EL LIBRO HORIZONTE", "tag": "Sabiduría + Cordillera"}
]

def draw_3d_neon_element(cx, cy, logo_type):
    logo_canvas = Image.new("RGBA", (500, 500), (0, 0, 0, 0))
    d = ImageDraw.Draw(logo_canvas)
    
    ox, oy = 250, 240
    
    if logo_type == 1:
        # Topografía Constelada: Mountain outline + Cyan Nodes + Golden Star
        mountain_points = [(ox - 110, oy + 50), (ox - 40, oy - 20), (ox + 20, oy + 20), (ox + 110, oy - 40)]
        mountain_points2 = [(ox - 110, oy + 80), (ox - 20, oy + 30), (ox + 50, oy + 60), (ox + 110, oy + 10)]
        
        # Extrusion
        for ext in range(12, 0, -1):
            ext_pts = [(p[0] + ext, p[1] + ext) for p in mountain_points]
            d.line(ext_pts, fill=(20, 30, 60, 255), width=10)
        
        # Neon Tube Lines
        d.line(mountain_points, fill=(0, 243, 255, 255), width=8)
        d.line(mountain_points2, fill=(52, 211, 153, 255), width=6)
        
        # Constellation Lines
        d.line([(ox - 80, oy - 30), (ox - 30, oy - 70), (ox, oy - 110), (ox + 30, oy - 70), (ox + 80, oy - 30)], fill=(0, 243, 255, 220), width=3)
        
        # Glowing Nodes
        for nx, ny in [(-80, -30), (-30, -70), (30, -70), (80, -30)]:
            d.ellipse([ox + nx - 7, oy + ny - 7, ox + nx + 7, oy + ny + 7], fill=(0, 243, 255, 255), outline=(255, 255, 255, 255), width=2)
            
        # Golden Zenith 3D Star
        d.polygon([(ox, oy - 145), (ox + 8, oy - 115), (ox + 35, oy - 110), (ox + 8, oy - 105), (ox, oy - 75), (ox - 8, oy - 105), (ox - 35, oy - 110), (ox - 8, oy - 115)], fill=(251, 191, 36, 255), outline=(255, 255, 255, 255), width=2)

    elif logo_type == 2:
        # El Faro Prisma
        d.polygon([(ox, oy - 110), (ox - 100, oy + 80), (ox + 100, oy + 80)], fill=(0, 243, 255, 30))
        
        for ext in range(12, 0, -1):
            d.polygon([(ox + ext, oy - 110 + ext), (ox - 50 + ext, oy + 60 + ext), (ox + ext, oy + 100 + ext)], fill=(20, 25, 45, 255))
            d.polygon([(ox + ext, oy - 110 + ext), (ox + 50 + ext, oy + 60 + ext), (ox + ext, oy + 100 + ext)], fill=(15, 20, 35, 255))

        d.polygon([(ox, oy - 110), (ox - 50, oy + 60), (ox, oy + 100)], fill=(0, 243, 255, 80), outline=(0, 243, 255, 255), width=4)
        d.polygon([(ox, oy - 110), (ox + 50, oy + 60), (ox, oy + 100)], fill=(217, 70, 239, 60), outline=(217, 70, 239, 255), width=4)
        
        wave_pts = [(ox - 110, oy + 70), (ox - 40, oy + 40), (ox + 40, oy + 90), (ox + 110, oy + 60)]
        d.line(wave_pts, fill=(52, 211, 153, 255), width=6)
        
        d.ellipse([ox - 14, oy - 124, ox + 14, oy - 96], fill=(251, 191, 36, 255), outline=(255, 255, 255, 255), width=3)

    elif logo_type == 3:
        # Cinta Éter Infinito
        for ext in range(12, 0, -1):
            d.ellipse([ox - 90 + ext, oy - 90 + ext, ox + 90 + ext, oy + 90 + ext], fill=None, outline=(15, 20, 40, 255), width=24)
            
        d.ellipse([ox - 90, oy - 90, ox + 90, oy + 90], fill=None, outline=(0, 243, 255, 255), width=18)
        d.ellipse([ox - 85, oy - 85, ox + 85, oy + 85], fill=None, outline=(217, 70, 239, 255), width=8)
        
        d.polygon([(ox, oy - 25), (ox + 6, oy - 6), (ox + 25, oy), (ox + 6, oy + 6), (ox, oy + 25), (ox - 6, oy + 6), (ox - 25, oy), (ox - 6, oy - 6)], fill=(251, 191, 36, 255), outline=(255, 255, 255, 255), width=2)

    elif logo_type == 4:
        # El Libro Horizonte
        for ext in range(12, 0, -1):
            d.polygon([(ox + ext, oy + 60 + ext), (ox - 90 + ext, oy + 20 + ext), (ox - 90 + ext, oy - 20 + ext), (ox + ext, oy + 20 + ext)], fill=(20, 30, 50, 255))
            d.polygon([(ox + ext, oy + 60 + ext), (ox + 90 + ext, oy + 20 + ext), (ox + 90 + ext, oy - 20 + ext), (ox + ext, oy + 20 + ext)], fill=(15, 25, 45, 255))
            
        d.polygon([(ox, oy + 60), (ox - 90, oy + 20), (ox - 90, oy - 20), (ox, oy + 20)], fill=(52, 211, 153, 90), outline=(52, 211, 153, 255), width=4)
        d.polygon([(ox, oy + 60), (ox + 90, oy + 20), (ox + 90, oy - 20), (ox, oy + 20)], fill=(0, 243, 255, 90), outline=(0, 243, 255, 255), width=4)
        
        d.polygon([(ox, oy - 55), (ox + 7, oy - 25), (ox + 30, oy - 20), (ox + 7, oy - 15), (ox, oy + 15), (ox - 7, oy - 15), (ox - 30, oy - 20), (ox - 7, oy - 25)], fill=(251, 191, 36, 255), outline=(255, 255, 255, 255), width=2)

    bloom1 = logo_canvas.filter(ImageFilter.GaussianBlur(18))
    bloom2 = logo_canvas.filter(ImageFilter.GaussianBlur(8))
    
    combined_logo = Image.new("RGBA", (500, 500), (0, 0, 0, 0))
    combined_logo = Image.alpha_composite(combined_logo, bloom1)
    combined_logo = Image.alpha_composite(combined_logo, bloom2)
    combined_logo = Image.alpha_composite(combined_logo, logo_canvas)
    
    return combined_logo

draw_main = ImageDraw.Draw(bg)

try:
    font_main_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 36)
    font_main_sub = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 18)
    font_card_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 20)
    font_card_tag = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 13)
except Exception:
    font_main_title = ImageFont.load_default()
    font_main_sub = ImageFont.load_default()
    font_card_title = ImageFont.load_default()
    font_card_tag = ImageFont.load_default()

draw_main.text((canvas_w // 2, 50), "CIENCIA i TERRITORIO", fill=(255, 255, 255), font=font_main_title, anchor="ms")
draw_main.text((canvas_w // 2, 85), "3D GLASSMORPHIC NEON LOGO SHOWCASE — HIGH AESTHETIC RENDER", fill=(0, 243, 255), font=font_main_sub, anchor="ms")

for i, pos in enumerate(grid_positions):
    cx, cy = pos["cx"], pos["cy"]
    
    card_box = [cx - 240, cy - 210, cx + 240, cy + 210]
    draw_main.rounded_rectangle(card_box, radius=24, fill=(13, 18, 30, 220), outline=(0, 243, 255, 120), width=2)
    
    logo_img = draw_3d_neon_element(cx, cy, i + 1)
    bg.paste(logo_img, (cx - 250, cy - 250), logo_img)
    
    draw_main.text((cx, cy + 155), pos["title"], fill=(255, 255, 255), font=font_card_title, anchor="ms")
    draw_main.text((cx, cy + 182), pos["tag"], fill=(148, 163, 184), font=font_card_tag, anchor="ms")

output_repo = f"{assets_dir}/nanobanana_3d_render_showcase.png"
output_art = f"{artifact_dir}/nanobanana_3d_render_showcase.png"

bg.save(output_repo, "PNG")
bg.save(output_art, "PNG")

print(f"Successfully generated 3D Glassmorphic Neon Render Showcase at:\n- {output_repo}\n- {output_art}")
