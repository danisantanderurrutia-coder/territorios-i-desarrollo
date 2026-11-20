import os

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/0fea578e-bd84-4fb2-94cf-251ceeedc24d"

os.makedirs(assets_dir, exist_ok=True)

# Precision Vector SVG of the exact "Nodo Territorio" design
svg_content = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <!-- Background Gradient -->
    <radialGradient id="bgGlow" cx="65%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#151c2e"/>
      <stop offset="100%" stop-color="#0a0d14"/>
    </radialGradient>

    <!-- Topo Blue-Cyan-Emerald Gradient -->
    <linearGradient id="topoGrad" x1="0%" y1="70%" x2="70%" y2="20%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="35%" stop-color="#38bdf8"/>
      <stop offset="70%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>

    <!-- Gold Glowing Node Gradient -->
    <linearGradient id="goldNodeGrad" x1="20%" y1="20%" x2="80%" y2="80%">
      <stop offset="0%" stop-color="#fffbeb"/>
      <stop offset="30%" stop-color="#fde047"/>
      <stop offset="70%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>

    <!-- Golden Halo Glow -->
    <radialGradient id="goldHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.45"/>
      <stop offset="50%" stop-color="#f59e0b" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
    </radialGradient>

    <!-- Cyan Inner Glow -->
    <radialGradient id="cyanHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Background Plate -->
  <rect width="500" height="500" rx="36" fill="url(#bgGlow)"/>

  <!-- Glowing Halos -->
  <circle cx="360" cy="180" r="90" fill="url(#goldHalo)"/>
  <circle cx="180" cy="210" r="100" fill="url(#cyanHalo)"/>

  <!-- Fluid Bridge Neck Gradient Glow -->
  <path d="M 230 185 Q 280 170 315 180 Q 280 205 230 205 Z" fill="#fbbf24" opacity="0.25"/>

  <!-- Topographic Contour Lines (Isolines) -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Outer Contour Layer 1 -->
    <path d="M 120 280 C 70 230, 80 150, 160 110 C 230 75, 275 140, 290 160 C 300 172, 320 170, 335 155 C 360 135, 410 160, 410 200 C 410 245, 360 265, 330 230 C 310 205, 280 270, 240 310 C 190 350, 140 310, 120 280 Z" stroke="url(#topoGrad)" stroke-width="4.5" opacity="0.6"/>

    <!-- Contour Layer 2 -->
    <path d="M 130 265 C 90 220, 95 155, 170 122 C 230 92, 265 145, 280 165 C 292 178, 310 175, 330 160 C 350 145, 395 168, 395 200 C 395 235, 355 250, 325 220 C 300 195, 270 255, 230 295 C 185 330, 145 295, 130 265 Z" stroke="url(#topoGrad)" stroke-width="4"/>

    <!-- Contour Layer 3 -->
    <path d="M 142 250 C 105 210, 110 162, 178 135 C 230 110, 258 152, 272 172 C 285 186, 305 180, 325 168 C 342 158, 380 175, 380 200 C 380 228, 348 238, 320 212 C 292 188, 260 242, 222 280 C 180 312, 152 280, 142 250 Z" stroke="url(#topoGrad)" stroke-width="3.5"/>

    <!-- Contour Layer 4 -->
    <path d="M 155 235 C 125 200, 130 170, 185 148 C 230 128, 250 160, 265 180 C 275 192, 298 188, 320 178 C 335 170, 365 182, 365 200 C 365 218, 340 228, 312 205 C 282 182, 250 230, 212 262 C 178 290, 162 260, 155 235 Z" stroke="url(#topoGrad)" stroke-width="3"/>

    <!-- Contour Layer 5 -->
    <path d="M 168 220 C 145 190, 150 178, 192 162 C 228 148, 242 170, 255 188 C 265 198, 285 195, 305 188 C 320 182, 345 190, 345 200 C 345 210, 330 218, 305 200 C 275 180, 240 218, 202 245 C 178 262, 172 240, 168 220 Z" stroke="url(#topoGrad)" stroke-width="2.5"/>

    <!-- Inner Central Lake Node -->
    <path d="M 182 205 C 170 185, 180 175, 200 170 C 218 165, 228 178, 235 190 C 240 198, 225 220, 205 225 C 190 228, 185 215, 182 205 Z" fill="#0284c7" fill-opacity="0.3" stroke="#38bdf8" stroke-width="2.5"/>
  </g>

  <!-- Glowing Golden Star Node Circle -->
  <circle cx="360" cy="180" r="54" fill="none" stroke="url(#goldNodeGrad)" stroke-width="4"/>
  <circle cx="360" cy="180" r="54" fill="#fbbf24" fill-opacity="0.08"/>

  <!-- 4-Point Zenith Star -->
  <g transform="translate(360, 180)">
    <!-- Star Rays Outer Spark -->
    <path d="M 0 -38 Q 4 -10 38 0 Q 4 10 0 38 Q -4 10 -38 0 Q -4 -10 0 -38 Z" fill="url(#goldNodeGrad)"/>
    <path d="M 0 -24 Q 2.5 -6 24 0 Q 2.5 6 0 24 Q -2.5 6 -24 0 Q -2.5 -6 0 -24 Z" fill="#ffffff"/>

    <!-- Accent Dots / Ticks -->
    <circle cx="0" cy="-44" r="2.5" fill="#fde047"/>
    <circle cx="44" cy="0" r="2.5" fill="#fde047"/>
    <circle cx="0" cy="44" r="2.5" fill="#fde047"/>
    <circle cx="-44" cy="0" r="2.5" fill="#fde047"/>
  </g>

  <!-- Typography -->
  <text x="250" y="425" text-anchor="middle" font-family="'Plus Jakarta Sans', 'Outfit', 'Helvetica Neue', sans-serif" font-weight="600" font-size="42" fill="#ffffff" letter-spacing="-0.5">Nodo Territorio</text>
</svg>"""

with open(f"{assets_dir}/nodo_territorio_official.svg", "w") as f:
    f.write(svg_content)

# Also update logo_aesthetic1.svg and logo_option1.svg
with open(f"{assets_dir}/logo_aesthetic1.svg", "w") as f:
    f.write(svg_content)
with open(f"{assets_dir}/logo_option1.svg", "w") as f:
    f.write(svg_content)
with open(f"{artifact_dir}/nodo_territorio_official.svg", "w") as f:
    f.write(svg_content)

print("Saved clean, precise SVG for Nodo Territorio in assets/ and artifacts.")
