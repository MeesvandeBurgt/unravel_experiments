# Unravel Portal: Complete UI Specification & Design System

## Design Philosophy & Aesthetic Intent

The Unravel Portal represents a research-grade web application designed to feel **"magical but not AI-magic"**—effortless and intelligent without appearing as a sci-fi chatbot. The interface exists to communicate trust, legibility, and user control at every step. This is a professional tool for researchers and study designers who require precision, clarity, and confidence in their work.

### Emotional Qualities

The interface should evoke:
- **Calmness**: Through generous whitespace, muted color palettes, and restrained motion
- **Clarity**: Via strong typographic hierarchy, explicit labeling, and unambiguous visual language
- **Confidence**: Through consistent patterns, predictable behaviors, and clear feedback
- **Precision**: In alignment, spacing, color choices, and micro-interactions
- **Trust**: By maintaining transparency about system state and user control

### What This Interface Is Not

To maintain alignment with the core philosophy, this interface deliberately avoids:
- **Playful or whimsical design**: No playful illustrations, cheerful colors, or casual tone
- **Decorative excess**: Ornamentation only where it serves functional purpose
- **Heavy animation**: No bouncing, spinning (except loading states), or attention-seeking motion
- **High contrast shock**: No jarring color combinations or aggressive visual emphasis
- **Ambiguity**: Every element has a clear purpose and expected behavior
- **Novelty for novelty's sake**: Familiar patterns over innovative-but-confusing solutions

This restraint ensures the interface remains professional, timeless, and focused on the user's research goals rather than the interface itself.

---

## Color System

The color palette is deliberately restrained, favoring neutrals with sparing use of warm accent colors for key moments and primary actions.

### Primary Colors

**Charcoal (Primary Text)**
- Hex: `#1F2933`
- Usage: Headings, primary body text, labels, primary UI elements
- Purpose: Maximum readability without harsh black; conveys professionalism

**Warm Orange (Primary Accent)**
- Hex: `#F24A1D`
- Hover state: `#E03E15` (darker, more saturated)
- Usage: Primary CTAs only, key moments, active states, critical UI emphasis
- Purpose: Draws attention to primary actions; used sparingly to maintain impact

### Secondary & Neutral Colors

**Medium Gray (Secondary Text)**
- Hex: `#6B7280`
- Usage: Secondary text, helper text, placeholder text, subtle UI elements
- Purpose: Establishes hierarchy below primary content; maintains legibility

**Light Gray (Borders & Dividers)**
- Border: `border-gray-200` / `rgba(0, 0, 0, 0.1)`
- Border hover: `border-gray-300`
- Usage: Card borders, dividers, input field borders
- Purpose: Subtle separation without visual weight

**Off-White to White (Backgrounds)**
- Gradient: `from-[#F6F7F8] to-white`
- Pure white: `#ffffff` for cards and elevated surfaces
- Gray backgrounds: `bg-gray-50` for recessed areas, disabled states
- Purpose: Creates subtle depth hierarchy; maintains calmness

### Semantic Colors

**Success Green**
- Background: `bg-green-50`
- Text: `text-green-700`
- Indicator: `bg-green-500`
- Usage: "Ready" status badges, completion states, affirmative indicators

**Warning/Info Yellow**
- Background: `bg-yellow-500` (indicators), `from-amber-50 to-orange-50` (large areas)
- Border: `border-amber-200`, `border-amber-300`
- Usage: Open questions, pending states, notes to team

**Information Blue**
- Background: `bg-blue-50`, `bg-blue-500`
- Text: `text-blue-700`, `text-blue-600`
- Usage: "Shared" status, informational indicators, neutral progress states

**Error/Destructive Red**
- Background: `bg-red-500`, `bg-red-100`
- Text: `text-red-600`
- Usage: End call button, error states, destructive actions

**Neutral Gray (Draft/Inactive)**
- Background: `bg-gray-100`
- Text: `text-gray-600`
- Usage: Draft status, inactive states

### Color Hierarchy Principles

