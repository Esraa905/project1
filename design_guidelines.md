# Design Guidelines: Blood Pressure & Wellness Management Dashboard

## Design Approach

**Selected Framework**: Material Design with health-focused adaptations
**Rationale**: Material Design provides robust data visualization patterns, clear hierarchy for information-dense interfaces, and established accessibility standards critical for health applications. We'll soften its industrial feel with wellness-oriented spacing and softer component treatments.

**Key Design Principles**:
- **Trust Through Clarity**: Clean, unambiguous data presentation builds user confidence
- **Calm Professionalism**: Reduce visual noise to create a stress-free environment
- **Scannable Hierarchy**: Users should quickly locate critical health information
- **Progressive Disclosure**: Show essential data upfront, detailed views on demand

---

## Typography System

**Font Stack**: 
- Primary: Inter (via Google Fonts) - excellent readability for data-heavy interfaces
- Monospace: JetBrains Mono - for numerical health data (BP readings, medication doses)

**Type Scale**:
- Hero/Dashboard Title: text-4xl font-bold (36px)
- Section Headers: text-2xl font-semibold (24px)
- Card Titles: text-lg font-semibold (18px)
- Body Text: text-base font-normal (16px)
- Data Labels: text-sm font-medium (14px)
- Metadata/Timestamps: text-xs font-normal (12px)
- Health Metrics (BP readings): text-3xl font-mono font-bold

---

## Layout & Spacing System

**Core Spacing Units**: Tailwind units of 2, 4, 6, and 8 for consistency
- Component padding: p-4, p-6, p-8
- Section gaps: gap-4, gap-6, gap-8
- Margins: m-4, m-6, m-8
- Card spacing: p-6 internally, mb-6 between cards

**Grid System**:
- Dashboard: 12-column grid (grid-cols-12)
- Desktop: 3-column metric cards (lg:grid-cols-3), 2-column for detailed views (lg:grid-cols-2)
- Tablet: 2-column (md:grid-cols-2)
- Mobile: Single column stack (grid-cols-1)

**Container Strategy**:
- Main container: max-w-7xl mx-auto px-4
- Card max-widths: Let grid handle sizing
- Content sections: py-8 spacing between major sections

---

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed header with app logo/name (left), primary navigation links (center), user profile/notifications (right)
- Height: h-16
- Navigation items: flex gap-8, hover states for interactivity
- Mobile: Hamburger menu with slide-out drawer

**Sidebar (Desktop Dashboard)**:
- Fixed left sidebar: w-64
- Quick access to: Dashboard, Medications, BP Logs, Stress Tracker, Routines, Settings
- Active state indicators for current section
- Collapsible on tablet: transforms to bottom navigation bar

### Dashboard Cards
**Metric Summary Cards**:
- Rounded corners: rounded-xl
- Subtle shadow: shadow-md
- Padding: p-6
- Structure: Large metric value (top), trend indicator, timestamp (bottom)
- Grid layout: 3-column on desktop, stack on mobile

**Chart/Graph Cards**:
- Larger cards: min-h-80
- Use Chart.js or Recharts for data visualization
- Line graphs for BP trends over time with gridlines
- Bar charts for medication adherence weekly view
- Padding: p-8 for breathing room around visualizations

### Data Entry Forms
**Medication Tracker Form**:
- Input fields with floating labels
- Time picker for dosage schedules
- Checkbox for "taken today" with timestamp
- Submit button: Full width on mobile, inline on desktop

**BP Logger**:
- Two-number input (systolic/diastolic) with clear labels
- Date/time selector (defaults to now)
- Optional notes textarea: rows-3
- Visual feedback on submission

**Stress Level Tracker**:
- 1-10 scale with visual emoji/icon indicators
- Quick-tap buttons instead of slider for accessibility
- Optional mood journal: expandable textarea

### Interactive Elements
**Buttons**:
- Primary CTA: px-6 py-3 rounded-lg font-semibold
- Secondary: px-4 py-2 rounded-md font-medium
- Icon buttons: p-2 rounded-full (for quick actions)
- Pill-style tags for medication categories: px-3 py-1 rounded-full text-sm

**Notifications/Reminders**:
- Toast notifications: fixed top-4 right-4, slide-in animation
- Reminder cards with dismiss/snooze actions
- Badge counters on navigation items

**Progress Indicators**:
- Medication adherence: Circular progress rings
- Weekly routine completion: Horizontal progress bars with percentage labels
- Streak counters with flame/star icons

### Data Visualization
**Blood Pressure Graph**:
- Line chart with dual Y-axis (systolic/diastolic)
- Reference lines for normal ranges (dotted)
- Hover tooltips showing exact readings and timestamps
- Time range selector: buttons for 7D, 30D, 90D, All

**Calendar View (Routine Planner)**:
- Week grid with time blocks
- Drag-and-drop for scheduling (if feasible)
- Visual density: Compact on mobile, spacious on desktop
- Activity categories with distinct visual treatments

---

## Images & Media

**Hero Section**: 
- Large hero image depicting calm, wellness-focused lifestyle (person meditating, peaceful workspace, healthy meal prep)
- Overlay treatment with semi-transparent gradient for text readability
- Hero CTA buttons with backdrop-blur-sm background
- Height: min-h-96 on desktop, min-h-64 on mobile

**Dashboard Icons**:
- Use Heroicons (outline style) via CDN for consistency
- Icons for: medication bottle, heart rate, calendar, stress/meditation, home
- Size: w-6 h-6 for inline, w-12 h-12 for feature cards

**Placeholder Elements**:
- Empty state illustrations for first-time users: <!-- CUSTOM ILLUSTRATION: Person setting up health routine -->
- Avatar placeholders: rounded-full w-10 h-10

---

## Accessibility & Interactions

- Maintain WCAG AA contrast ratios for all text
- Focus states: ring-2 ring-offset-2 for keyboard navigation
- ARIA labels for icon-only buttons
- Form validation with clear error messages below inputs
- Loading states: skeleton screens for data fetching
- Animations: Minimal, purposeful transitions (200-300ms duration)
  - Card hover: subtle lift (translate-y-1)
  - Page transitions: fade-in for content sections
  - No parallax or complex scroll effects

---

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px - Single column, bottom navigation
- Tablet: 768px - 1024px - Two-column grids, condensed sidebar
- Desktop: > 1024px - Full multi-column dashboard, fixed sidebar

**Mobile Optimizations**:
- Larger touch targets: min-h-12 for buttons
- Bottom sheet modals instead of centered dialogs
- Swipe gestures for calendar navigation
- Sticky header with key metrics always visible