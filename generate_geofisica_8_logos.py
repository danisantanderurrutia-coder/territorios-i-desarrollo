import os
from PIL import Image, ImageDraw, ImageFont

# SVGs definitions for the 8 variants
svgs = [
    # 01. NatGeo Editorial Classic
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <defs>
    <linearGradient id="ocean1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f2b48"/>
      <stop offset="100%" stop-color="#071526"/>
    </linearGradient>
    <linearGradient id="mantle1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ea580c"/>
      <stop offset="60%" stop-color="#c2410c"/>
      <stop offset="100%" stop-color="#9a3412"/>
    </linearGradient>
    <radialGradient id="core1" cx="40%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="25%" stop-color="#fef08a"/>
      <stop offset="65%" stop-color="#facc15"/>
      <stop offset="100%" stop-color="#ea580c"/>
    </radialGradient>
    <filter id="glow1" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  
  <!-- Outer Atmospheric Aura -->
  <circle cx="250" cy="250" r="190" fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.3"/>
  <circle cx="250" cy="250" r="185" fill="none" stroke="#facc15" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.4"/>

  <!-- Earth Globe Body -->
  <circle cx="250" cy="250" r="175" fill="url(#ocean1)"/>
  
  <!-- Meridians / Parallels -->
  <path d="M 250 75 A 175 175 0 0 0 250 425" fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.25"/>
  <path d="M 125 125 Q 250 165 375 125" fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.25"/>
  <path d="M 85 250 Q 250 300 415 250" fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.25"/>
  <path d="M 125 375 Q 250 435 375 375" fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.25"/>

  <!-- Continents (South America / Patagonia) -->
  <path d="M 160 160 Q 210 170 235 220 Q 225 290 190 350 Q 170 380 180 395 Q 165 390 170 360 Q 185 300 170 250 Q 140 220 150 180 Z" fill="#15803d" opacity="0.9"/>
  <path d="M 215 130 Q 240 120 270 140 Q 260 160 230 150 Z" fill="#16a34a" opacity="0.85"/>

  <!-- 3D Cutaway Slice (Cuña de 90°) -->
  <!-- Top Cut Face (Upper Mantle) -->
  <path d="M 250 250 L 373 127 A 175 175 0 0 1 425 250 Z" fill="url(#mantle1)" stroke="#ffedd5" stroke-width="1.5"/>
  
  <!-- Side Cut Face (Lower Mantle / Deep) -->
  <path d="M 250 250 L 425 250 A 175 175 0 0 1 373 373 Z" fill="#7c2d12" stroke="#ffedd5" stroke-width="1.5"/>

  <!-- Inner Mantle Layer Stratigraphy -->
  <path d="M 250 250 L 335 165 A 120 120 0 0 1 370 250 Z" fill="#f97316"/>
  <path d="M 250 250 L 370 250 A 120 120 0 0 1 335 335 Z" fill="#c2410c"/>

  <!-- Molten Core (Radiant Inner Sun) -->
  <path d="M 250 250 L 295 205 A 65 65 0 0 1 315 250 Z" fill="url(#core1)" filter="url(#glow1)"/>
  <path d="M 250 250 L 315 250 A 65 65 0 0 1 295 295 Z" fill="url(#core1)" filter="url(#glow1)"/>

  <!-- Center Core Sphere Highlight -->
  <circle cx="250" cy="250" r="18" fill="#ffffff" filter="url(#glow1)"/>

  <!-- Editorial Gold Border Accent -->
  <circle cx="250" cy="250" r="175" fill="none" stroke="#facc15" stroke-width="3.5" opacity="0.85"/>
</svg>""",

    # 02. Topografía & Isolíneas Andinas (Cyan / Slate / Terracotta)
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <defs>
    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b1329"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="mantle2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="50%" stop-color="#0369a1"/>
      <stop offset="100%" stop-color="#075985"/>
    </linearGradient>
    <radialGradient id="core2" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="40%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </radialGradient>
  </defs>

  <!-- Globe Base -->
  <circle cx="250" cy="250" r="175" fill="url(#bg2)" stroke="#38bdf8" stroke-width="2"/>
  
  <!-- Contour Elevation Lines (Andes relief) -->
  <path d="M 120 200 Q 150 170 190 190 T 210 260 T 180 340 T 150 380" fill="none" stroke="#38bdf8" stroke-width="2.5" opacity="0.8"/>
  <path d="M 135 220 Q 160 195 185 210 T 200 270 T 175 330" fill="none" stroke="#38bdf8" stroke-width="1.8" opacity="0.6"/>
  <path d="M 150 240 Q 170 220 180 230 T 190 280 T 170 310" fill="none" stroke="#38bdf8" stroke-width="1.2" opacity="0.4"/>

  <!-- Topographic Nodes / GPS Sensors -->
  <circle cx="190" cy="190" r="4" fill="#facc15"/>
  <circle cx="210" cy="260" r="4" fill="#facc15"/>
  <circle cx="180" cy="340" r="4" fill="#facc15"/>
  <line x1="190" y1="190" x2="210" y2="260" stroke="#facc15" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="210" y1="260" x2="180" y2="340" stroke="#facc15" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Isometric Wedge Cutaway with Isoline Facets -->
  <path d="M 250 250 L 373 127 A 175 175 0 0 1 425 250 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
  <path d="M 250 250 L 425 250 A 175 175 0 0 1 373 373 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>

  <!-- Topographic Steps inside the Cut -->
  <path d="M 250 250 L 345 155 A 135 135 0 0 1 385 250 Z" fill="none" stroke="#0ea5e9" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="M 250 250 L 385 250 A 135 135 0 0 1 345 345 Z" fill="none" stroke="#0ea5e9" stroke-width="1.5" stroke-dasharray="4 4"/>

  <path d="M 250 250 L 315 185 A 90 90 0 0 1 340 250 Z" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <path d="M 250 250 L 340 250 A 90 90 0 0 1 315 315 Z" fill="none" stroke="#38bdf8" stroke-width="2"/>

  <!-- High-Precision Cyan Core -->
  <path d="M 250 250 L 285 215 A 50 50 0 0 1 300 250 Z" fill="url(#core2)"/>
  <path d="M 250 250 L 300 250 A 50 50 0 0 1 285 285 Z" fill="url(#core2)"/>
  <circle cx="250" cy="250" r="14" fill="#ffffff"/>
  
  <!-- Outer Compass Markings -->
  <circle cx="250" cy="250" r="190" fill="none" stroke="#64748b" stroke-width="1" stroke-dasharray="2 8"/>
  <line x1="250" y1="50" x2="250" y2="70" stroke="#38bdf8" stroke-width="2"/>
  <line x1="50" y1="250" x2="70" y2="250" stroke="#38bdf8" stroke-width="2"/>
  <line x1="250" y1="430" x2="250" y2="450" stroke="#38bdf8" stroke-width="2"/>
</svg>""",

    # 03. Minimalista Suizo / Line-Art Bauhaus (Pure Lines, Amber Accent)
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <!-- Minimalist Black/Dark Slate Base -->
  <circle cx="250" cy="250" r="175" fill="#090d16" stroke="#f8fafc" stroke-width="3"/>

  <!-- Geometric Grid & Axis -->
  <line x1="75" y1="250" x2="250" y2="250" stroke="#475569" stroke-width="2" stroke-dasharray="4 4"/>
  <line x1="250" y1="75" x2="250" y2="250" stroke="#475569" stroke-width="2" stroke-dasharray="4 4"/>
  <line x1="250" y1="250" x2="250" y2="425" stroke="#475569" stroke-width="2" stroke-dasharray="4 4"/>

  <!-- Pure Line Continental Silhouette -->
  <path d="M 150 170 C 180 180 200 210 210 250 C 200 300 180 340 165 375" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M 130 190 C 145 200 160 230 160 260 C 150 280 140 300 145 320" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>

  <!-- Clean Precision Cutaway Slice -->
  <path d="M 250 250 L 373 127 A 175 175 0 0 1 425 250 Z" fill="#1e293b" stroke="#ffffff" stroke-width="3"/>
  <path d="M 250 250 L 425 250 A 175 175 0 0 1 373 373 Z" fill="#0f172a" stroke="#ffffff" stroke-width="3"/>

  <!-- Single High-Impact Warm Core (Bauhaus Contrast) -->
  <path d="M 250 250 L 315 185 A 90 90 0 0 1 340 250 Z" fill="#f97316"/>
  <path d="M 250 250 L 340 250 A 90 90 0 0 1 315 315 Z" fill="#ea580c"/>

  <circle cx="250" cy="250" r="30" fill="#facc15" stroke="#ffffff" stroke-width="3"/>
  <circle cx="250" cy="250" r="10" fill="#ffffff"/>

  <!-- Outer Swiss Typographic Ring Tick Marks -->
  <circle cx="250" cy="250" r="195" fill="none" stroke="#facc15" stroke-width="1" stroke-dasharray="1 12"/>
</svg>""",

    # 04. Holográfico Cyber-Geociencias (Neon Cyan, Deep Violet, Glowing Core)
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <defs>
    <linearGradient id="cyberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="neonMantle" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#d946ef"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>
    <radialGradient id="cyberCore" cx="40%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color="#00f3ff"/>
      <stop offset="70%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </radialGradient>
    <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <!-- Ambient Glow Ring -->
  <circle cx="250" cy="250" r="185" fill="none" stroke="#00f3ff" stroke-width="2" opacity="0.4" filter="url(#neonGlow)"/>

  <!-- Main Globe -->
  <circle cx="250" cy="250" r="175" fill="url(#cyberGrad)" stroke="#00f3ff" stroke-width="2.5"/>

  <!-- Lat/Long Digital Matrix Net -->
  <path d="M 100 200 Q 250 230 400 200" fill="none" stroke="#00f3ff" stroke-width="1.2" opacity="0.3"/>
  <path d="M 80 250 Q 250 280 420 250" fill="none" stroke="#00f3ff" stroke-width="1.2" opacity="0.3"/>
  <path d="M 100 300 Q 250 330 400 300" fill="none" stroke="#00f3ff" stroke-width="1.2" opacity="0.3"/>

  <!-- Digital Continent Points -->
  <polygon points="170,180 210,190 220,240 190,320 175,370 160,320 180,240" fill="#00f3ff" fill-opacity="0.15" stroke="#00f3ff" stroke-width="2"/>
  <circle cx="170" cy="180" r="4" fill="#00f3ff"/>
  <circle cx="210" cy="190" r="4" fill="#d946ef"/>
  <circle cx="220" cy="240" r="4" fill="#00f3ff"/>
  <circle cx="190" cy="320" r="4" fill="#d946ef"/>
  <circle cx="175" cy="370" r="5" fill="#facc15" filter="url(#neonGlow)"/>

  <!-- Glowing Wedge Cutaway -->
  <path d="M 250 250 L 373 127 A 175 175 0 0 1 425 250 Z" fill="url(#neonMantle)" stroke="#00f3ff" stroke-width="2"/>
  <path d="M 250 250 L 425 250 A 175 175 0 0 1 373 373 Z" fill="#4c1d95" stroke="#00f3ff" stroke-width="2"/>

  <!-- Quantum Core Pulse -->
  <path d="M 250 250 L 315 185 A 90 90 0 0 1 340 250 Z" fill="url(#cyberCore)" filter="url(#neonGlow)"/>
  <path d="M 250 250 L 340 250 A 90 90 0 0 1 315 315 Z" fill="url(#cyberCore)" filter="url(#neonGlow)"/>

  <circle cx="250" cy="250" r="22" fill="#ffffff" filter="url(#neonGlow)"/>
  
  <!-- Outer Cyber Dial -->
  <circle cx="250" cy="250" r="195" fill="none" stroke="#d946ef" stroke-width="1.5" stroke-dasharray="6 8" opacity="0.6"/>
</svg>""",

    # 05. Estratigrafía Orgánica & Territorio Vivo (Earthy Green, Terracotta, Ochre)
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <defs>
    <linearGradient id="earthBio" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#064e3b"/>
      <stop offset="100%" stop-color="#022c22"/>
    </linearGradient>
    <radialGradient id="sunCore" cx="40%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="50%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#d97706"/>
    </radialGradient>
  </defs>

  <!-- Organic Globe Base -->
  <circle cx="250" cy="250" r="175" fill="url(#earthBio)" stroke="#10b981" stroke-width="3"/>

  <!-- South American Forest & Patagonia Biome -->
  <path d="M 150 160 C 200 150 230 190 220 250 C 210 310 180 370 170 400 C 150 380 160 340 170 290 C 180 250 150 220 140 180 Z" fill="#10b981" opacity="0.8"/>
  <path d="M 160 210 C 190 200 200 230 195 270 C 185 300 175 340 165 370" fill="#34d399" opacity="0.6"/>

  <!-- Layered Sediment Cutaway Faces -->
  <path d="M 250 250 L 373 127 A 175 175 0 0 1 425 250 Z" fill="#78350f" stroke="#fcd34d" stroke-width="1.5"/>
  <path d="M 250 250 L 425 250 A 175 175 0 0 1 373 373 Z" fill="#92400e" stroke="#fcd34d" stroke-width="1.5"/>

  <!-- Geological Strata Lines (Sediment layers) -->
  <path d="M 250 250 L 345 155 A 135 135 0 0 1 385 250 Z" fill="#b45309"/>
  <path d="M 250 250 L 385 250 A 135 135 0 0 1 345 345 Z" fill="#b45309"/>

  <path d="M 250 250 L 315 185 A 90 90 0 0 1 340 250 Z" fill="#d97706"/>
  <path d="M 250 250 L 340 250 A 90 90 0 0 1 315 315 Z" fill="#d97706"/>

  <!-- Radiant Soil/Geothermal Core -->
  <path d="M 250 250 L 285 215 A 50 50 0 0 1 300 250 Z" fill="url(#sunCore)"/>
  <path d="M 250 250 L 300 250 A 50 50 0 0 1 285 285 Z" fill="url(#sunCore)"/>
  <circle cx="250" cy="250" r="16" fill="#ffffff"/>

  <!-- Seed / Tree of Life Root Sprout Accent -->
  <circle cx="250" cy="250" r="185" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 6"/>
</svg>""",

    # 06. Geodésico Prisma Poligonal (Faceted Low-Poly Earth)
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <defs>
    <linearGradient id="polyCore" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#b45309"/>
    </linearGradient>
  </defs>

  <!-- Outer Faceted Polygon Perimeter -->
  <polygon points="250,75 325,95 385,145 420,210 420,290 385,355 325,405 250,425 175,405 115,355 80,290 80,210 115,145 175,95" fill="#0b1528" stroke="#38bdf8" stroke-width="2.5"/>

  <!-- Internal Geodesic Triangles -->
  <polygon points="175,95 250,75 215,150" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
  <polygon points="115,145 175,95 150,190" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
  <polygon points="80,210 115,145 140,250" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
  <polygon points="80,290 80,210 140,250" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
  <polygon points="115,355 80,290 160,330" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
  <polygon points="175,405 115,355 210,360" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
  <polygon points="250,425 175,405 250,350" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>

  <!-- Continental Green Poly Facets -->
  <polygon points="150,190 215,150 200,230" fill="#15803d" stroke="#38bdf8" stroke-width="1"/>
  <polygon points="140,250 200,230 180,310" fill="#16a34a" stroke="#38bdf8" stroke-width="1"/>
  <polygon points="160,330 180,310 170,380" fill="#22c55e" stroke="#38bdf8" stroke-width="1"/>

  <!-- Faceted Isometric Cutaway Slice -->
  <polygon points="250,250 370,130 420,210 420,250" fill="#ea580c" stroke="#facc15" stroke-width="2"/>
  <polygon points="250,250 420,250 420,290 370,370" fill="#c2410c" stroke="#facc15" stroke-width="2"/>

  <polygon points="250,250 330,170 370,250" fill="#f97316" stroke="#facc15" stroke-width="1.5"/>
  <polygon points="250,250 370,250 330,330" fill="#b45309" stroke="#facc15" stroke-width="1.5"/>

  <!-- Crystalline Hexagonal Core -->
  <polygon points="250,250 290,210 320,250" fill="url(#polyCore)" stroke="#ffffff" stroke-width="2"/>
  <polygon points="250,250 320,250 290,290" fill="url(#polyCore)" stroke="#ffffff" stroke-width="2"/>
  <circle cx="250" cy="250" r="12" fill="#ffffff"/>
</svg>""",

    # 07. Emblema Circular Vintage / Sello Científico (Parchment, Navy, Gold Coordinates)
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <!-- Double Outer Stamp Rings -->
  <circle cx="250" cy="250" r="195" fill="none" stroke="#facc15" stroke-width="3"/>
  <circle cx="250" cy="250" r="185" fill="none" stroke="#facc15" stroke-width="1" stroke-dasharray="4 4"/>
  <circle cx="250" cy="250" r="150" fill="#091322" stroke="#facc15" stroke-width="2"/>

  <!-- Coordinates & Typography in Ring -->
  <text x="250" y="80" fill="#facc15" font-family="'Helvetica', sans-serif" font-size="12" font-weight="bold" letter-spacing="3" text-anchor="middle">CIENCIA i TERRITORIO</text>
  <text x="250" y="435" fill="#94a3b8" font-family="'Helvetica', sans-serif" font-size="11" letter-spacing="2" text-anchor="middle">53° 09' S • PATAGONIA • GEOFÍSICA</text>

  <!-- Classical Globe with Cross-Hatching -->
  <circle cx="250" cy="250" r="140" fill="#0f2137"/>
  
  <!-- Latitude Arcs -->
  <ellipse cx="250" cy="250" rx="140" ry="60" fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.4"/>
  <ellipse cx="250" cy="250" rx="140" ry="110" fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.3"/>
  <line x1="250" y1="110" x2="250" y2="390" stroke="#38bdf8" stroke-width="1" opacity="0.4"/>

  <!-- Heritage Continent Shape -->
  <path d="M 180 180 Q 220 190 230 230 Q 220 280 190 340 Q 180 370 190 380 Q 175 375 180 350 Q 190 300 180 260 Q 160 230 170 200 Z" fill="#22c55e" opacity="0.85"/>

  <!-- Classic Cutaway Slice -->
  <path d="M 250 250 L 349 151 A 140 140 0 0 1 390 250 Z" fill="#c2410c" stroke="#facc15" stroke-width="2"/>
  <path d="M 250 250 L 390 250 A 140 140 0 0 1 349 349 Z" fill="#9a3412" stroke="#facc15" stroke-width="2"/>

  <!-- Inner Core Star -->
  <circle cx="250" cy="250" r="28" fill="#fbbf24" stroke="#ffffff" stroke-width="2"/>
  <polygon points="250,230 255,245 270,250 255,255 250,270 245,255 230,250 245,245" fill="#ffffff"/>

  <!-- Nautical Compass Points -->
  <polygon points="250,58 254,70 246,70" fill="#facc15"/>
  <polygon points="250,442 254,430 246,430" fill="#facc15"/>
</svg>""",

    # 08. Flat Vector Moderno con Arco Tipográfico (Direct Tribute to Geofísica Libre)
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <defs>
    <path id="textArcTop" d="M 80 250 A 170 170 0 0 1 420 250" fill="none"/>
    <path id="textArcBot" d="M 420 250 A 170 170 0 0 1 80 250" fill="none"/>
  </defs>

  <!-- Deep Blue Orbit Frame -->
  <circle cx="250" cy="250" r="190" fill="#081120" stroke="#2563eb" stroke-width="12"/>

  <!-- Bright Ocean Globe (Tribute to original palette) -->
  <circle cx="250" cy="250" r="178" fill="#0284c7"/>

  <!-- Vibrant Green Continents -->
  <path d="M 130 170 Q 180 160 210 210 Q 200 280 170 360 Q 155 390 165 400 Q 145 390 150 360 Q 170 300 150 250 Q 120 220 130 180 Z" fill="#22c55e"/>
  <path d="M 180 130 Q 220 120 250 140 Q 240 170 200 150 Z" fill="#4ade80"/>
  <!-- Antarctica Polar Ice -->
  <path d="M 160 410 Q 250 395 340 410 A 178 178 0 0 1 160 410 Z" fill="#e0f2fe"/>

  <!-- Stylized 3D Mantle & Core Cut (Faithful to Original Geometry) -->
  <!-- Upper Cut -->
  <path d="M 250 250 L 376 124 A 178 178 0 0 1 428 250 Z" fill="#f97316" stroke="#ffffff" stroke-width="3"/>
  <!-- Lower Cut -->
  <path d="M 250 250 L 428 250 A 178 178 0 0 1 376 376 Z" fill="#ea580c" stroke="#ffffff" stroke-width="3"/>

  <!-- Glowing Yellow Core Slice -->
  <path d="M 250 250 L 315 185 A 92 92 0 0 1 342 250 Z" fill="#fef08a" stroke="#ffffff" stroke-width="2"/>
  <path d="M 250 250 L 342 250 A 92 92 0 0 1 315 315 Z" fill="#fde047" stroke="#ffffff" stroke-width="2"/>

  <circle cx="250" cy="250" r="22" fill="#ffffff"/>

  <!-- Modern White Editorial Banner Overplay -->
  <rect x="70" y="225" width="360" height="50" rx="25" fill="rgba(8,17,32,0.9)" stroke="#facc15" stroke-width="2"/>
  <text x="250" y="258" fill="#ffffff" font-family="'Helvetica', sans-serif" font-size="20" font-weight="900" letter-spacing="4" text-anchor="middle">CIENCIA i TERRITORIO</text>
  <text x="250" y="295" fill="#facc15" font-family="'Helvetica', sans-serif" font-size="10" font-weight="bold" letter-spacing="2" text-anchor="middle">HERENCIA GEOFÍSICA LIBRE</text>
</svg>"""
]