1. **Background hierarchy**: Page background (gradient) → Card background (white) → Recessed areas (gray-50)
2. **Text hierarchy**: Primary (`#1F2933`) → Secondary (`#6B7280`) → Disabled/placeholder (lighter grays)
3. **Accent usage**: Orange reserved exclusively for primary CTAs and critical moments
4. **Semantic clarity**: Status colors used consistently (green = success, yellow = pending, blue = info, red = destructive)
5. **Contrast discipline**: Maintain WCAG AA contrast ratios minimum; prefer subtle differentiation over harsh contrast

### Gradients & Transparency

**Background Gradients**
- Page: `bg-gradient-to-br from-[#F6F7F8] to-white` (subtle, diagonal)
- Cards: `bg-gradient-to-br from-white to-gray-50` (very subtle, used for secondary cards)
- Orange accent areas: `bg-gradient-to-br from-[#F24A1D] to-[#FF6B45]` (avatars, emphasis)
- Warning areas: `bg-gradient-to-br from-amber-50 to-orange-50` (soft, warm)

**Overlays**
- Modal backdrop: `bg-black/20 backdrop-blur-sm` (20% black with backdrop blur)
- Sticky bars: `bg-white/95 backdrop-blur-sm` (95% white with subtle blur)

**Transparency Logic**
- Used to create depth without heavy shadows
- Backdrop blur for modern, premium feel
- Always maintain sufficient contrast for readability

---

## Typography System

Typography is the primary structural element of the interface, establishing hierarchy, guiding attention, and communicating information density.

### Font Stack

The application uses the system font stack for optimal performance and native feel:
- Default browser sans-serif stack (typically system UI fonts)
- Font smoothing: `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`

### Type Scale & Hierarchy

**Display/Hero (5xl)**
- Size: `text-5xl` (typically 48px)
- Weight: Default medium (inherited from globals)
- Line height: `leading-tight` (1.25)
- Usage: Empty states, major page headers
- Example: "Create your first agent"

**Page Heading (4xl)**
- Size: `text-4xl` (typically 36px)
- Weight: Medium
- Line height: 1.5 (default)
- Usage: Page titles, major section headers
- Example: "Review your agent", "Agents"

**Section Heading (3xl)**
- Size: `text-3xl` (typically 30px)
- Weight: Medium
- Line height: 1.5
- Usage: Modal titles, major content sections
- Example: "Create a new agent", "Creating your agent…"

**Subsection Heading (2xl)**
- Size: `text-2xl` (typically 24px)
- Weight: Medium
- Line height: 1.5
- Color: `#1F2933`
- Usage: Card titles, subsection headers
- Example: "What you told us", "Agent instructions"

**Card/Component Heading (xl)**
- Size: `text-xl` (typically 20px)
- Weight: Medium
- Line height: 1.5
- Usage: Component titles, list item titles
- Example: Agent names in lists, component headers

**Large Body (lg)**
- Size: `text-lg` (typically 18px)
- Weight: Normal (400)
- Line height: `leading-relaxed` (1.625)
- Usage: Emphasized body text, introductions, important descriptions

**Body Text (base)**
- Size: `text-base` (16px, root)
- Weight: Normal (400)
- Line height: 1.5 or `leading-relaxed` (1.625 for prose)
- Usage: Default body text, descriptions, input values

**Small Text (sm)**
- Size: `text-sm` (typically 14px)
- Weight: Normal (400)
- Line height: `leading-relaxed` for prose, default for labels
- Usage: Helper text, metadata, secondary information, small labels

**Extra Small (xs)**
- Size: `text-xs` (typically 12px)
- Usage: Microcopy, badges, tags
- Example: "RECOMMENDED", "Private · Only visible to the team"

### Font Weights

**Medium (500)**
- Applied to: Headings (h1-h4), labels, buttons
- Purpose: Establishes hierarchy and importance
- CSS variable: `--font-weight-medium: 500`

**Normal (400)**
- Applied to: Body text, descriptions, input values
- Purpose: Default reading weight; maximizes legibility
- CSS variable: `--font-weight-normal: 400`

### Typographic Principles

