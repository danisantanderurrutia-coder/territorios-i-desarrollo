import os

assets_dir = "/Users/danielsantander/Documents/Ciencia i Territorio/assets"
os.makedirs(assets_dir, exist_ok=True)

# OPTION 1: "El Libro del Horizonte" (Book of Wisdom & Mountain Topography Flame)
# Clean, floating, uncontained mark. Overlapping translucent ribbons forming open book pages + mountain ridges + star of knowledge.
svg1 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <!-- Gradients -->
    <linearGradient id="skyLight" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
    <linearGradient id="goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffe066"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
    <linearGradient id="emeraldWing" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#34d399"/>
    </linearGradient>
    <linearGradient id="indigoWing" x1="100%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#4f46e5"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>

    <!-- Filters for Depth -->
    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
    <filter id="starGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="12" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <g transform="translate(0, 10)">
    <!-- Ambient Light aura behind the star of knowledge -->
    <circle cx="250" cy="115" r="70" fill="url(#goldStar)" opacity="0.18" filter="url(#starGlow)"/>

    <!-- CENTRAL BEAM / RAY OF KNOWLEDGE -->
    <path d="M 250 115 L 238 370 Q 250 375 262 370 Z" fill="url(#goldStar)" opacity="0.85"/>

    <!-- LEFT PAGE / MOUNTAIN RIBBON (Territorio Natural - Emerald) -->
    <path d="M 250 370 C 180 370 90 320 60 210 C 110 240 190 250 250 185 C 230 250 180 320 250 370 Z" 
          fill="url(#emeraldWing)" opacity="0.9"/>
    
    <!-- LEFT TOPOGRAPHIC CONTOUR LINE IN BOOK PAGE -->
    <path d="M 75 220 C 120 255 190 260 245 205" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.6" stroke-linecap="round"/>
    <path d="M 100 245 C 140 275 195 280 242 235" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.4" stroke-linecap="round"/>

    <!-- RIGHT PAGE / MOUNTAIN RIBBON (Ciencia / Sabiduría - Cyan & Indigo) -->
    <path d="M 250 370 C 320 370 410 320 440 210 C 390 240 310 250 250 185 C 270 250 320 320 250 370 Z" 
          fill="url(#skyLight)" opacity="0.95"/>
    
    <!-- INNER INDIGO LAYER FOR 3D DIMENSION -->
    <path d="M 250 370 C 300 370 370 330 400 240 C 360 260 300 265 250 215 C 265 260 300 320 250 370 Z" 
          fill="url(#indigoWing)" opacity="0.5"/>

    <!-- RIGHT TOPOGRAPHIC / SCIENTIFIC WAVE LINES -->
    <path d="M 425 220 C 380 255 310 260 255 205" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.6" stroke-linecap="round"/>
    <path d="M 400 245 C 360 275 305 280 258 235" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.4" stroke-linecap="round"/>

    <!-- BASE SWEEP / LANDSCAPE HORIZON CURVE -->
    <path d="M 110 375 Q 250 415 390 375" fill="none" stroke="url(#skyLight)" stroke-width="4" stroke-linecap="round" opacity="0.7"/>

    <!-- NORTH STAR OF KNOWLEDGE AT THE TOP APEX -->
    <g transform="translate(250, 115)">
      <!-- 4 Point Diamond Spark -->
      <path d="M 0 -45 Q 0 0 45 0 Q 0 0 0 45 Q 0 0 -45 0 Q 0 0 0 -45 Z" fill="url(#goldStar)" filter="url(#softGlow)"/>
      <path d="M 0 -28 Q 0 0 28 0 Q 0 0 0 28 Q 0 0 -28 0 Q 0 0 0 -28 Z" fill="#ffffff"/>
      <circle cx="0" cy="0" r="5" fill="#f59e0b"/>
    </g>

    <!-- FLOATING KNOWLEDGE PARTICLES -->
    <circle cx="170" cy="140" r="4" fill="#38bdf8" opacity="0.8" filter="url(#softGlow)"/>
    <circle cx="330" cy="140" r="4" fill="#38bdf8" opacity="0.8" filter="url(#softGlow)"/>
    <circle cx="130" cy="180" r="3" fill="#ffe066" opacity="0.7"/>
    <circle cx="370" cy="180" r="3" fill="#ffe066" opacity="0.7"/>
  </g>