# Write all 8 SVGs
for idx, svg_content in enumerate(svgs, 1):
    with open(f"assets/logo_geofisica_{idx}.svg", "w", encoding="utf-8") as f:
        f.write(svg_content)
    print(f"Saved assets/logo_geofisica_{idx}.svg")
    # Render with resvg
    os.system(f"npx -y @resvg/resvg-js-cli --fit-width 450 assets/logo_geofisica_{idx}.svg /tmp/geo_{idx}.png")

# Now build the 2x4 Lineup Canvas
canvas_w = 1720
canvas_h = 1080
bg_color = (10, 14, 23) # Deep dark slate

canvas = Image.new("RGBA", (canvas_w, canvas_h), bg_color)
draw = ImageDraw.Draw(canvas)

# Fonts
try:
    font_top = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 13)
    font_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 32)
    font_sub = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 16)
    font_card_num = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 12)
    font_card_title = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 17)
    font_card_desc = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 11)
except Exception:
    font_top = font_title = font_sub = font_card_num = font_card_title = font_card_desc = ImageFont.load_default()

# Header
draw.rounded_rectangle([canvas_w//2 - 220, 25, canvas_w//2 + 220, 52], radius=14, fill=(20, 35, 60), outline=(56, 189, 248), width=1)
draw.text((canvas_w//2, 38), "NANOBANANA LAB — LÍNEA DE EVOLUCIÓN VISUAL 2x4", fill=(56, 189, 248), font=font_top, anchor="mm")
draw.text((canvas_w//2, 85), "CIENCIA i TERRITORIO — Homenaje a 'Geofísica Libre' (Tierra & Corte)", fill=(255, 255, 255), font=font_title, anchor="ms")
draw.text((canvas_w//2, 114), "8 Direcciones de Diseño: Corte Transversal, Capas Geológicas y Cartografía Territorial", fill=(148, 163, 184), font=font_sub, anchor="ms")

cards_meta = [
    {
        "num": "01 • EDITORIAL",
        "title": "NatGeo Clásico",
        "desc": "Océano abisal, manto ámbar y núcleo radiante con paralelos.",
        "color": (250, 204, 21)
    },
    {
        "num": "02 • TOPOGRAFÍA",
        "title": "Isolíneas Andinas",
        "desc": "Relieve topográfico en curvas cyan y corte con estratos.",
        "color": (56, 189, 248)
    },
    {
        "num": "03 • MINIMALISTA",
        "title": "Suizo / Bauhaus",
        "desc": "Líneas puras monocromo con núcleo bermellón de alto impacto.",
        "color": (248, 250, 252)
    },
    {
        "num": "04 • CÍBORG",
        "title": "Holográfico Cyber",
        "desc": "Red de sensores de territorio, manto magenta y núcleo cuántico.",
        "color": (217, 70, 239)
    },
    {
        "num": "05 • ORGÁNICO",
        "title": "Estratigrafía Viva",
        "desc": "Bosque valdiviano, sedimentos arcillosos y calor geotérmico.",
        "color": (52, 211, 153)
    },
    {
        "num": "06 • GEODÉSICO",
        "title": "Prisma Poligonal",
        "desc": "Tierra facetada low-poly, matemática y núcleo cristalino.",
        "color": (251, 191, 36)
    },
    {
        "num": "07 • EXPEDICIÓN",
        "title": "Sello Científico",
        "desc": "Emblema circular vintage con coordenadas 53°S y rosa náutica.",
        "color": (245, 158, 11)
    },
    {
        "num": "08 • TRIBUTO",
        "title": "Arco Geofísica",
        "desc": "Fiel al diseño original con paleta vibrante y pastilla tipográfica.",
        "color": (37, 99, 235)
    }
]

# Grid configuration: 2 rows x 4 columns
cols = 4
rows = 2
start_x = 70
start_y = 150
card_w = 370
card_h = 425
spacing_x = 30
spacing_y = 35

for i in range(8):
    col = i % cols
    row = i // cols
    x = start_x + col * (card_w + spacing_x)
    y = start_y + row * (card_h + spacing_y)
    meta = cards_meta[i]

    # Card background container
    draw.rounded_rectangle([x, y, x + card_w, y + card_h], radius=16, fill=(17, 24, 39), outline=(31, 41, 55), width=1)
    draw.rounded_rectangle([x, y, x + card_w, y + 42], radius=16, fill=(24, 33, 52))
    draw.rectangle([x, y + 25, x + card_w, y + 42], fill=(24, 33, 52))

    # Card Badge & Title
    draw.text((x + 16, y + 21), meta["num"], fill=meta["color"], font=font_card_num, anchor="lm")
    draw.text((x + card_w - 16, y + 21), meta["title"], fill=(255, 255, 255), font=font_card_title, anchor="rm")

    # Load and paste rendered logo
    logo_img = Image.open(f"/tmp/geo_{i+1}.png").convert("RGBA")
    logo_img = logo_img.resize((270, 270), Image.Resampling.LANCZOS)
    canvas.paste(logo_img, (x + (card_w - 270) // 2, y + 55), logo_img)

    # Footer separator & description
    draw.line([(x + 20, y + card_h - 75), (x + card_w - 20, y + card_h - 75)], fill=(37, 48, 67), width=1)
    draw.text((x + card_w // 2, y + card_h - 45), meta["desc"], fill=(156, 163, 175), font=font_card_desc, anchor="mm")

# Save master canvas
output_path = "assets/nanobanana_geofisica_2x4_lineup.png"
canvas.save(output_path, "PNG", quality=95)
print(f"Master canvas successfully generated at {output_path}!")

# Also copy to artifact directory
artifact_dir = "/Users/danielsantander/.gemini/antigravity-ide/brain/b359910a-a1ac-4ef2-9a20-5ac266c474ae"
os.system(f"cp '{output_path}' '{artifact_dir}/nanobanana_geofisica_2x4_lineup.png'")
print("Copied to artifact dir.")
