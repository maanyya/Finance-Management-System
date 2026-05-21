# Design System Reference Guide

## Overview
This document provides a complete reference for the modern professional design system used throughout the Finance Management System.

## Color Palette

### Primary Colors
```css
--primary: #5B63FF;           /* Main brand color - Vibrant Blue */
--primary-dark: #4A4FD9;      /* Darker shade for gradients */
--primary-light: #7B84FF;     /* Lighter shade for hover states */
```

### Status Colors
```css
--success: #10B981;           /* Green - Income, positive actions */
--warning: #F59E0B;           /* Amber - Warnings, caution */
--danger: #EF4444;            /* Red - Errors, expenses, critical */
```

### Neutral Colors
```css
--dark: #1F2937;              /* Dark text, primary text color */
--dark-light: #374151;        /* Slightly lighter dark */
--gray: #6B7280;              /* Secondary text, labels */
--gray-light: #F3F4F6;        /* Light backgrounds, subtle elements */
--white: #FFFFFF;             /* Pure white */
--border: #E5E7EB;            /* Border color */
```

## Spacing System

All spacing uses a consistent 8px base unit:

```css
--spacing-xs: 4px;            /* Extra small - minimal spacing */
--spacing-sm: 8px;            /* Small - compact spacing */
--spacing-md: 16px;           /* Medium - standard spacing */
--spacing-lg: 24px;           /* Large - generous spacing */
--spacing-xl: 32px;           /* Extra large - section spacing */
--spacing-2xl: 48px;          /* 2X large - major spacing */
```

### Usage Examples
- **Padding**: Use `--spacing-md` for card padding, `--spacing-lg` for section padding
- **Margins**: Use `--spacing-md` for element margins, `--spacing-lg` for section margins
- **Gaps**: Use `--spacing-md` for grid gaps, `--spacing-lg` for large gaps

## Border Radius

```css
--radius-sm: 6px;             /* Small - subtle rounding */
--radius-md: 8px;             /* Medium - standard buttons, inputs */
--radius-lg: 12px;            /* Large - cards, containers */
--radius-xl: 16px;            /* Extra large - major containers */
```

### Usage Examples
- **Buttons**: `--radius-md`
- **Input fields**: `--radius-md`
- **Cards**: `--radius-lg`
- **Large containers**: `--radius-xl`

## Shadows

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

### Usage Examples
- **Subtle elements**: `--shadow-sm`
- **Cards, buttons**: `--shadow-md`
- **Hover states**: `--shadow-lg`
- **Modals, important elements**: `--shadow-xl`

## Transitions

```css
--transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

Used for smooth animations on hover, focus, and state changes.

## Typography

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
```

### Font Sizes
```css
h1 { font-size: 2.5rem; }     /* 40px */
h2 { font-size: 2rem; }       /* 32px */
h3 { font-size: 1.5rem; }     /* 24px */
h4 { font-size: 1.25rem; }    /* 20px */
h5 { font-size: 1.125rem; }   /* 18px */
h6 { font-size: 1rem; }       /* 16px */
p  { font-size: 1rem; }       /* 16px */
```

### Font Weights
- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700

## Component Styles

### Buttons

#### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: var(--white);
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-md);
  font-weight: 600;
  box-shadow: var(--shadow-md);
  transition: var(--transition);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: var(--gray-light);
  color: var(--dark);
  border: 1px solid var(--border);
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: var(--transition);
}

.btn-secondary:hover {
  background: var(--border);
}
```

### Form Elements

```css
input, textarea, select {
  font-family: inherit;
  font-size: 1rem;
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  transition: var(--transition);
}

input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(91, 99, 255, 0.1);
}
```

### Cards

```css
.card {
  background: var(--white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-md);
  transition: var(--transition);
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}
```

## Responsive Breakpoints

```css
/* Desktop */
@media (min-width: 1024px) { }

/* Tablet */
@media (max-width: 1024px) { }
@media (max-width: 768px) { }

/* Mobile */
@media (max-width: 480px) { }
```

## Gradient Examples

### Primary Gradient
```css
background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
```

### Horizontal Gradient
```css
background: linear-gradient(90deg, var(--primary) 0%, var(--primary-dark) 100%);
```

## Best Practices

1. **Always use CSS variables** - Never hardcode colors or spacing values
2. **Maintain consistency** - Use the same spacing and sizing across similar elements
3. **Respect the hierarchy** - Use larger sizes for important elements
4. **Test responsiveness** - Ensure all pages work on mobile, tablet, and desktop
5. **Use semantic colors** - Use `--success` for positive actions, `--danger` for destructive actions
6. **Smooth transitions** - Use `--transition` for all interactive elements
7. **Accessible contrast** - Ensure text has sufficient contrast with backgrounds

## Implementation Example

```css
/* Page Container */
.page {
  min-height: 100vh;
  background: var(--gray-light);
  padding-bottom: var(--spacing-2xl);
}

/* Header */
.header {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: var(--white);
  padding: var(--spacing-xl) var(--spacing-md);
  text-align: center;
  border-bottom: 3px solid var(--primary-dark);
}

/* Card Section */
.card-section {
  background: var(--white);
  margin: var(--spacing-md);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.card-section h2 {
  color: var(--dark);
  font-size: 1.3rem;
  margin-bottom: var(--spacing-lg);
  font-weight: 700;
  border-bottom: 2px solid var(--primary);
  padding-bottom: var(--spacing-md);
}

/* Grid Layout */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
}

/* Responsive */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-sm);
  }
}
```

## Color Usage Guide

| Element | Color | Usage |
|---------|-------|-------|
| Primary Text | `--dark` | Body text, headings |
| Secondary Text | `--gray` | Labels, descriptions |
| Backgrounds | `--gray-light` | Page backgrounds, subtle elements |
| Buttons | `--primary` | Primary actions |
| Links | `--primary` | Navigation, links |
| Success | `--success` | Income, positive actions, confirmations |
| Warning | `--warning` | Cautions, alerts |
| Danger | `--danger` | Errors, expenses, destructive actions |
| Borders | `--border` | Dividers, input borders |

## Maintenance

To update the design system:
1. Edit `frontend/src/index.css`
2. Update the CSS variables in the `:root` selector
3. All pages will automatically use the new values
4. No need to update individual page CSS files

This centralized approach makes it easy to maintain consistency and make global design changes.
