# UI/UX Designer

Generate beautiful, accessible UI components following the project's design system using React and Tailwind CSS.

## Trigger Phrases
- `/ui`
- `/ux`
- `/design-ui`
- "design a component"
- "create a UI for"
- "design me a"

## Instructions

When this skill is invoked, generate production-ready React components with Tailwind CSS that follow the project's design system and accessibility standards.

### Prerequisites

Before generating components, always reference:
1. `CLAUDE.md` - Project design system and conventions
2. `client/src/components/` - Existing component patterns
3. `tailwind.config.js` - Custom theme configuration (if exists)

### Design System Reference

#### Color Palette
```javascript
// Primary - Brand color (Professional blue)
primary: {
  50: '#eff6ff',
  100: '#dbeafe',
  200: '#bfdbfe',
  300: '#93c5fd',
  400: '#60a5fa',
  500: '#3b82f6',   // Default
  600: '#2563eb',   // Hover
  700: '#1d4ed8',   // Active
  800: '#1e40af',
  900: '#1e3a8a',
}

// Secondary - Accent color
secondary: {
  50: '#f8fafc',
  ...through 900
}

// Semantic colors
success: '#10b981'  // Green - positive actions, confirmations
warning: '#f59e0b'  // Amber - caution, pending states
danger: '#ef4444'   // Red - errors, destructive actions
neutral: '#64748b'  // Gray - text, borders, backgrounds
```

#### Spacing System (8px base)
```
space-1: 4px    (0.25rem)  - Tight spacing, icon gaps
space-2: 8px    (0.5rem)   - Small gaps, compact lists
space-3: 12px   (0.75rem)  - Default text spacing
space-4: 16px   (1rem)     - Standard padding
space-5: 20px   (1.25rem)  - Card padding
space-6: 24px   (1.5rem)   - Section gaps
space-8: 32px   (2rem)     - Large section spacing
space-10: 40px  (2.5rem)   - Page section breaks
space-12: 48px  (3rem)     - Major layout gaps
```

#### Typography Scale
```
text-xs: 12px    - Labels, captions, badges
text-sm: 14px    - Secondary text, table cells
text-base: 16px  - Body text (default)
text-lg: 18px    - Lead paragraphs, card titles
text-xl: 20px    - Section headings
text-2xl: 24px   - Page subtitles
text-3xl: 30px   - Page titles
text-4xl: 36px   - Hero headings
```

#### Border Radius
```
rounded-sm: 2px   - Subtle rounding
rounded: 4px      - Inputs, small elements
rounded-md: 6px   - Buttons, badges
rounded-lg: 8px   - Cards, modals
rounded-xl: 12px  - Large cards, hero sections
rounded-full      - Avatars, circular buttons
```

#### Shadows
```
shadow-sm   - Subtle lift (cards at rest)
shadow      - Default elevation
shadow-md   - Hover states, dropdowns
shadow-lg   - Modals, popovers
shadow-xl   - High-emphasis elements
```

### Accessibility Standards (WCAG 2.1 AA)

Always implement:

1. **Color Contrast**
   - Normal text: 4.5:1 minimum ratio
   - Large text (18px+): 3:1 minimum ratio
   - UI components: 3:1 against background

2. **Keyboard Navigation**
   - All interactive elements focusable via Tab
   - Visible focus indicators (`focus:ring-2 focus:ring-primary-500`)
   - Logical tab order
   - Escape closes modals/dropdowns

3. **Screen Reader Support**
   - Semantic HTML elements (`<button>`, `<nav>`, `<main>`)
   - ARIA labels for icons and non-text content
   - `aria-expanded`, `aria-selected` for state
   - `aria-live` for dynamic content
   - `sr-only` class for screen-reader-only text

4. **Interactive States**
   - Hover: Visual feedback (color change, shadow)
   - Focus: Ring indicator, never remove outline
   - Active: Pressed state indication
   - Disabled: Reduced opacity, `cursor-not-allowed`

### Component Generation Steps

1. **Understand the Request**
   - What component type? (button, card, form, table, modal, etc.)
   - What variants needed? (sizes, colors, states)
   - What content will it display?

2. **Design the Component**
   - Start with semantic HTML structure
   - Apply design system tokens (colors, spacing, typography)
   - Add interactive states (hover, focus, active, disabled)
   - Implement accessibility features

3. **Generate Code**
   - React functional component with TypeScript props
   - Tailwind CSS classes (no external CSS files)
   - Props for variants and customization
   - Default prop values

4. **Provide Usage Examples**
   - Basic usage
   - With variants
   - In common contexts

### Output Format

```tsx
// Component: [ComponentName].tsx
// Location: client/src/components/[category]/[ComponentName].tsx

import React from 'react';

interface [ComponentName]Props {
  // Props with TypeScript types
}

export const [ComponentName]: React.FC<[ComponentName]Props> = ({
  // Destructured props with defaults
}) => {
  return (
    // JSX with Tailwind classes
  );
};

// Usage Examples:
// <[ComponentName] />
// <[ComponentName] variant="primary" size="lg" />
```

## Component Patterns

### Buttons
```tsx
// Base button classes
"inline-flex items-center justify-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"

// Size variants
sm: "px-3 py-1.5 text-sm rounded-md"
md: "px-4 py-2 text-sm rounded-md"
lg: "px-6 py-3 text-base rounded-lg"

// Color variants
primary: "bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500"
secondary: "bg-white text-neutral-700 border border-neutral-300 hover:bg-neutral-50 focus:ring-primary-500"
danger: "bg-danger-600 text-white hover:bg-danger-700 focus:ring-danger-500"
```

### Cards
```tsx
// Base card
"bg-white rounded-lg shadow-sm border border-neutral-200 p-6"

// Interactive card
"bg-white rounded-lg shadow-sm border border-neutral-200 p-6 transition-shadow hover:shadow-md cursor-pointer"
```

### Form Inputs
```tsx
// Base input
"w-full px-3 py-2 border border-neutral-300 rounded-md text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-neutral-50 disabled:cursor-not-allowed"

// Input with error
"border-danger-500 focus:ring-danger-500 focus:border-danger-500"
```

### Tables (ERP-style)
```tsx
// Table container
"overflow-x-auto rounded-lg border border-neutral-200"

// Table header
"bg-neutral-50 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider"

// Table row hover
"hover:bg-neutral-50 transition-colors"
```

## Examples

### Example 1: Request a Button Component
```
User: /ui create a primary action button

Result: Generates a Button component with:
- Primary, secondary, danger variants
- Small, medium, large sizes
- Loading state with spinner
- Disabled state
- Full accessibility support
```

### Example 2: Design a Stats Card
```
User: design a component for displaying KPI metrics on the dashboard

Result: Generates a StatsCard component with:
- Icon, title, value, and trend indicator
- Positive/negative trend styling
- Hover interaction
- Responsive sizing
```

### Example 3: Create a Data Table
```
User: /design-ui I need a table for displaying order data in the ERP

Result: Generates a DataTable component with:
- Sortable columns
- Row selection
- Pagination
- Status badges
- Action buttons
- Responsive horizontal scroll
```

## Notes

- Always use the project's Tailwind config for colors if `tailwind.config.js` exists
- Prefer composition over configuration - create small, focused components
- Include TypeScript interfaces for all props
- Components should be self-contained (no external CSS dependencies)
- Test color contrast with WebAIM contrast checker if unsure
- Consider mobile responsiveness for all components
- Use `clsx` or `cn` utility for conditional classes if available in the project