1. **Hierarchy through size and weight**: Rely on font size and weight (medium vs normal) rather than color for hierarchy
2. **Limited color variation**: Primary text (`#1F2933`) for emphasis, secondary (`#6B7280`) for de-emphasis
3. **Generous line height**: Use `leading-relaxed` (1.625) for prose to improve scanability
4. **Tabular numerals**: Use `tabular-nums` for time displays and numeric data
5. **Comfortable measure**: Constrain text width (max-w-2xl, max-w-5xl) for readability
6. **Consistent letter spacing**: Default tracking; no manual adjustments unless specified
7. **Case discipline**: Sentence case for most UI; ALL CAPS only for small badges/labels

---

## Layout & Spacing System

The layout system uses consistent spacing values, alignment rules, and a clear spatial hierarchy to create predictability and guide user attention.

### Grid & Container System

**Page Layout**
- Main container: `max-w-6xl mx-auto` (for list views with multiple cards)
- Detail container: `max-w-5xl mx-auto` (for review, detail pages)
- Narrow container: `max-w-2xl mx-auto` (for focused flows, modals, single-column content)
- Full-width: No max-width constraint; used for call studio multi-column layouts

**Application Shell**
- Sidebar: Fixed width `w-64` (256px)
- Top bar: Fixed height `h-16` (64px)
- Main content area: `flex-1` with padding `p-8` (32px)

**Grid Layouts**
- Agent cards: `grid gap-4` (16px gap, single column stacks)
- Multi-column forms: `grid md:grid-cols-2 gap-6` (24px gap on desktop)
- Card options: `grid md:grid-cols-2 gap-4` or `grid md:grid-cols-3 gap-4`
- Call studio: `grid lg:grid-cols-3 gap-6` (1/3 split: 2 columns main, 1 column sidebar)

### Spacing Scale

**Micro (4px base)**
- 1: 4px - Tight gaps within grouped elements
- 2: 8px - Close proximity (icon-text pairs)
- 3: 12px - Standard small gaps
- 4: 16px - Default card/component gaps

**Standard (24px base)**
- 6: 24px - Component padding, section spacing
- 8: 32px - Major section spacing, page padding

**Macro (48px+)**
- 12: 48px - Large vertical spacing between major sections
- 16: 64px - Top padding for centered content
- 24: 96px - Extra large vertical spacing for empty states

### Padding Patterns

**Cards & Containers**
- Standard card: `p-6` (24px all sides)
- Emphasized card: `p-8` (32px all sides)
- Large feature card: `p-10` or `p-12` (40-48px)
- Compact card/row: `p-4` (16px)

**Inputs & Buttons**
- Input fields: `px-4 py-3` (16px horizontal, 12px vertical)
- Standard button: `px-6 py-3` (24px horizontal, 12px vertical)
- Large button: `px-8 py-3` (32px horizontal, 12px vertical)
- Small button: `px-4 py-2` or `px-3 py-1.5` (16px/12px horizontal, 8px/6px vertical)
- Icon button: `p-2` or `p-4` (8px or 16px)

### Margin & Gap Patterns

**Vertical Rhythm**
- Between heading and description: `mb-2` to `mb-4` (8-16px)
- Between sections: `mb-6` to `mb-8` (24-32px)
- Between major sections: `mb-12` (48px)
- Empty state top spacing: `pt-16` to `pt-24` (64-96px)

**Horizontal Gaps**
- Icon-text pairs: `gap-2` (8px)
- Button groups: `gap-3` or `gap-4` (12-16px)
- Form columns: `gap-6` (24px)

### Alignment Rules

**Horizontal Alignment**
- Primary content: Centered with max-width containers (`mx-auto`)
- Within cards: Left-aligned text, flex justify-between for opposing elements
- Button groups: Flex with gap, justify-end or justify-between as needed

**Vertical Alignment**
- Icon-text pairs: `items-center` for inline elements
- Card headers: `items-start` to align tops with multi-line content
- Flex containers: `items-center` for single-line, `items-start` for variable-height content

### Whitespace Philosophy

1. **Generous breathing room**: Prefer more space over cramped layouts
2. **Consistent rhythms**: Use spacing scale values; avoid arbitrary pixel values
3. **Proximity grouping**: Related elements closer together; unrelated elements farther apart
4. **Negative space as UI**: Whitespace guides attention and creates visual hierarchy
5. **Edge padding discipline**: Maintain consistent page/container padding across screens

