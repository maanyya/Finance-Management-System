# Quick CSS Reference - Finance Management System

## Quick Start

All CSS variables are defined in `frontend/src/index.css`. Use these variables in your CSS files instead of hardcoding values.

## Most Used Variables

### Colors
```css
var(--primary)        /* #5B63FF - Main brand blue */
var(--primary-dark)   /* #4A4FD9 - Darker blue for gradients */
var(--white)          /* #FFFFFF - White */
var(--dark)           /* #1F2937 - Dark text */
var(--gray)           /* #6B7280 - Gray text */
var(--gray-light)     /* #F3F4F6 - Light background */
var(--success)        /* #10B981 - Green */
var(--danger)         /* #EF4444 - Red */
var(--warning)        /* #F59E0B - Amber */
```

### Spacing
```css
var(--spacing-md)     /* 16px - Standard spacing */
var(--spacing-lg)     /* 24px - Section spacing */
var(--spacing-xl)     /* 32px - Large spacing */
var(--spacing-2xl)    /* 48px - Extra large spacing */
```

### Shadows
```css
var(--shadow-md)      /* Standard shadow */
var(--shadow-lg)      /* Hover shadow */
```

### Radius
```css
var(--radius-md)      /* 8px - Buttons, inputs */
var(--radius-lg)      /* 12px - Cards */
```

## Common Patterns

### Page Container
```css
.page {
  min-height: 100vh;
  background: var(--gray-light);
  padding-bottom: var(--spacing-2xl);
}
```

### Header
```css
.header {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: var(--white);
  padding: var(--spacing-xl) var(--spacing-md);
}
```

### Card
```css
.card {
  background: var(--white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-md);
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}
```

### Button
```css
.btn-primary {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: var(--white);
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition: var(--transition);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

### Section Title
```css
h2 {
  color: var(--dark);
  font-size: 1.3rem;
  margin-bottom: var(--spacing-lg);
  font-weight: 700;
  border-bottom: 2px solid var(--primary);
  padding-bottom: var(--spacing-md);
}
```

### Grid Layout
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-sm);
  }
}
```

### Status Colors
```css
.income { color: var(--success); }
.expense { color: var(--danger); }
.warning { color: var(--warning); }
```

## Do's and Don'ts

### ✅ DO
```css
/* Use CSS variables */
background: var(--primary);
padding: var(--spacing-md);
border-radius: var(--radius-lg);
box-shadow: var(--shadow-md);
```

### ❌ DON'T
```css
/* Don't hardcode values */
background: #5B63FF;
padding: 16px;
border-radius: 12px;
box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
```

## Responsive Breakpoints

```css
/* Tablet and below */
@media (max-width: 1024px) { }

/* Tablet */
@media (max-width: 768px) { }

/* Mobile */
@media (max-width: 480px) { }
```

## Common Responsive Pattern

```css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
  padding: var(--spacing-lg) var(--spacing-md);
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: repeat(2, 1fr);
    padding: var(--spacing-md) var(--spacing-sm);
    gap: var(--spacing-sm);
  }
}

@media (max-width: 480px) {
  .container {
    grid-template-columns: 1fr;
  }
}
```

## Gradient Examples

### Horizontal Gradient
```css
background: linear-gradient(90deg, var(--primary) 0%, var(--primary-dark) 100%);
```

### Diagonal Gradient
```css
background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
```

## Transitions

```css
/* Smooth transition for all properties */
transition: var(--transition);

/* Specific transitions */
transition: background-color 0.3s ease;
transition: transform 0.3s ease;
```

## Text Colors

```css
/* Primary text (headings, important text) */
color: var(--dark);

/* Secondary text (labels, descriptions) */
color: var(--gray);

/* Light text (on dark backgrounds) */
color: var(--white);
```

## Background Colors

```css
/* Page background */
background: var(--gray-light);

/* Card/container background */
background: var(--white);

/* Hover state */
background: rgba(255, 255, 255, 0.15);
```

## Border Colors

```css
/* Standard border */
border: 1px solid var(--border);

/* Accent border */
border-left: 4px solid var(--primary);
border-bottom: 2px solid var(--primary);
```

## Tips

1. **Always use variables** - Makes maintenance easier
2. **Use semantic colors** - Use `--success` for positive, `--danger` for negative
3. **Consistent spacing** - Use the spacing system for all margins and padding
4. **Mobile first** - Design for mobile, then add media queries for larger screens
5. **Test responsiveness** - Always test on mobile, tablet, and desktop

## Need to Update Design?

Edit `frontend/src/index.css` and update the `:root` variables. All pages will automatically use the new values!

## Questions?

Refer to `DESIGN_SYSTEM_REFERENCE.md` for detailed documentation.
