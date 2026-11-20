import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/0fea578e-bd84-4fb2-94cf-251ceeedc24d"
raw_jpg_path = f"{artifact_dir}/isotype_transparent_nanobanana_1788180804370.jpg"

os.makedirs(assets_dir, exist_ok=True)

# ---------------------------------------------------------
# 1. Create Transparent PNG from Nanobanana Render
# ---------------------------------------------------------
if os.path.exists(raw_jpg_path):
    img = Image.open(raw_jpg_path).convert("RGBA")
    data = np.array(img, dtype=np.float32)
    
    # Extract RGB
    r, g, b = data[:, :, 0], data[:, :, 1], data[:, :, 2]
    
    # Calculate luminosity / max channel as brightness
    brightness = np.maximum(r, np.maximum(g, b))
    
    # Create smooth alpha channel based on brightness thresholding so glow remains transparent
    # Background near black (<12) becomes transparent (0), bright areas stay opaque (255)
    alpha = np.clip((brightness - 10) * 1.4, 0, 255).astype(np.uint8)
    
    # Set RGBA data
    data[:, :, 3] = alpha
    
    transparent_img = Image.fromarray(data.astype(np.uint8), mode="RGBA")
    
    # Crop to bounding box of content with padding
    bbox = transparent_img.getbbox()
    if bbox:
        # Add 30px padding
        w, h = transparent_img.size
        crop_box = (
            max(0, bbox[0] - 30),
            max(0, bbox[1] - 30),
            min(w, bbox[2] + 30),
            min(h, bbox[3] + 30)
        )
        cropped_img = transparent_img.crop(crop_box)
    else:
        cropped_img = transparent_img

    # Save PNGs with transparent background
    cropped_img.save(f"{assets_dir}/logo_isotype_nanobanana.png", "PNG")
    cropped_img.save(f"{assets_dir}/logo_isotype.png", "PNG")
    cropped_img.save(f"{artifact_dir}/logo_isotype_nanobanana.png", "PNG")
    
    # Create Favicon PNG (512x512 centered squircle)
    fav_size = 512
    fav_img = Image.new("RGBA", (fav_size, fav_size), (0, 0, 0, 0))
    # Resize cropped image maintaining aspect ratio to fit inside fav_size
    aspect = cropped_img.width / cropped_img.height
    if aspect > 1:
        nw = int(fav_size * 0.85)
        nh = int(nw / aspect)
    else:
        nh = int(fav_size * 0.85)
        nw = int(nh * aspect)
    
    resized_fav = cropped_img.resize((nw, nh), Image.Resampling.LANCZOS)
    fav_img.paste(resized_fav, ((fav_size - nw) // 2, (fav_size - nh) // 2), resized_fav)
    fav_img.save(f"{assets_dir}/favicon.png", "PNG")
    fav_img.save(f"{artifact_dir}/favicon.png", "PNG")
    print("Successfully processed Nanobanana PNG with transparent background.")

# ---------------------------------------------------------
# 2. Pure Isotype Vector SVG (No Background, No Rect, Pure Symbol)
# ---------------------------------------------------------
svg_isotype_pure = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
  <defs>
    <!-- Topo Blue-Cyan-Emerald Gradient -->
    <linearGradient id="isoTopoGrad" x1="0%" y1="70%" x2="70%" y2="20%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="35%" stop-color="#38bdf8"/>
      <stop offset="70%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>

    <!-- Gold Glowing Node Gradient -->
    <linearGradient id="isoGoldGrad" x1="20%" y1="20%" x2="80%" y2="80%">
      <stop offset="0%" stop-color="#fffbeb"/>
      <stop offset="30%" stop-color="#fde047"/>
      <stop offset="70%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>

    <!-- Golden Halo Glow -->
    <radialGradient id="isoGoldHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="#f59e0b" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
    </radialGradient>

    <!-- Cyan Inner Glow -->
    <radialGradient id="isoCyanHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Glowing Halos (Transparent Base) -->
  <circle cx="295" cy="115" r="75" fill="url(#isoGoldHalo)"/>
  <circle cx="145" cy="140" r="85" fill="url(#isoCyanHalo)"/>

  <!-- Topographic Contour Lines (Isolines) -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Outer Contour Layer 1 -->
    <path d="M 95 195 C 55 155, 62 92, 130 60 C 190 30, 225 85, 238 100 C 246 110, 262 108, 275 95 C 295 80, 335 100, 335 132 C 335 168, 295 184, 270 156 C 254 136, 230 188, 198 220 C 156 252, 112 220, 95 195 Z" stroke="url(#isoTopoGrad)" stroke-width="4.5" opacity="0.65"/>

    <!-- Contour Layer 2 -->
    <path d="M 104 184 C 72 148, 76 96, 138 70 C 190 44, 218 88, 230 104 C 240 114, 255 112, 270 100 C 286 88, 322 106, 322 132 C 322 160, 290 172, 266 148 C 246 128, 222 176, 190 208 C 152 236, 116 208, 104 184 Z" stroke="url(#isoTopoGrad)" stroke-width="4"/>

    <!-- Contour Layer 3 -->
    <path d="M 114 172 C 84 140, 88 102, 144 80 C 190 60, 212 94, 224 110 C 234 120, 250 116, 266 106 C 280 98, 310 112, 310 132 C 310 154, 284 162, 262 142 C 238 122, 214 166, 183 196 C 148 222, 122 196, 114 172 Z" stroke="url(#isoTopoGrad)" stroke-width="3.5"/>

    <!-- Contour Layer 4 -->
    <path d="M 124 160 C 100 132, 104 108, 150 90 C 188 74, 204 100, 216 116 C 224 126, 242 122, 260 114 C 272 108, 298 118, 298 132 C 298 146, 278 154, 256 136 C 230 118, 206 156, 175 182 C 146 204, 130 180, 124 160 Z" stroke="url(#isoTopoGrad)" stroke-width="3"/>

    <!-- Contour Layer 5 -->
    <path d="M 134 148 C 116 124, 120 114, 156 102 C 184 90, 196 108, 208 122 C 216 130, 232 128, 248 122 C 260 118, 282 124, 282 132 C 282 140, 270 146, 250 132 C 224 116, 198 146, 167 168 C 146 182, 138 164, 134 148 Z" stroke="url(#isoTopoGrad)" stroke-width="2.5"/>

    <!-- Inner Central Lake Node -->
    <path d="M 146 136 C 136 120, 144 112, 160 108 C 174 104, 182 114, 188 124 C 192 130, 180 148, 164 152 C 152 154, 148 144, 146 136 Z" fill="#0284c7" fill-opacity="0.35" stroke="#38bdf8" stroke-width="2.5"/>
  </g>

  <!-- Glowing Golden Star Node Circle -->
  <circle cx="295" cy="115" r="44" fill="none" stroke="url(#isoGoldGrad)" stroke-width="3.5"/>
  <circle cx="295" cy="115" r="44" fill="#fbbf24" fill-opacity="0.08"/>

  <!-- 4-Point Zenith Star -->
  <g transform="translate(295, 115)">
    <path d="M 0 -30 Q 3 -8 30 0 Q 3 8 0 30 Q -3 8 -30 0 Q -3 -8 0 -30 Z" fill="url(#isoGoldGrad)"/>
    <path d="M 0 -18 Q 2 -4 18 0 Q 2 4 0 18 Q -2 4 -18 0 Q -2 -4 0 -18 Z" fill="#ffffff"/>

    <!-- Accent Ticks -->
    <circle cx="0" cy="-35" r="2" fill="#fde047"/>
    <circle cx="35" cy="0" r="2" fill="#fde047"/>
    <circle cx="0" cy="35" r="2" fill="#fde047"/>
    <circle cx="-35" cy="0" r="2" fill="#fde047"/>
  </g>
</svg>"""

# ---------------------------------------------------------
# 3. Full Logo SVG with Adaptable "CIENCIA i TERRITORIO" Typography (Transparent)
# ---------------------------------------------------------
svg_full_brand = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 420" width="100%" height="100%">
  <defs>
    <linearGradient id="fullTopoGrad" x1="0%" y1="70%" x2="70%" y2="20%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="35%" stop-color="#38bdf8"/>
      <stop offset="70%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>

    <linearGradient id="fullGoldGrad" x1="20%" y1="20%" x2="80%" y2="80%">
      <stop offset="0%" stop-color="#fffbeb"/>
      <stop offset="30%" stop-color="#fde047"/>
      <stop offset="70%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>

    <radialGradient id="fullGoldHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="#f59e0b" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="fullCyanHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Group for centered Isotype -->
  <g transform="translate(50, 20)">
    <!-- Halos -->
    <circle cx="295" cy="115" r="75" fill="url(#fullGoldHalo)"/>
    <circle cx="145" cy="140" r="85" fill="url(#fullCyanHalo)"/>

    <!-- Contour Lines -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 95 195 C 55 155, 62 92, 130 60 C 190 30, 225 85, 238 100 C 246 110, 262 108, 275 95 C 295 80, 335 100, 335 132 C 335 168, 295 184, 270 156 C 254 136, 230 188, 198 220 C 156 252, 112 220, 95 195 Z" stroke="url(#fullTopoGrad)" stroke-width="4.5" opacity="0.65"/>
      <path d="M 104 184 C 72 148, 76 96, 138 70 C 190 44, 218 88, 230 104 C 240 114, 255 112, 270 100 C 286 88, 322 106, 322 132 C 322 160, 290 172, 266 148 C 246 128, 222 176, 190 208 C 152 236, 116 208, 104 184 Z" stroke="url(#fullTopoGrad)" stroke-width="4"/>
      <path d="M 114 172 C 84 140, 88 102, 144 80 C 190 60, 212 94, 224 110 C 234 120, 250 116, 266 106 C 280 98, 310 112, 310 132 C 310 154, 284 162, 262 142 C 238 122, 214 166, 183 196 C 148 222, 122 196, 114 172 Z" stroke="url(#fullTopoGrad)" stroke-width="3.5"/>
      <path d="M 124 160 C 100 132, 104 108, 150 90 C 188 74, 204 100, 216 116 C 224 126, 242 122, 260 114 C 272 108, 298 118, 298 132 C 298 146, 278 154, 256 136 C 230 118, 206 156, 175 182 C 146 204, 130 180, 124 160 Z" stroke="url(#fullTopoGrad)" stroke-width="3"/>
      <path d="M 134 148 C 116 124, 120 114, 156 102 C 184 90, 196 108, 208 122 C 216 130, 232 128, 248 122 C 260 118, 282 124, 282 132 C 282 140, 270 146, 250 132 C 224 116, 198 146, 167 168 C 146 182, 138 164, 134 148 Z" stroke="url(#fullTopoGrad)" stroke-width="2.5"/>
      <path d="M 146 136 C 136 120, 144 112, 160 108 C 174 104, 182 114, 188 124 C 192 130, 180 148, 164 152 C 152 154, 148 144, 146 136 Z" fill="#0284c7" fill-opacity="0.35" stroke="#38bdf8" stroke-width="2.5"/>
    </g>

    <!-- Golden Star Node Circle -->
    <circle cx="295" cy="115" r="44" fill="none" stroke="url(#fullGoldGrad)" stroke-width="3.5"/>
    <circle cx="295" cy="115" r="44" fill="#fbbf24" fill-opacity="0.08"/>

    <!-- Star -->
    <g transform="translate(295, 115)">
      <path d="M 0 -30 Q 3 -8 30 0 Q 3 8 0 30 Q -3 8 -30 0 Q -3 -8 0 -30 Z" fill="url(#fullGoldGrad)"/>
      <path d="M 0 -18 Q 2 -4 18 0 Q 2 4 0 18 Q -2 4 -18 0 Q -2 -4 0 -18 Z" fill="#ffffff"/>
      <circle cx="0" cy="-35" r="2" fill="#fde047"/>
      <circle cx="35" cy="0" r="2" fill="#fde047"/>
      <circle cx="0" cy="35" r="2" fill="#fde047"/>
      <circle cx="-35" cy="0" r="2" fill="#fde047"/>
    </g>
  </g>

  <!-- Official Typography: CIENCIA i TERRITORIO -->
  <text x="250" y="325" text-anchor="middle" font-family="'Plus Jakarta Sans', 'Outfit', sans-serif" font-weight="800" font-size="34" fill="#ffffff" letter-spacing="0.5">CIENCIA <tspan fill="#38bdf8">i</tspan> TERRITORIO</text>
  <text x="250" y="360" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="14" fill="#94a3b8" letter-spacing="3.5">SOBERANÍA &amp; JUSTICIA AMBIENTAL</text>
</svg>"""

# Write all SVG files
with open(f"{assets_dir}/logo_isotype.svg", "w") as f:
    f.write(svg_isotype_pure)
with open(f"{assets_dir}/logo_full.svg", "w") as f:
    f.write(svg_full_brand)
with open(f"{assets_dir}/logo_nodo_territorio.svg", "w") as f:
    f.write(svg_isotype_pure)
with open(f"{assets_dir}/favicon.svg", "w") as f:
    f.write(svg_isotype_pure)

with open(f"{artifact_dir}/logo_isotype.svg", "w") as f:
    f.write(svg_isotype_pure)
with open(f"{artifact_dir}/logo_full.svg", "w") as f:
    f.write(svg_full_brand)

print("Saved clean transparent SVG and PNG files for isotype and full brand.")
