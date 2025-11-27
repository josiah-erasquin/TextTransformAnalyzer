# Design Guidelines: Text Analysis Web Application

## Design Approach

**System**: Material Design with inspiration from Linear and Notion for modern utility tools
**Rationale**: This is a utility-focused, information-dense application requiring efficient data presentation, clear visual hierarchy, and functional aesthetics over decorative elements.

## Layout Architecture

### Application Structure
**Single-Page Dashboard Layout**
- Header with app title and quick actions (clear all, export data)
- Main content area divided into distinct analysis zones
- Left panel: Text input and transformation controls (40% width)
- Right panel: Analysis results and visualizations (60% width)
- Responsive: Stack vertically on mobile/tablet

### Spacing System
Use Tailwind units: **2, 4, 6, 8, 12, 16** for consistent rhythm
- Section padding: `p-8` on desktop, `p-6` on tablet, `p-4` on mobile
- Card gaps: `gap-6` between major sections
- Element spacing: `space-y-4` for vertical stacks
- Component margins: `mb-8` between major blocks

## Typography Hierarchy

**Font Stack**: 
- Primary: Inter or Work Sans (Google Fonts)
- Monospace: JetBrains Mono (for text previews)

**Scale**:
- App Header: `text-2xl font-bold`
- Section Titles: `text-lg font-semibold`
- Body Text: `text-base font-normal`
- Labels/Captions: `text-sm font-medium`
- Data/Counts: `text-xs font-mono`

## Component Library

### 1. Text Input Zone
- Large textarea with border and focus states
- Character counter at bottom-right: `text-sm`
- Minimum height: `h-64` on desktop
- Rounded corners: `rounded-lg`

### 2. Action Button Grid
**Case Conversion Buttons**
- 5 buttons in responsive grid: `grid-cols-2 md:grid-cols-5 gap-3`
- Button size: `px-4 py-2.5 text-sm font-medium rounded-md`
- Include visual feedback on active state
- Display active transformation state

**Special Character Removal**
- Toggle switch with label
- Before/after text comparison panels when active
- Side-by-side layout: `grid-cols-1 md:grid-cols-2 gap-4`

### 3. Word Frequency List
**Design**: 
- Scrollable container: `max-h-96 overflow-y-auto`
- Each word entry as a card/row with:
  - Word text (left-aligned, `font-medium`)
  - Frequency count (right-aligned, `font-mono text-sm`)
  - Horizontal progress bar showing relative frequency (`h-1.5`)
- Alternating row treatment for readability
- Top 50 words displayed

### 4. Word Cloud Visualization
**Container**:
- Fixed aspect ratio card: `aspect-video` or `h-96`
- Rounded border: `rounded-lg border-2`
- Centered content with padding: `p-8`
- Use D3.js or WordCloud library via CDN
- Words sized proportionally (12px-72px range)
- Interactive hover states showing exact counts

### 5. N-gram Phrase Detector
**Tabbed Interface**:
- Tabs for Bigrams, Trigrams, 4-grams, 5-grams
- Tab design: `px-6 py-3 text-sm font-medium border-b-2`
- Active tab gets emphasized border
- Each phrase list shows:
  - Phrase text (quoted, `font-medium`)
  - Frequency badge (pill-shaped, `px-3 py-1 rounded-full text-xs`)
  - Rank number (subtle, `text-xs`)
- Display top 20 per category
- Scrollable: `max-h-80 overflow-y-auto`

### 6. Header Component
- Fixed or sticky: `sticky top-0 z-10`
- Container: `py-4 px-8 border-b`
- Left: App title with icon (<!-- CUSTOM ICON: text analysis -->)
- Right: Quick actions (Copy Results, Clear All buttons)
- Buttons: `px-4 py-2 text-sm rounded-md`

### 7. Cards/Sections
All analysis sections wrapped in cards:
- Border and subtle shadow
- Padding: `p-6`
- Border radius: `rounded-xl`
- Section header with title and optional description
- Clear visual separation: `space-y-6`

## Interaction Patterns

### Data States
- **Empty State**: Friendly message with icon prompting user to paste text
- **Loading State**: Skeleton loaders for frequency list and word cloud during processing
- **Error State**: Inline error messages with helpful guidance

### Copy Functionality
- Copy buttons next to each result section
- Toast notifications on successful copy
- Icon-only buttons: `p-2 rounded-md` with <!-- ICON: clipboard -->

### Real-time Processing
- Debounce text input (300ms) before triggering analysis
- Visual loading indicators on active processing
- Disable buttons during processing

## Icons
**Library**: Heroicons via CDN (outline style)
- Use for: clipboard, trash, download, chart-bar, document-text
- Size: `w-5 h-5` for buttons, `w-6 h-6` for headers

## Responsive Behavior

**Desktop (lg:)**: Two-panel layout with full features visible
**Tablet (md:)**: Stacked panels, condensed button grids
**Mobile (base)**: Single column, collapsible sections with accordions for n-grams

## Accessibility
- All interactive elements keyboard navigable
- Focus visible states on all controls
- Semantic HTML: `<main>`, `<section>`, `<article>` for structure
- ARIA labels for icon-only buttons
- Color-independent visual indicators (don't rely on color alone)