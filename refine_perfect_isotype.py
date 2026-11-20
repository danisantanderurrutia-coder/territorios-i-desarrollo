import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/0fea578e-bd84-4fb2-94cf-251ceeedc24d"
raw_jpg_path = f"{artifact_dir}/isotype_transparent_nanobanana_1788180804370.jpg"

os.makedirs(assets_dir, exist_ok=True)

# ---------------------------------------------------------
# 1. Refined Nanobanana PNG with High Color Contrast & Alpha
# ---------------------------------------------------------
if os.path.exists(raw_jpg_path):
    img = Image.open(raw_jpg_path).convert("RGBA")
    data = np.array(img, dtype=np.float32)
    
    r, g, b = data[:, :, 0], data[:, :, 1], data[:, :, 2]
    brightness = np.maximum(r, np.maximum(g, b))
    
    # Smooth alpha curve for glowing neon edges
    alpha = np.clip((brightness - 8) * 1.5, 0, 255).astype(np.uint8)
    data[:, :, 3] = alpha
    
    transparent_img = Image.fromarray(data.astype(np.uint8), mode="RGBA")
    bbox = transparent_img.getbbox()
    if bbox:
        w, h = transparent_img.size
        crop_box = (
            max(0, bbox[0] - 25),
            max(0, bbox[1] - 25),
            min(w, bbox[2] + 25),
            min(h, bbox[3] + 25)
        )
        cropped_img = transparent_img.crop(crop_box)
    else:
        cropped_img = transparent_img

    cropped_img.save(f"{assets_dir}/logo_isotype_nanobanana.png", "PNG")
    cropped_img.save(f"{assets_dir}/logo_isotype.png", "PNG")
    cropped_img.save(f"{artifact_dir}/logo_isotype.png", "PNG")

# ---------------------------------------------------------
# 2. Perfect Precision Vector SVG (Star Centered & Vibrant Gradient)
# ---------------------------------------------------------
svg_perfect = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 320" width="100%" height="100%">
  <defs>
    <!-- Ultra Vibrant Topographic Gradient -->
    <linearGradient id="vibTopoGrad" x1="0%" y1="90%" x2="85%" y2="10%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="25%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#00f3ff"/>
      <stop offset="75%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>

    <!-- Golden Node Ring & Star Gradient -->
    <linearGradient id="vibGoldGrad" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color="#fde047"/>
      <stop offset="70%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>

    <!-- Golden Ambient Aura Glow -->
    <radialGradient id="starAura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fde047" stop-opacity="0.55"/>
      <stop offset="45%" stop-color="#fbbf24" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
    </radialGradient>

    <!-- Cyan Ambient Topo Glow -->
    <radialGradient id="cyanAura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00f3ff" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Glowing Ambient Halos -->
  <circle cx="320" cy="120" r="85" fill="url(#starAura)"/>
  <circle cx="150" cy="155" r="95" fill="url(#cyanAura)"/>

  <!-- Fluid Neck Connecting Fill Bridge -->
  <path d="M 230 142 C 260 135, 278 128, 290 125 C 278 138, 255 160, 230 178 Z" fill="#fbbf24" opacity="0.3"/>

  <!-- Topographic Isolines -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Layer 1 (Outer) -->
    <path d="M 98 212 C 54 168, 62 98, 134 64 C 198 32, 236 90, 250 106 C 262 118, 280 114, 295 100 C 316 84, 360 104, 360 138 C 360 176, 316 194, 288 162 C 270 140, 244 196, 208 230 C 164 266, 116 238, 98 212 Z" stroke="url(#vibTopoGrad)" stroke-width="4.5" opacity="0.6"/>

    <!-- Layer 2 -->
    <path d="M 108 200 C 78 160, 84 104, 144 76 C 196 48, 226 94, 240 112 C 250 122, 266 120, 282 108 C 298 94, 344 112, 344 138 C 344 168, 308 180, 280 154 C 260 132, 234 184, 200 216 C 160 248, 122 220, 108 200 Z" stroke="url(#vibTopoGrad)" stroke-width="4"/>

    <!-- Layer 3 -->
    <path d="M 118 188 C 88 152, 94 110, 152 86 C 198 64, 220 100, 232 118 C 242 128, 258 126, 274 114 C 288 104, 328 118, 328 138 C 328 160, 298 168, 274 146 C 250 124, 224 172, 192 202 C 156 230, 128 204, 118 188 Z" stroke="url(#vibTopoGrad)" stroke-width="3.5"/>

    <!-- Layer 4 -->
    <path d="M 128 174 C 102 144, 108 118, 158 98 C 198 80, 214 106, 226 124 C 234 134, 252 130, 268 122 C 280 114, 310 126, 310 138 C 310 152, 288 160, 266 140 C 240 120, 214 160, 182 188 C 152 212, 136 190, 128 174 Z" stroke="url(#vibTopoGrad)" stroke-width="3"/>

    <!-- Layer 5 -->
    <path d="M 138 160 C 120 134, 124 124, 164 110 C 194 96, 206 114, 218 130 C 226 140, 242 138, 258 130 C 270 124, 292 132, 292 138 C 292 146, 278 152, 258 136 C 230 118, 204 150, 172 174 C 150 190, 142 174, 138 160 Z" stroke="url(#vibTopoGrad)" stroke-width="2.5"/>

    <!-- Center Drop Node -->
    <path d="M 152 146 C 140 128, 150 118, 168 114 C 184 110, 192 122, 198 132 C 204 140, 188 162, 170 166 C 156 168, 154 156, 152 146 Z" fill="#00f3ff" fill-opacity="0.38" stroke="#00f3ff" stroke-width="2.5"/>
  </g>

  <!-- Golden Ring (Center cx=320, cy=120) -->
  <circle cx="320" cy="120" r="48" fill="none" stroke="url(#vibGoldGrad)" stroke-width="4"/>
  <circle cx="320" cy="120" r="48" fill="#fbbf24" fill-opacity="0.08"/>

  <!-- Perfectly Centered 4-Point Zenith Star (Center cx=320, cy=120) -->
  <g transform="translate(320, 120)">
    <!-- Outer Star Spark -->
    <path d="M 0 -34 Q 3.5 -9 34 0 Q 3.5 9 0 34 Q -3.5 9 -34 0 Q -3.5 -9 0 -34 Z" fill="url(#vibGoldGrad)"/>
    <!-- Inner Radiant Core -->
    <path d="M 0 -20 Q 2.2 -5 20 0 Q 2.2 5 0 20 Q -2.2 5 -20 0 Q -2.2 -5 0 -20 Z" fill="#ffffff"/>

    <!-- Accent Cardinal Ticks -->
    <circle cx="0" cy="-40" r="2.2" fill="#fffbeb"/>
    <circle cx="40" cy="0" r="2.2" fill="#fffbeb"/>
    <circle cx="0" cy="40" r="2.2" fill="#fffbeb"/>
    <circle cx="-40" cy="0" r="2.2" fill="#fffbeb"/>
  </g>
</svg>"""

with open(f"{assets_dir}/logo_isotype.svg", "w") as f:
    f.write(svg_perfect)
with open(f"{assets_dir}/favicon.svg", "w") as f:
    f.write(svg_perfect)
with open(f"{artifact_dir}/logo_isotype.svg", "w") as f:
    f.write(svg_perfect)

print("Saved perfectly centered, color-vibrant SVG & PNG isotype.")