---

## Core UI Components

Each component has a defined structure, appearance, and behavioral pattern across states.

### Buttons

**Primary Button**
- Style: `bg-[#F24A1D] text-white rounded-lg hover:bg-[#E03E15] transition-colors`
- Padding: `px-6 py-3` (standard) or `px-8 py-3` (large)
- Font: Medium weight, base size
- Icon: Optional, placed left with `gap-2`
- States:
  - Default: Orange background, white text
  - Hover: Darker orange (`#E03E15`)
  - Active: Same as hover (no additional state defined)
  - Disabled: `opacity-50`, `pointer-events-none`
  - Focus: Ring (if using shadcn button component)
- Usage: Primary actions only (Create agent, Save agent, Start call, etc.)

**Secondary Button (Outlined)**
- Style: `border border-gray-300 text-[#1F2933] rounded-lg hover:bg-gray-50 transition-colors`
- Padding: Same as primary
- Font: Medium weight, base size
- States:
  - Default: Gray border, dark text, transparent background
  - Hover: Light gray background
  - Active: Same as hover
  - Disabled: `opacity-50`
- Usage: Secondary actions (Cancel, Continue call, Save as draft)

**Ghost/Tertiary Button**
- Style: `text-[#1F2933] hover:bg-gray-100 rounded-lg transition-colors`
- Padding: `px-4 py-2` (smaller than primary/secondary)
- Font: Medium weight, base size
- States:
  - Default: Text only, no background
  - Hover: Light gray background
- Usage: Tertiary actions (Open, Edit), low-emphasis actions

**Icon Button**
- Style: `p-2 text-[#6B7280] hover:bg-gray-100 rounded-lg transition-colors`
- Size: `w-4 h-4` or `w-5 h-5` icons
- States:
  - Default: Gray text, no background
  - Hover: Light gray background
- Usage: Help icon, close modals, quick actions

**Destructive Button**
- Style: `bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors`
- Padding: `p-4` (circular, icon-only typically)
- Usage: End call, delete actions

**Special Buttons**
- Circular avatar buttons: `rounded-full` with solid background
- Badge buttons: `px-3 py-1 bg-white border rounded-lg` (quick-fill suggestions)

### Input Fields

**Text Input**
- Style: `w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F24A1D] focus:border-transparent`
- Font: Normal weight, base size
- States:
  - Default: Gray border
  - Focus: Orange ring (2px), border becomes transparent
  - Error: `border-red-300`, `focus:ring-red-500` (inferred)
  - Disabled: `bg-gray-50`, `text-gray-400` (inferred)
  - Read-only: `bg-gray-50 text-[#6B7280]`
- Placeholder: `text-[#6B7280]` (secondary gray)

**Textarea**
- Style: Same as text input
- Additional: `resize-none` (fixed height), `rows={4}` or `rows={6}`
- Usage: Notes, messages, multi-line content

**Select Dropdown**
- Style: Same as text input
- Native select element styled with border, padding, focus states

**Checkbox (Custom)**
- Size: `w-5 h-5`
- Style: `rounded border-2 border-gray-300` (unchecked)
- Checked: `bg-[#F24A1D] border-[#F24A1D]` with white checkmark icon
- Usage: Checklists, multi-select options

### Cards & Containers

**Standard Card**
- Style: `bg-white rounded-xl border border-gray-200 p-6`
- Shadow: None (relies on border for definition)
- Hover: `hover:border-gray-300` (optional, for interactive cards)
- Usage: Agent cards, content sections

**Emphasized Card**
- Style: `bg-white rounded-2xl border border-gray-200 p-8` or `p-10`
- Border radius: `rounded-2xl` (larger radius)
- Padding: `p-8` to `p-12` (more generous)
- Usage: Modal content, featured content areas, setup screens

**Interactive Card (Selectable)**
- Style: `bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-xl p-8 hover:border-[#F24A1D]`
- Hover: Border becomes orange
- Additional: Hover arrow indicator in top-right (`opacity-0 group-hover:opacity-100`)
- Usage: Create agent options, multi-choice selections

