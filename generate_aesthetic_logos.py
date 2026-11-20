import os
from PIL import Image, ImageDraw, ImageFont

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/660ab513-85c8-4f1d-b962-b28d9502c26a"
os.makedirs(assets_dir, exist_ok=True)
os.makedirs(artifact_dir, exist_ok=True)

# ---------------------------------------------------------
# 1. OPTION 1: Topografía Constelada (Evolucionado - Sin Medalla)
# ---------------------------------------------------------
svg1 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="goldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffe066"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <linearGradient id="cyanGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="emeraldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>

  <!-- Dark Background Plate (Modern Rounded Squircle) -->
  <rect x="15" y="15" width="370" height="370" rx="40" fill="#0b0f19"/>

  <!-- Subtle Ambient Glow Behind Zenith Star -->
  <circle cx="200" cy="115" r="50" fill="#fbbf24" opacity="0.12"/>
  <circle cx="200" cy="115" r="25" fill="#38bdf8" opacity="0.15"/>

  <!-- Floating Organic Mountain Topo Curves -->
  <path d="M 60 270 C 110 215, 170 290, 230 240 C 280 200, 320 250, 340 260 L 340 330 C 310 320, 270 335, 220 310 C 160 280, 100 330, 60 310 Z" fill="url(#emeraldGrad1)" opacity="0.35"/>
  <path d="M 60 295 C 120 245, 180 310, 240 265 C 290 230, 330 275, 340 285 L 340 335 C 300 345, 230 315, 170 340 C 120 360, 80 325, 60 335 Z" fill="url(#emeraldGrad1)" opacity="0.75"/>

  <!-- Fluid Golden Topo Contour -->
  <path d="M 60 270 C 110 215, 170 290, 230 240 C 280 200, 320 250, 340 260" fill="none" stroke="url(#goldGrad1)" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M 80 305 C 130 265, 190 320, 250 280 C 295 250, 325 285, 335 295" fill="none" stroke="url(#goldGrad1)" stroke-width="3" stroke-linecap="round" opacity="0.8"/>

  <!-- Floating Constellation Lines (Ciencia) -->
  <g stroke="url(#cyanGrad1)" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.85">
    <line x1="100" y1="180" x2="145" y2="140"/>
    <line x1="145" y1="140" x2="200" y2="115"/>
    <line x1="200" y1="115" x2="255" y2="140"/>
    <line x1="255" y1="140" x2="300" y2="180"/>
    <line x1="145" y1="140" x2="175" y2="205"/>
    <line x1="255" y1="140" x2="225" y2="205"/>
    <line x1="175" y1="205" x2="225" y2="205"/>
  </g>

  <!-- Cyan Glowing Nodes -->
  <circle cx="100" cy="180" r="6" fill="#38bdf8"/>
  <circle cx="145" cy="140" r="7.5" fill="#38bdf8"/>
  <circle cx="255" cy="140" r="7.5" fill="#38bdf8"/>
  <circle cx="300" cy="180" r="6" fill="#38bdf8"/>
  <circle cx="175" cy="205" r="5.5" fill="#0284c7"/>
  <circle cx="225" cy="205" r="5.5" fill="#0284c7"/>

  <!-- Minimal 4-Point Zenith Star -->
  <g transform="translate(200, 115)">
    <polygon points="0,-32 7,-8 32,0 7,8 0,32 -7,8 -32,0 -7,-8" fill="url(#goldGrad1)"/>
    <polygon points="0,-20 4,-4 20,0 4,4 0,20 -4,4 -20,0 -4,-4" fill="#ffffff"/>
    <circle cx="0" cy="0" r="4.5" fill="#d97706"/>
  </g>
</svg>"""

# ---------------------------------------------------------
# 2. OPTION 2: El Faro Prisma (Evolucionado de NatGeo)
# ---------------------------------------------------------
svg2 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="prismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="lightBeam" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.05"/>
    </linearGradient>
    <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>

  <rect x="15" y="15" width="370" height="370" rx="40" fill="#0b0f19"/>

  <!-- Light Beam Projections -->
  <polygon points="200,105 80,310 320,310" fill="url(#lightBeam)" opacity="0.3"/>

  <!-- Glass Crystal Prism Beacon -->
  <polygon points="200,105 155,270 200,310" fill="url(#prismGrad)" opacity="0.9"/>
  <polygon points="200,105 245,270 200,310" fill="#0284c7" opacity="0.75"/>
  <polygon points="200,105 185,275 200,310" fill="#ffffff" opacity="0.3"/>

  <!-- Landscape Waves at Base -->
  <path d="M 60 300 C 120 260, 180 320, 240 280 C 290 250, 320 285, 340 295 L 340 335 L 60 335 Z" fill="url(#waveGrad)" opacity="0.85"/>
  <path d="M 60 315 C 130 285, 190 330, 260 295 C 300 275, 330 300, 340 310 L 340 335 L 60 335 Z" fill="#075985" opacity="0.9"/>

  <!-- Glowing Beacon Apex -->
  <circle cx="200" cy="105" r="22" fill="#fbbf24" opacity="0.25"/>
  <circle cx="200" cy="105" r="10" fill="#fbbf24"/>
  <circle cx="200" cy="105" r="5" fill="#ffffff"/>

  <!-- Orbital Node Rays -->
  <line x1="200" y1="105" x2="130" y2="155" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 3"/>
  <line x1="200" y1="105" x2="270" y2="155" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 3"/>
  <circle cx="130" cy="155" r="4.5" fill="#38bdf8"/>
  <circle cx="270" cy="155" r="4.5" fill="#38bdf8"/>
</svg>"""

# ---------------------------------------------------------
# 3. OPTION 3: Cinta Éter Infinito (Evolucionado - Sin Medalla)
# ---------------------------------------------------------
svg3 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="infinityCyan" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="infinityGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>

  <rect x="15" y="15" width="370" height="370" rx="40" fill="#0b0f19"/>

  <!-- Ambient Glow in Core -->
  <circle cx="200" cy="200" r="60" fill="#38bdf8" opacity="0.12"/>
  <circle cx="200" cy="200" r="30" fill="#fbbf24" opacity="0.15"/>

  <!-- Fluid Infinity Ribbon Outer Loop -->
  <path d="M 120 200 C 120 140, 170 120, 200 120 C 250 120, 280 160, 280 200 C 280 255, 230 280, 200 280 C 150 280, 120 240, 120 200 Z" fill="none" stroke="url(#infinityCyan)" stroke-width="22" stroke-linecap="round"/>

  <!-- Secondary Overlapping Arc -->
  <path d="M 140 180 C 160 145, 220 145, 260 175 C 280 195, 275 235, 245 260 C 215 280, 160 270, 135 230" fill="none" stroke="url(#infinityGold)" stroke-width="6" stroke-linecap="round" opacity="0.9"/>

  <!-- Core Knowledge Node (Brújula / Estrella Ceníte) -->
  <g transform="translate(200, 200)">
    <polygon points="0,-22 5,-5 22,0 5,5 0,22 -5,5 -22,0 -5,-5" fill="url(#infinityGold)"/>
    <circle cx="0" cy="0" r="4" fill="#ffffff"/>
  </g>

  <!-- Orbit Nodes on Ribbon -->
  <circle cx="120" cy="200" r="6" fill="#34d399"/>
  <circle cx="280" cy="200" r="6" fill="#38bdf8"/>
  <circle cx="200" cy="120" r="5" fill="#fbbf24"/>
</svg>"""

# ---------------------------------------------------------
# 4. OPTION 4: El Libro del Horizonte (Adaptado de la foto del usuario)
# ---------------------------------------------------------
svg4 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="bookLeft" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="bookRight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>

  <rect x="15" y="15" width="370" height="370" rx="40" fill="#0b0f19"/>

  <!-- Soft Sun Glow Behind Horizon -->
  <circle cx="200" cy="175" r="45" fill="#fbbf24" opacity="0.18"/>

  <!-- Left Open Book Page turning into Mountain Slope -->
  <path d="M 200 280 C 160 260, 110 240, 65 260 C 65 240, 120 195, 200 215 Z" fill="url(#bookLeft)"/>
  <path d="M 200 295 C 150 280, 95 265, 55 285 C 55 265, 110 220, 200 240 Z" fill="url(#bookLeft)" opacity="0.6"/>

  <!-- Right Open Book Page turning into Mountain Slope -->
  <path d="M 200 280 C 240 260, 290 240, 335 260 C 335 240, 280 195, 200 215 Z" fill="url(#bookRight)"/>
  <path d="M 200 295 C 250 280, 305 265, 345 285 C 345 265, 290 220, 200 240 Z" fill="url(#bookRight)" opacity="0.6"/>

  # Central Spine Golden Line
  <line x1="200" y1="295" x2="200" y2="175" stroke="url(#sunGrad)" stroke-width="4.5" stroke-linecap="round"/>

  <!-- Rising Star of Knowledge at Horizon -->
  <g transform="translate(200, 175)">
    <polygon points="0,-30 6,-7 30,0 6,7 0,30 -6,7 -30,0 -6,-7" fill="url(#sunGrad)"/>
    <polygon points="0,-18 4,-4 18,0 4,4 0,18 -4,4 -18,0 -4,-4" fill="#ffffff"/>
    <circle cx="0" cy="0" r="4" fill="#d97706"/>
  </g>
</svg>"""

# ---------------------------------------------------------
# 5. OPTION 5: Prisma & Relieve (Adaptado de la foto del usuario)
# ---------------------------------------------------------
svg5 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="prismLight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="landscapeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>

  <rect x="15" y="15" width="370" height="370" rx="40" fill="#0b0f19"/>

  <!-- Geometric Light Cone -->
  <polygon points="200,95 100,310 300,310" fill="url(#prismLight)" opacity="0.18"/>

  <!-- Central Prism Lighthouse -->
  <polygon points="200,95 170,270 200,305" fill="#38bdf8"/>
  <polygon points="200,95 230,270 200,305" fill="#0284c7"/>
  <polygon points="200,95 188,275 200,305" fill="#ffffff" opacity="0.4"/>

  <!-- Landscape Contour Waves -->
  <path d="M 60 285 C 120 250, 180 305, 240 270 C 290 245, 320 275, 340 285 L 340 325 L 60 325 Z" fill="url(#landscapeGrad)"/>
  <path d="M 60 300 C 130 270, 190 315, 260 285 C 300 265, 330 290, 340 300 L 340 325 L 60 325 Z" fill="#075985" opacity="0.9"/>

  <!-- Golden Ray Lines & Nodes -->
  <line x1="200" y1="95" x2="140" y2="160" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>
  <line x1="200" y1="95" x2="260" y2="160" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>
  <circle cx="140" cy="160" r="5" fill="#fbbf24"/>
  <circle cx="260" cy="160" r="5" fill="#fbbf24"/>

  <!-- Beacon Light Core -->
  <circle cx="200" cy="95" r="14" fill="#fbbf24"/>
  <circle cx="200" cy="95" r="6" fill="#ffffff"/>
</svg>"""

# ---------------------------------------------------------
# 6. OPTION 6: Monograma C+T Cyber-Orgánico (Nueva Propuesta)
# ---------------------------------------------------------
svg6 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="monoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>

  <rect x="15" y="15" width="370" height="370" rx="40" fill="#0b0f19"/>

  <!-- Ambient Backlight -->
  <circle cx="200" cy="200" r="75" fill="#38bdf8" opacity="0.1"/>

  <!-- Interlocking C + T Fluid Typography Vector -->
  <!-- Letter 'C' (Territorio/Ciencia Arc) -->
  <path d="M 270 140 C 190 90, 110 160, 110 210 C 110 260, 190 320, 270 270" fill="none" stroke="url(#monoGrad)" stroke-width="22" stroke-linecap="round"/>

  <!-- Letter 'T' (Territorio Vertical & Top Spine) -->
  <line x1="160" y1="130" x2="290" y2="130" stroke="url(#monoGrad)" stroke-width="20" stroke-linecap="round"/>
  <line x1="225" y1="130" x2="225" y2="290" stroke="url(#monoGrad)" stroke-width="20" stroke-linecap="round"/>

  <!-- Glowing Quantum Nodes at Intersections -->
  <circle cx="225" cy="130" r="9" fill="#ffffff" stroke="#38bdf8" stroke-width="3"/>
  <circle cx="225" cy="210" r="8" fill="#fbbf24"/>
  <circle cx="270" cy="140" r="7" fill="#34d399"/>
  <circle cx="270" cy="270" r="7" fill="#38bdf8"/>
</svg>"""

# Save clean SVGs to assets
svg_files = [
    ("logo_aesthetic1.svg", svg1),
    ("logo_aesthetic2.svg", svg2),
    ("logo_aesthetic3.svg", svg3),
    ("logo_aesthetic4.svg", svg4),
    ("logo_aesthetic5.svg", svg5),
    ("logo_aesthetic6.svg", svg6),
]

for filename, content in svg_files:
    with open(f"{assets_dir}/{filename}", "w") as f:
        f.write(content)

print("Saved 6 aesthetic SVG files in assets/")
