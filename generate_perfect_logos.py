import os
from PIL import Image

output_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/660ab513-85c8-4f1d-b962-b28d9502c26a"
assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
os.makedirs(assets_dir, exist_ok=True)

# 1. OPTION 1: Emblema Ciencia + Territorio (Circular)
svg1 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <radialGradient id="skyGrad" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </radialGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>

  <!-- Circular Outer Frame -->
  <circle cx="200" cy="200" r="180" fill="url(#skyGrad)" stroke="#38bdf8" stroke-width="5"/>
  <circle cx="200" cy="200" r="168" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="6 4"/>

  <!-- Topographic Mountain Ranges (Territorio) -->
  <path d="M 32 230 C 80 190, 140 240, 200 200 C 260 160, 320 230, 368 230 L 368 368 L 32 368 Z" fill="url(#emeraldGrad)" opacity="0.4"/>
  <path d="M 32 265 C 100 220, 160 280, 220 235 C 280 190, 330 260, 368 265 L 368 368 L 32 368 Z" fill="url(#emeraldGrad)" opacity="0.8"/>
  <path d="M 32 300 C 110 260, 170 320, 240 270 C 300 230, 340 290, 368 300 L 368 368 L 32 368 Z" fill="#0f172a"/>

  <!-- Golden Contour Lines -->
  <path d="M 32 265 C 100 220, 160 280, 220 235 C 280 190, 330 260, 368 265" fill="none" stroke="url(#goldGrad)" stroke-width="4.5"/>
  <path d="M 45 305 C 120 270, 180 320, 250 280 C 310 240, 345 295, 360 305" fill="none" stroke="url(#goldGrad)" stroke-width="3" opacity="0.85"/>

  <!-- Constellation Nodes & Connections (Ciencia) -->
  <g stroke="url(#cyanGrad)" stroke-width="2.5" fill="none" opacity="0.85">
    <line x1="75" y1="135" x2="130" y2="95"/>
    <line x1="130" y1="95" x2="200" y2="70"/>
    <line x1="200" y1="70" x2="270" y2="95"/>
    <line x1="270" y1="95" x2="325" y2="135"/>
    <line x1="130" y1="95" x2="165" y2="165"/>
    <line x1="270" y1="95" x2="235" y2="165"/>
    <line x1="165" y1="165" x2="235" y2="165"/>
  </g>

  <!-- Glowing Cyan Nodes -->
  <circle cx="75" cy="135" r="7" fill="#38bdf8"/>
  <circle cx="130" cy="95" r="8" fill="#38bdf8"/>
  <circle cx="270" cy="95" r="8" fill="#38bdf8"/>
  <circle cx="325" cy="135" r="7" fill="#38bdf8"/>
  <circle cx="165" cy="165" r="6" fill="#0284c7"/>
  <circle cx="235" cy="165" r="6" fill="#0284c7"/>

  <!-- Golden Compass Star at Zenith (Soberanía / Guía) -->
  <g transform="translate(200, 70)">
    <circle cx="0" cy="0" r="28" fill="#fbbf24" opacity="0.2"/>
    <polygon points="0,-36 8,-9 36,0 8,9 0,36 -8,9 -36,0 -8,-9" fill="url(#goldGrad)"/>
    <polygon points="0,-24 5,-5 24,0 5,5 0,24 -5,5 -24,0 -5,-5" fill="#ffffff"/>
    <circle cx="0" cy="0" r="5" fill="#d97706"/>
  </g>
</svg>"""

# 2. OPTION 2: Marco NatGeo Evolucionado
svg2 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="natGeoYellow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffea00"/>
      <stop offset="100%" stop-color="#ff9100"/>
    </linearGradient>
    <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#075985"/>
    </linearGradient>
    <linearGradient id="mountainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="goldOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
  </defs>

  <!-- Outer Dark Card Base -->
  <rect x="25" y="25" width="350" height="350" rx="28" fill="#0f172a"/>

  <!-- Icon NatGeo Yellow Frame -->
  <rect x="75" y="45" width="250" height="310" rx="6" fill="none" stroke="url(#natGeoYellow)" stroke-width="22"/>

  <!-- Mountain Peak inside frame -->
  <polygon points="100,320 200,140 300,320" fill="url(#mountainGrad)"/>
  <polygon points="200,140 172,190 190,198 200,185 215,198 228,190" fill="#f8fafc"/>

  <!-- Deep Ocean Waves at Base -->
  <path d="M 87 265 C 130 235, 180 275, 230 245 C 270 220, 295 240, 313 250 L 313 334 L 87 334 Z" fill="url(#oceanGrad)" opacity="0.9"/>
  <path d="M 87 290 C 140 260, 190 300, 250 270 C 285 250, 305 265, 313 275 L 313 334 L 87 334 Z" fill="#03045e" opacity="0.9"/>

  <!-- Scientific Orbit & Proton Core at Apex -->
  <g transform="translate(200, 135)">
    <ellipse cx="0" cy="0" rx="60" ry="22" fill="none" stroke="#38bdf8" stroke-width="3.5" transform="rotate(-28)"/>
    <ellipse cx="0" cy="0" rx="60" ry="22" fill="none" stroke="url(#goldOrbit)" stroke-width="3.5" transform="rotate(32)"/>
    <circle cx="0" cy="0" r="20" fill="#fbbf24" opacity="0.3"/>
    <circle cx="0" cy="0" r="11" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>
  </g>
</svg>"""

