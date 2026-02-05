#!/bin/bash

# Icon generation script for Nirman Setu PWA
# This script generates PNG icons from SVG source in various sizes

# Colors matching the brand
NAVY_DEEP="#0a0f1c"
GOLD="#f59e0b"
NAVY_MEDIUM="#1e293b"

# Create SVG source icon (construction theme: building + blueprint)
cat > icon-source.svg << 'EOF'
<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <!-- Background -->
  <rect width="512" height="512" fill="#0a0f1c"/>

  <!-- Gold accent circle -->
  <circle cx="256" cy="256" r="240" fill="none" stroke="#f59e0b" stroke-width="8" opacity="0.3"/>

  <!-- Building structure - main rectangle -->
  <rect x="140" y="120" width="232" height="280" fill="none" stroke="#f59e0b" stroke-width="12" rx="8"/>

  <!-- Building floors - horizontal lines -->
  <line x1="140" y1="170" x2="372" y2="170" stroke="#f59e0b" stroke-width="8" opacity="0.8"/>
  <line x1="140" y1="220" x2="372" y2="220" stroke="#f59e0b" stroke-width="8" opacity="0.8"/>
  <line x1="140" y1="270" x2="372" y2="270" stroke="#f59e0b" stroke-width="8" opacity="0.8"/>
  <line x1="140" y1="320" x2="372" y2="320" stroke="#f59e0b" stroke-width="8" opacity="0.8"/>

  <!-- Windows - left column -->
  <rect x="160" y="140" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="160" y="190" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="160" y="240" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="160" y="290" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>

  <!-- Windows - middle column -->
  <rect x="241" y="140" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="241" y="190" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="241" y="240" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="241" y="290" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>

  <!-- Windows - right column -->
  <rect x="322" y="140" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="322" y="190" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="322" y="240" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>
  <rect x="322" y="290" width="30" height="25" fill="none" stroke="#f59e0b" stroke-width="6"/>

  <!-- Door -->
  <rect x="241" y="340" width="30" height="60" fill="none" stroke="#f59e0b" stroke-width="6" rx="3"/>
  <circle cx="265" cy="370" r="3" fill="#f59e0b"/>

  <!-- Crane arm - representing construction -->
  <line x1="380" y1="100" x2="420" y2="140" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
  <circle cx="425" cy="145" r="12" fill="#f59e0b"/>

  <!-- Blueprint grid pattern (bottom right) -->
  <g opacity="0.4">
    <line x1="180" y1="380" x2="240" y2="380" stroke="#f59e0b" stroke-width="2"/>
    <line x1="180" y1="395" x2="240" y2="395" stroke="#f59e0b" stroke-width="2"/>
    <line x1="180" y1="410" x2="240" y2="410" stroke="#f59e0b" stroke-width="2"/>
    <line x1="180" y1="380" x2="180" y2="420" stroke="#f59e0b" stroke-width="2"/>
    <line x1="200" y1="380" x2="200" y2="420" stroke="#f59e0b" stroke-width="2"/>
    <line x1="220" y1="380" x2="220" y2="420" stroke="#f59e0b" stroke-width="2"/>
    <line x1="240" y1="380" x2="240" y2="420" stroke="#f59e0b" stroke-width="2"/>
  </g>
</svg>
EOF

echo "SVG icon template created. To generate PNG icons, use ImageMagick or similar tool."
echo "Command example: convert -background none -size 512x512 icon-source.svg icon-512x512.png"