**Status/Info Card**
- Style: `bg-gray-50 rounded-xl p-4`
- Usage: Info cards (duration, flexibility, review), recessed content areas

**Warning/Note Card**
- Style: `bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200 p-8`
- Icon container: `w-10 h-10 bg-white rounded-lg`
- Usage: Private notes, team communications, warnings

### Status Indicators & Badges

**Status Badge**
- Style: `px-3 py-1 rounded-full text-sm`
- Variants:
  - Ready: `bg-green-50 text-green-700`
  - Shared: `bg-blue-50 text-blue-700`
  - Draft: `bg-gray-100 text-gray-600`
- Placement: Inline with headings, `gap-3`

**Pill Badge (All Caps)**
- Style: `px-3 py-1 bg-[#FFF4F0] text-[#F24A1D] text-xs rounded-full`
- Text: ALL CAPS (e.g., "RECOMMENDED")
- Usage: Feature callouts, emphasis labels

**Large Pill Badge**
- Style: `px-4 py-1.5 bg-[#FFF4F0] text-[#F24A1D] rounded-full text-sm`
- Text: ALL CAPS
- Usage: Empty state header badges

**Dot Indicator**
- Size: `w-2 h-2`
- Shape: `rounded-full`
- Colors: `bg-green-500` (captured), `bg-yellow-500` (pending), `bg-blue-500` (next), `bg-red-500` (recording)
- Usage: Live status indicators, progress markers

### Navigation Elements

**Sidebar Navigation**
- Background: `bg-white/50 backdrop-blur-sm`
- Border: `border-r border-gray-200`
- Width: `w-64`
- Padding: `p-6`

**Nav Item (Inactive)**
- Style: `flex items-center gap-3 px-4 py-3 rounded-lg text-[#6B7280] hover:bg-gray-100 transition-colors`
- Icon: `w-5 h-5`

**Nav Item (Active)**
- Style: `bg-[#1F2933] text-white` (overrides gray text)
- Icon: White

**Top Bar**
- Style: `h-16 border-b border-gray-200 bg-white/50 backdrop-blur-sm px-8`
- Layout: `flex items-center justify-between`

**Tabs**
- Container: `border-b border-gray-200`
- Tab button: `pb-4 px-1 border-b-2 transition-colors capitalize`
- Active: `border-[#F24A1D] text-[#1F2933]`
- Inactive: `border-transparent text-[#6B7280] hover:text-[#1F2933]`

### Modals & Overlays

**Modal Backdrop**
- Style: `fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4`

**Modal Content**
- Style: `bg-white rounded-2xl max-w-3xl w-full p-8 relative`
- Close button: Absolute positioned `top-6 right-6`
- Heading: `text-3xl mb-3`
- Description: `text-[#6B7280] mb-8`

**Sticky Action Bar**
- Style: `fixed bottom-0 left-64 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 p-6`
- Container: Max-width matched to page content
- Layout: `flex items-center justify-between`

### Progress & Loading States

**Spinner (Icon)**
- Component: `Loader2` from lucide-react
- Style: `animate-spin`
- Colors: `text-[#F24A1D]` (primary) or `text-white` (on colored backgrounds)
- Sizes: `w-4 h-4` (inline), `w-8 h-8` (standalone)

**Progress Steps**
- Container: `space-y-4`
- Step item: `flex items-center gap-4 p-4 rounded-xl`
- Background: Active/complete `bg-gray-50`, inactive `bg-white`
- Icon circle:
  - Complete: `bg-green-500` with check icon
  - Active: `bg-[#F24A1D]` with spinner
  - Pending: `bg-gray-200` with step number
- Text: Active/complete `text-[#1F2933]`, pending `text-[#6B7280]`

**Live Indicators**
- Recording dot: `w-2 h-2 bg-red-500 fill-red-500 rounded-full`
- Timer: `tabular-nums` with dot indicator in `bg-gray-50 rounded-full px-4 py-2`

### List Patterns

**Bulleted List (Custom)**
- Container: `space-y-2`
- Item: `flex items-start gap-2`
- Bullet: `text-[#F24A1D] mt-1` (orange, custom character or `•`)
- Text: `text-[#6B7280]`

