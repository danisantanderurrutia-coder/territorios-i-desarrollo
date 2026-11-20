import os
from PIL import Image, ImageDraw, ImageFont

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/660ab513-85c8-4f1d-b962-b28d9502c26a"
os.makedirs(assets_dir, exist_ok=True)

# ---------------------------------------------------------
# 1. CONCEPTO 1: "Nodo Territorio" (Línea Continua Asimétrica)
# ---------------------------------------------------------
svg1 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="vanguardGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="goldNode1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
  </defs>

  <!-- Fluid Monoline Vector (Asymmetric Mountain + Node C+T Curve) -->
  <path d="M 60 260 C 100 180, 150 290, 210 210 C 250 160, 310 200, 340 180" fill="none" stroke="url(#vanguardGrad1)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 110 290 C 160 230, 210 310, 270 240 C 310 190, 330 220, 350 200" fill="none" stroke="url(#vanguardGrad1)" stroke-width="8" stroke-linecap="round" opacity="0.6"/>

  <!-- Glowing Quantum Node Star -->
  <g transform="translate(210, 145)">
    <circle cx="0" cy="0" r="22" fill="#fbbf24" opacity="0.2"/>
    <polygon points="0,-24 5,-5 24,0 5,5 0,24 -5,5 -24,0 -5,-5" fill="url(#goldNode1)"/>
    <circle cx="0" cy="0" r="4" fill="#ffffff"/>
  </g>

  <!-- Node Connection Rays -->
  <line x1="210" y1="145" x2="210" y2="210" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 4"/>
  <circle cx="210" cy="210" r="6" fill="#38bdf8"/>
</svg>"""

# ---------------------------------------------------------
# 2. CONCEPTO 2: "Faro Prismático Vanguardista" (Geometría Facetada)
# ---------------------------------------------------------
svg2 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="facet1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="facet2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="facet3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
  </defs>

  <!-- Faceted Prism Structure forming an Abstract 'T' & 'C' -->
  <polygon points="200,60 130,240 200,320" fill="url(#facet1)"/>
  <polygon points="200,60 270,240 200,320" fill="url(#facet2)" opacity="0.85"/>
  <polygon points="200,60 200,320 235,210" fill="url(#facet3)" opacity="0.9"/>

  <!-- Geometric Accent Cuts -->
  <line x1="200" y1="60" x2="130" y2="240" stroke="#ffffff" stroke-width="2" opacity="0.6"/>
  <line x1="200" y1="60" x2="270" y2="240" stroke="#ffffff" stroke-width="2" opacity="0.6"/>

  <!-- Top Beacon Star -->
  <g transform="translate(200, 60)">
    <polygon points="0,-28 6,-6 28,0 6,6 0,28 -6,6 -28,0 -6,-6" fill="#fbbf24"/>
    <circle cx="0" cy="0" r="4" fill="#ffffff"/>
  </g>
</svg>"""

# ---------------------------------------------------------
# 3. CONCEPTO 3: "Bucle Infinito Abierto C+T" (Monograma Bio-Tech)
# ---------------------------------------------------------
svg3 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <linearGradient id="loopGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>

  <!-- Open Asymmetric Ribbon Sweep -->
  <path d="M 110 260 C 70 170, 160 90, 250 110 C 320 130, 340 220, 270 280 C 200 340, 120 300, 150 210 C 170 150, 240 160, 280 190" fill="none" stroke="url(#loopGrad1)" stroke-width="18" stroke-linecap="round"/>

  <!-- Quantum Nodes on Curves -->
  <circle cx="250" cy="110" r="8" fill="#38bdf8"/>
  <circle cx="270" cy="280" r="8" fill="#34d399"/>
  <circle cx="150" cy="210" r="8" fill="#fbbf24"/>

  <!-- Central Light Spark -->
  <g transform="translate(210, 200)">
    <polygon points="0,-20 4,-4 20,0 4,4 0,20 -4,4 -20,0 -4,-4" fill="#ffffff"/>
  </g>
</svg>"""

with open(f"{assets_dir}/logo_vanguard1.svg", "w") as f:
    f.write(svg1)
with open(f"{assets_dir}/logo_vanguard2.svg", "w") as f:
    f.write(svg2)
with open(f"{assets_dir}/logo_vanguard3.svg", "w") as f:
    f.write(svg3)

# Also update logo_option1, logo_option2, logo_option3 to use these vanguard SVGs
with open(f"{assets_dir}/logo_option1.svg", "w") as f:
    f.write(svg1)
with open(f"{assets_dir}/logo_option2.svg", "w") as f:
    f.write(svg2)
with open(f"{assets_dir}/logo_option3.svg", "w") as f:
    f.write(svg3)

print("Saved clean vanguard SVGs in assets/")
