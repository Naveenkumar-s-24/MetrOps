# MetrOps Design Guidelines

## Design Approach: Function-Focused Enterprise Dashboard

**Selected Approach**: Material Design System with enterprise customizations
**Justification**: MetrOps is a mission-critical operations platform requiring maximum clarity, data density, and operational efficiency while introducing visual warmth for improved user experience.

## Core Design Elements

### A. Color Palette

**Primary Colors**:
- Light Mode: 185 84% 39% (Deep Teal - professional and calming)
- Dark Mode: 185 70% 50% (Brighter teal for dark mode contrast)

**Warm Accent Colors**:
- Success/Operational: 142 76% 36% (Green for train clearance)
- Warning/Maintenance: 25 95% 53% (Warm orange for maintenance alerts)
- Critical/Emergency: 0 84% 60% (Red for immediate issues)
- Secondary Warm: 45 100% 70% (Golden yellow for highlights)

**Background Tones**:
- Light Mode: Neutral warm grays 30 8% 97%
- Dark Mode: Deep teal-influenced grays 185 12% 9%

### B. Typography

**Primary Font**: Inter (Google Fonts)
- Headers: 600 weight for section titles
- Data labels: 500 weight for clarity
- Body text: 400 weight for readability
- Monospace: JetBrains Mono for train IDs and technical data

**Accent Font**: Outfit (Google Fonts) for dashboard headings and key metrics

### C. Layout System

**Spacing Primitives**: Tailwind units 2, 4, 6, 8, 12
- Use p-6 for standard card padding
- m-4 for component separation
- h-12 for standard button/input heights
- gap-4 for grid layouts

### D. Component Library

**Navigation**: 
- Fixed sidebar with warm teal gradient background
- Collapsible sections (Metro Status, Operations, Maintenance, Analytics)
- Top bar with frosted glass effect and quick actions

**Data Displays**:
- Cards with subtle warm shadows and rounded corners
- Status indicators combining teal primary with warm accent colors
- Data tables with alternating warm gray backgrounds
- Real-time progress bars with teal-to-warm gradient fills

**Forms**:
- Floating label inputs with teal focus states
- Multi-step forms with warm accent progress indicators
- File upload areas with subtle warm color transitions

**Overlays**:
- Modal dialogs with warm backdrop blur
- Slide-over panels with teal accent borders
- Toast notifications with appropriate warm accent colors

### E. Dashboard Layout Strategy

**Primary Dashboard Structure**:
1. **Metro Overview**: KPI cards with warm accent highlights
2. **Live Operations**: Real-time status grid with teal primary indicators
3. **Maintenance Hub**: Task cards with warm orange priority indicators
4. **Alert Command Center**: Critical notifications with appropriate warm accents

**Visual Enhancements**:
- Subtle gradient overlays on primary sections
- Warm glow effects on active operational elements
- Sophisticated card elevation using warm shadows
- Smooth micro-interactions with teal-to-warm color transitions

## Key Design Principles

1. **Professional Warmth**: Balance enterprise functionality with approachable visual warmth
2. **Sophisticated Clarity**: Use refined color combinations for better information hierarchy
3. **Operational Confidence**: Deep teal conveys reliability while warm accents reduce operational stress
4. **Visual Sophistication**: Elevated design elements maintain professionalism while improving user comfort
5. **Modern Enterprise**: Contemporary color palette reflects forward-thinking transportation technology

## Images

**Dashboard Header Background**: Subtle abstract geometric pattern in deep teal with 20% opacity overlay, representing rail network connectivity. Place behind main dashboard title area.

**Status Indicators**: Custom icon set using outlined style in teal primary with warm accent fills for different operational states.

**No large hero image required** - focus remains on operational dashboard efficiency with sophisticated color treatment enhancing rather than overwhelming the interface.

This refined approach maintains MetrOps' critical operational focus while introducing visual sophistication through the warm, professional color palette that reduces eye strain during long operational shifts.