**Side Panel List (Bordered)**
- Container: `space-y-2`
- Item: `text-sm text-[#6B7280] leading-relaxed pl-3 border-l-2 border-{color}-200`
- Border colors: `border-green-200` (captured), `border-yellow-200` (open), `border-blue-200` (next)

### Icons

**Icon Library**
- Source: `lucide-react`
- Default size: `w-5 h-5` (20px) for buttons and nav
- Small size: `w-4 h-4` (16px) for inline text icons
- Large size: `w-6 h-6` (24px) for emphasized actions or card headers
- Hero size: `w-8 h-8` or larger for empty states, loading screens

**Icon Colors**
- Primary: `text-[#1F2933]` (dark, for primary actions)
- Secondary: `text-[#6B7280]` (gray, for secondary actions)
- Accent: `text-[#F24A1D]` (orange, for primary CTAs, emphasis)
- Status-specific: `text-green-500`, `text-red-500`, etc.

---

## Interaction & Feedback Principles

The interface provides feedback through subtle, purposeful interactions that build confidence without distraction.

### Hover States

**Philosophy**: Hover states should be immediate, subtle, and predictable. Use background color changes rather than dramatic transformations.

**Patterns**:
- Buttons: Background color darkens or appears (ghost → gray-100, orange → darker orange)
- Cards: Border color intensifies (gray-200 → gray-300, gray-200 → orange for interactive cards)
- Icons/text links: Color shifts from secondary to primary gray
- Transition: `transition-colors` (smooth color transitions, fast)

### Focus States

**Philosophy**: Focus states must be clearly visible for accessibility, using a consistent ring pattern.

**Pattern**:
- Ring: `focus:outline-none focus:ring-2 focus:ring-[#F24A1D] focus:border-transparent`
- Color: Orange ring matches primary accent
- Width: 2px
- Application: Input fields, custom interactive elements

**Keyboard Navigation**:
- Tab order follows logical reading flow
- Focus visible on all interactive elements
- Enter/Space activate buttons and selections

### Active States

**Philosophy**: Active states (during click/tap) typically match hover states. No additional heavy feedback unless contextually appropriate.

**Patterns**:
- Buttons: Same as hover (no additional active state)
- Toggle states: Immediate visual change to indicate new state

### Loading States

**Philosophy**: Loading should communicate progress transparently. Use spinners for indeterminate waits, progress steps for multi-stage processes.

**Patterns**:
- Inline spinner: `Loader2` with `animate-spin`, sized appropriately
- Loading screen: Centered content with spinner icon, heading, description
- Progress steps: Visual list with icons showing complete/active/pending states
- Button loading: Replace text with spinner (not implemented in current code, but recommended)

**Timing**:
- Instant feedback: < 100ms (no loading state needed)
- Short wait: 100ms - 1s (inline spinner)
- Long wait: > 1s (dedicated loading screen with progress indicators)

### Disabled States

**Philosophy**: Disabled elements should be visually de-emphasized but still recognizable.

**Pattern**:
- Opacity: `opacity-50`
- Pointer events: `pointer-events-none`
- Application: Buttons that cannot be activated, form fields that are locked

### Transitions & Motion

**Philosophy**: Motion should be purposeful, fast, and subtle. Use transitions to smooth state changes, not to draw attention.

**Transition Properties**:
- Colors: `transition-colors` (background, text, border)
- All properties: `transition-all` (when multiple properties change)
- Opacity: `transition-opacity` (for appearing/disappearing elements)

**Speed**:
- Default: Fast (Tailwind default, ~150ms)
- No slow, bouncy, or elastic transitions
- No entrance/exit animations except for modals (fade + blur)

**Special Animations**:
- Pulse: `animate-pulse` for audio waveform indicators (call studio)
- Spin: `animate-spin` for loading spinners only
- Stagger delays: `animationDelay` for waveform bars (CSS `style` attribute)

### Feedback Patterns

**Success Feedback**:
- Toast/notification (not shown in code, but standard pattern)
- Check icon replaces spinner in progress steps
- "Copied" state: Button changes to green with check icon temporarily