# 3. OPTION 3: Isotipo Bio-Tech Geométrico
svg3 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="shieldBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0b0f19"/>
    </linearGradient>
    <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="50%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="techGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="goldSpine" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
  </defs>

  <!-- Hexagonal Outer Shield -->
  <polygon points="200,30 340,110 340,290 200,370 60,290 60,110" fill="url(#shieldBg)" stroke="#38bdf8" stroke-width="5"/>
  <polygon points="200,46 324,117 324,283 200,354 76,283 76,117" fill="none" stroke="#334155" stroke-width="2.5"/>

  <!-- Left Side: Organic Leaf Motif (Territorio / Naturaleza) -->
  <path d="M 200 65 C 105 115, 85 245, 200 345 C 200 245, 200 115, 200 65 Z" fill="url(#leafGrad)"/>
  <path d="M 200 90 Q 145 150, 115 195" fill="none" stroke="#ecfdf5" stroke-width="3" opacity="0.8"/>
  <path d="M 200 155 Q 155 205, 130 245" fill="none" stroke="#ecfdf5" stroke-width="3" opacity="0.8"/>
  <path d="M 200 220 Q 165 260, 145 290" fill="none" stroke="#ecfdf5" stroke-width="3" opacity="0.8"/>

  <!-- Right Side: Cybernetic Mesh Network (Ciencia / Tecnología) -->
  <g stroke="url(#techGrad)" stroke-width="3" fill="none">
    <polygon points="200,65 285,110 245,175 200,135" fill="url(#techGrad)" opacity="0.25"/>
    <polygon points="285,110 325,185 275,245 245,175" fill="url(#techGrad)" opacity="0.35"/>
    <polygon points="245,175 275,245 200,345 200,225" fill="url(#techGrad)" opacity="0.2"/>

    <line x1="200" y1="65" x2="285" y2="110"/>
    <line x1="285" y1="110" x2="245" y2="175"/>
    <line x1="245" y1="175" x2="200" y2="135"/>
    <line x1="200" y1="135" x2="200" y2="65"/>

    <line x1="285" y1="110" x2="325" y2="185"/>
    <line x1="325" y1="185" x2="275" y2="245"/>
    <line x1="275" y1="245" x2="245" y2="175"/>

    <line x1="275" y1="245" x2="200" y2="345"/>
    <line x1="200" y1="345" x2="200" y2="225"/>
    <line x1="200" y1="225" x2="245" y2="175"/>
  </g>

  <!-- Glowing Nodes on Mesh -->
  <circle cx="285" cy="110" r="7" fill="#38bdf8"/>
  <circle cx="245" cy="175" r="7" fill="#38bdf8"/>
  <circle cx="325" cy="185" r="7" fill="#38bdf8"/>
  <circle cx="275" cy="245" r="7" fill="#38bdf8"/>

  <!-- Golden Central Spine Line -->
  <line x1="200" y1="65" x2="200" y2="345" stroke="url(#goldSpine)" stroke-width="5"/>
  <circle cx="200" cy="65" r="8" fill="#fbbf24"/>
  <circle cx="200" cy="345" r="8" fill="#fbbf24"/>
</svg>"""

with open(f"{assets_dir}/logo_option1.svg", "w") as f:
    f.write(svg1)
with open(f"{assets_dir}/logo_option2.svg", "w") as f:
    f.write(svg2)
with open(f"{assets_dir}/logo_option3.svg", "w") as f:
    f.write(svg3)

print("Saved clean vector SVGs to assets/")