</svg>"""

# OPTION 2: "Faro del Conocimiento" (The Knowledge Prism Beacon & Contour Horizon)
# Geometric prism shooting an expanding ray of light over stylized terrain contour ribbons.
svg2 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <linearGradient id="beamGrad" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0369a1"/>
    </linearGradient>
    <linearGradient id="goldBeam" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <linearGradient id="landGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="50%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#34d399"/>
    </linearGradient>
    <linearGradient id="landGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
    <filter id="prismGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="10" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <g transform="translate(0, 15)">
    <!-- EXPANDING RAYS OF KNOWLEDGE / BEACON LIGHT -->
    <polygon points="250,90 90,390 410,390" fill="url(#beamGrad)" opacity="0.12"/>
    <polygon points="250,90 150,390 350,390" fill="url(#beamGrad)" opacity="0.22"/>
    
    <!-- CENTRAL LIGHT CONE -->
    <polygon points="250,90 200,390 300,390" fill="url(#beamGrad)" opacity="0.35"/>

    <!-- STYLIZED TERRITORY RIBBONS (Mountain & Land Contour Waves) -->
    <!-- Wave 1: Deep Background Mountain Contour -->
    <path d="M 70 350 C 140 290 220 330 280 290 C 340 250 400 310 430 330 L 430 360 C 370 330 320 280 270 310 C 200 350 130 310 70 350 Z" 
          fill="url(#landGrad2)" opacity="0.6"/>

    <!-- Wave 2: Foreground Organic Emerald Contour -->
    <path d="M 60 385 C 130 325 210 355 270 320 C 330 285 390 335 440 350 L 440 385 L 60 385 Z" 
          fill="url(#landGrad1)" opacity="0.85"/>

    <!-- GLOWING TOPOGRAPHIC CONTOUR LINES -->
    <path d="M 60 385 C 130 325 210 355 270 320 C 330 285 390 335 440 350" 
          fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round" filter="url(#prismGlow)"/>
    <path d="M 80 355 C 150 305 215 330 275 300 C 335 270 385 315 425 330" 
          fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>

    <!-- THE PRISM BEACON ICON (Minimalist Geometric Monolith of Science) -->
    <!-- Left Facet -->
    <polygon points="250,90 215,260 250,290" fill="#0284c7" opacity="0.95"/>
    <!-- Right Facet -->
    <polygon points="250,90 285,260 250,290" fill="#38bdf8" opacity="0.95"/>
    <!-- Center Refraction Line -->
    <line x1="250" y1="90" x2="250" y2="290" stroke="#ffffff" stroke-width="3"/>

    <!-- BEACON EMITTER / LIGHT BURST AT TOP -->
    <circle cx="250" cy="90" r="28" fill="url(#goldBeam)" opacity="0.3" filter="url(#prismGlow)"/>
    <circle cx="250" cy="90" r="14" fill="url(#goldBeam)" filter="url(#prismGlow)"/>
    <circle cx="250" cy="90" r="6" fill="#ffffff"/>

    <!-- CONSTELLATION NODES OF POPULAR KNOWLEDGE -->
    <g fill="#ffffff">
      <line x1="250" y1="90" x2="160" y2="170" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"/>
      <line x1="250" y1="90" x2="340" y2="170" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"/>
      
      <circle cx="160" cy="170" r="5" fill="#fbbf24" filter="url(#prismGlow)"/>
      <circle cx="340" cy="170" r="5" fill="#fbbf24" filter="url(#prismGlow)"/>
      <circle cx="120" cy="240" r="4" fill="#38bdf8"/>
      <circle cx="380" cy="240" r="4" fill="#38bdf8"/>
    </g>
  </g>
</svg>"""

# OPTION 3: "Nodo Éter" (The Synthesis of Science & Territory / Stylized CT Möbius Ribbon)
# Ultra-clean, immediately intelligible, elegant ribbon mark forming 'C' and 'T' with an illuminated node of knowledge.
svg3 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <!-- Gradients -->
    <linearGradient id="cyanRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#0369a1"/>
    </linearGradient>
    <linearGradient id="goldRibbon" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#fef08a"/>
    </linearGradient>
    <linearGradient id="emeraldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>

    <!-- Glow -->
    <filter id="nodeGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="12" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <g transform="translate(0, 10)">
    <!-- BACK RIBBON: Territorio Wave (Emerald to Teal Organic Curve forming 'T') -->
    <path d="M 120 330 C 160 390 280 400 360 340 C 430 290 420 180 340 140 C 270 100 170 150 140 230 C 120 280 160 340 250 350" 
          fill="none" stroke="url(#emeraldRibbon)" stroke-width="26" stroke-linecap="round"/>

    <!-- FRONT RIBBON: Ciencia Arc (Glowing Cyan & Blue Ribbon forming 'C') -->
    <path d="M 380 170 C 340 100 220 90 140 150 C 60 210 70 330 160 380 C 230 420 340 370 380 300" 
          fill="none" stroke="url(#cyanRibbon)" stroke-width="24" stroke-linecap="round"/>

    <!-- GOLDEN LIGHT BEAM (The Connection / Knowledge Convergence) -->
    <path d="M 140 150 C 220 200 300 220 380 170" 
          fill="none" stroke="url(#goldRibbon)" stroke-width="12" stroke-linecap="round" filter="url(#nodeGlow)"/>

    <!-- CENTRAL STAR OF POPULAR ENLIGHTENMENT -->
    <g transform="translate(250, 220)">
      <circle cx="0" cy="0" r="45" fill="url(#goldRibbon)" opacity="0.25" filter="url(#nodeGlow)"/>
      <circle cx="0" cy="0" r="16" fill="url(#goldRibbon)" filter="url(#nodeGlow)"/>
      <circle cx="0" cy="0" r="7" fill="#ffffff"/>
      
      <!-- Four delicate cross rays -->
      <line x1="0" y1="-28" x2="0" y2="28" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <line x1="-28" y1="0" x2="28" y2="0" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </g>

    <!-- ELEGANT TOPOGRAPHIC & CONSTELLATION LINES (Subtle interior details) -->
    <path d="M 170 175 C 230 215 290 225 340 190" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.6" stroke-dasharray="6 4"/>
    <path d="M 190 330 C 240 310 290 320 330 345" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.5" stroke-dasharray="4 4"/>

    <!-- SATELLITE NODES OF SCIENCE & COMMUNITY -->
    <circle cx="140" cy="150" r="7" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/>
    <circle cx="380" cy="170" r="7" fill="#fbbf24" stroke="#ffffff" stroke-width="2"/>
    <circle cx="360" cy="340" r="6" fill="#34d399" stroke="#ffffff" stroke-width="2"/>
  </g>
</svg>"""

with open(f"{assets_dir}/logo_option1.svg", "w") as f:
    f.write(svg1)
with open(f"{assets_dir}/logo_option2.svg", "w") as f:
    f.write(svg2)
with open(f"{assets_dir}/logo_option3.svg", "w") as f:
    f.write(svg3)

print("SVGs successfully updated in assets!")