**Error Feedback**:
- Red border on input fields (inferred)
- Error message below field (inferred pattern)
- Modal confirmation for destructive actions (e.g., "End setup call?")

**Confirmations**:
- Modal dialogs for high-stakes actions
- Clear description of consequences
- Primary CTA for destructive action (e.g., "End & generate agent")
- Secondary CTA to cancel ("Continue call")

---

## Information Hierarchy & Composition

How information is structured, layered, and prioritized across the interface.

### Page Hierarchy

**Level 1: Page Title**
- Size: `text-4xl` or `text-5xl`
- Color: `#1F2933`
- Placement: Top of content area
- Accompaniment: Optional description in `text-[#6B7280]`

**Level 2: Section Heading**
- Size: `text-2xl` to `text-3xl`
- Color: `#1F2933`
- Placement: Above major content sections, inside cards
- Spacing: `mb-6` below heading

**Level 3: Subsection/Component Heading**
- Size: `text-xl` or heading tags with default styles
- Color: `#1F2933`
- Placement: Within cards, list items, component headers

**Level 4: Labels & Small Headings**
- Size: `text-base` (inherits label styles with medium weight)
- Color: `#1F2933`
- Placement: Form labels, metadata labels

**Level 5: Body Text & Descriptions**
- Size: `text-base` or `text-lg`
- Color: `#6B7280` (secondary)
- Weight: Normal
- Placement: Descriptions, explanatory text

**Level 6: Helper Text & Metadata**
- Size: `text-sm`
- Color: `#6B7280`
- Placement: Below inputs, timestamps, secondary information

### Visual Weight Distribution

**Primary Actions**:
- Largest visual weight: Primary orange button
- Placement: Top-right of pages, bottom-right of modals, center of empty states
- Isolation: Sufficient whitespace around CTAs

**Secondary Actions**:
- Medium weight: Outlined buttons, ghost buttons
- Placement: Adjacent to primary actions with clear spacing
- Hierarchy: Visually subordinate to primary

**Tertiary Actions**:
- Minimal weight: Text links, icon buttons
- Placement: Inline with content, secondary locations
- Color: Gray text that darkens on hover

### Content Density

**Sparse (Empty States, Intros)**
- Wide containers: `max-w-2xl`
- Generous vertical spacing: `pt-16` to `pt-24`
- Centered alignment
- Large text sizes: `text-5xl` headings, `text-lg` descriptions

**Moderate (Review, Detail Pages)**
- Standard containers: `max-w-5xl`
- Balanced spacing: `space-y-6` between sections
- Left-aligned with clear hierarchy

**Dense (Lists, Tables)**
- Cards with consistent padding: `p-6`
- Smaller gaps: `gap-4`
- Compact text: `text-base` with normal line heights
- Efficient use of horizontal space: flex layouts with `justify-between`

### Progressive Disclosure

**Philosophy**: Show essential information first; reveal details on interaction.

**Patterns**:
- Tabs: Separate overview, instructions, sharing into distinct views
- Expandable sections: Headers with expand/collapse (not heavily used in current code)
- Modal flows: Multi-step modals where user selects option, then sees details
- Hover reveals: Action buttons appear on card hover

### Attention Direction

**How the interface guides the eye**:
1. **Orange accent**: Draws immediate attention to primary CTAs
2. **Size hierarchy**: Larger headings catch the eye first
3. **Color contrast**: Dark text on light backgrounds for primary content
4. **Whitespace**: Isolation creates focus
5. **Left-to-right, top-to-bottom**: Standard reading flow
6. **Proximity**: Related elements grouped together

---

## Scalable System & Extension Guidelines

This specification is designed to enable consistent expansion of the Unravel Portal beyond the current screens.

### System Thinking

**Reusable Patterns Over One-Offs**:
- Before creating a new component style, check if an existing pattern can be adapted
- Document new patterns that emerge as candidates for reuse
- Prefer composition of existing components over custom designs

**Disciplined Variation**:
- Variations should serve functional purpose (e.g., primary vs secondary buttons)
- Avoid stylistic variations that don't communicate hierarchy or state
- Maintain consistency in border radius, spacing values, color usage

### Extending the Color Palette

If new semantic colors are needed:
1. Follow the established pattern: light background (50), medium text (600-700), saturated indicator (500)
2. Maintain accessibility: WCAG AA contrast minimum
3. Reserve high-saturation colors for accents and status, not large areas
4. Document usage rules clearly

### Adding New Components

When creating new UI components:
1. **Check shadcn/ui library first**: Leverage pre-built accessible components
2. **Match existing patterns**: Border radius (`rounded-lg`, `rounded-xl`), padding scale, transitions
3. **Define all states**: Default, hover, active, focus, disabled, loading, error
4. **Test accessibility**: Keyboard navigation, screen reader compatibility, color contrast
5. **Document usage**: When to use this component vs alternatives

### Typography Extensions

If new text sizes are needed:
1. Use Tailwind's default scale: `text-xs`, `text-sm`, `text-base`, `text-lg`, etc.
2. Maintain medium weight for headings/labels, normal for body
3. Define clear use cases for each size
4. Avoid arbitrary font sizes outside the scale

### Layout Patterns for New Screens

**Dashboard-style screens**:
- Grid of cards with `gap-4` or `gap-6`
- Max-width containers for content focus
- Top-right primary action button

**Form-heavy screens**:
- Single-column or two-column grid (`md:grid-cols-2`)
- Grouped sections with headings
- Sticky action bar at bottom if form is long

**Detail/Review screens**:
- Max-width `max-w-5xl` for comfortable reading
- Card-based sections with clear headings
- Tabs for separating concerns

**Empty states**:
- Centered content with `max-w-2xl mx-auto pt-24`
- Large heading, supporting text, primary CTA
- Optional badge or illustration

### Responsive Behavior

**Mobile Considerations** (not heavily implemented in current code, but guidelines):
- Single-column layouts: Drop `md:grid-cols-2` to single column
- Reduce padding: `p-6` becomes `p-4` on mobile
- Stack button groups vertically
- Collapsible sidebar: Off-canvas drawer pattern
- Touch-friendly targets: Minimum 44px tap targets

**Tablet Considerations**:
- Maintain two-column grids where appropriate
- Adjust container max-widths for narrower viewports

### Accessibility as Foundation

**Non-Negotiable Standards**:
- Color contrast: WCAG AA minimum (4.5:1 for body text, 3:1 for large text)
- Focus indicators: Visible on all interactive elements
- Keyboard navigation: Full functionality without mouse
- Semantic HTML: Proper headings hierarchy, landmarks, labels
- ARIA where needed: For custom components, live regions for dynamic content

**Testing Checklist**:
- Tab through entire interface
- Use screen reader (VoiceOver, NVDA)
- Check contrast ratios with tools
- Test with keyboard only

### Design Tokens for Future Tooling

Key values to extract into design tokens (CSS variables already established):
- Color palette: All hex values, semantic mappings
- Spacing scale: 4px base, all values documented
- Border radius: `--radius: 0.625rem` (10px) with sm/md/lg/xl variants
- Typography scale: Sizes, weights, line heights
- Transitions: Duration, easing (currently default Tailwind)

### Collaboration Between Design & Engineering

**For Designers**:
- Design within the system; propose extensions thoughtfully
- Annotate designs with specific color codes, spacing values, component names
- Consider all interactive states in mockups

**For Engineers**:
- Resist arbitrary deviations from spec
- Flag ambiguities or missing states in designs
- Contribute patterns back to the specification

**For Both**:
- Regularly review consistency across the portal
- Update this specification as new patterns emerge
- Maintain a shared component library (Storybook, Figma components, etc.)

---

## Conclusion

This UI specification defines the complete visual and interaction language of the Unravel Portal. It is a living document that should evolve as the product grows, but always with intentionality and system thinking. The design philosophy—calm, clear, confident, precise, trustworthy—should guide every decision, from pixel-level spacing to high-level feature design.

By adhering to these principles, the Unravel Portal will maintain its premium, research-grade aesthetic while remaining accessible, usable, and scalable. Future screens should feel like natural extensions of the existing interface, not disconnected additions. Discipline, consistency, and restraint are the foundations of this design system.

**This is "magical but not AI-magic"**: effortless to use, intelligent in behavior, human in feeling.
