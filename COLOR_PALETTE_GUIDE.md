# Color Palette Guide - Finance Management System

## Modern Professional Color Scheme

### Primary Brand Colors

#### Primary Blue
```
Color Name: Primary
Hex Value: #5B63FF
RGB: rgb(91, 99, 255)
HSL: hsl(237, 100%, 68%)
Usage: Main brand color, primary buttons, links, accents
CSS Variable: var(--primary)
```

#### Primary Dark Blue
```
Color Name: Primary Dark
Hex Value: #4A4FD9
RGB: rgb(74, 79, 217)
HSL: hsl(237, 66%, 57%)
Usage: Gradients, darker states, hover effects
CSS Variable: var(--primary-dark)
```

#### Primary Light Blue
```
Color Name: Primary Light
Hex Value: #7B84FF
RGB: rgb(123, 132, 255)
HSL: hsl(237, 100%, 74%)
Usage: Light backgrounds, subtle accents
CSS Variable: var(--primary-light)
```

### Status Colors

#### Success Green
```
Color Name: Success
Hex Value: #10B981
RGB: rgb(16, 185, 129)
HSL: hsl(160, 84%, 39%)
Usage: Income, positive actions, confirmations, success messages
CSS Variable: var(--success)
Example: Income transactions, budget surplus, successful operations
```

#### Warning Amber
```
Color Name: Warning
Hex Value: #F59E0B
RGB: rgb(245, 158, 11)
HSL: hsl(38, 92%, 50%)
Usage: Cautions, alerts, warnings, attention needed
CSS Variable: var(--warning)
Example: Budget warnings, pending items, caution messages
```

#### Danger Red
```
Color Name: Danger
Hex Value: #EF4444
RGB: rgb(239, 68, 68)
HSL: hsl(0, 84%, 60%)
Usage: Errors, expenses, critical actions, destructive operations
CSS Variable: var(--danger)
Example: Expense transactions, budget overspending, error messages
```

### Neutral Colors

#### Dark Text
```
Color Name: Dark
Hex Value: #1F2937
RGB: rgb(31, 41, 55)
HSL: hsl(217, 33%, 17%)
Usage: Primary text, headings, important content
CSS Variable: var(--dark)
Contrast: AAA compliant with white backgrounds
```

#### Dark Light
```
Color Name: Dark Light
Hex Value: #374151
RGB: rgb(55, 65, 81)
HSL: hsl(217, 19%, 27%)
Usage: Secondary dark text, subtle elements
CSS Variable: var(--dark-light)
```

#### Gray Text
```
Color Name: Gray
Hex Value: #6B7280
RGB: rgb(107, 114, 128)
HSL: hsl(217, 13%, 47%)
Usage: Secondary text, labels, descriptions, helper text
CSS Variable: var(--gray)
Contrast: AA compliant with white backgrounds
```

#### Light Gray Background
```
Color Name: Gray Light
Hex Value: #F3F4F6
RGB: rgb(243, 244, 246)
HSL: hsl(210, 16%, 94%)
Usage: Page backgrounds, subtle backgrounds, hover states
CSS Variable: var(--gray-light)
```

#### White
```
Color Name: White
Hex Value: #FFFFFF
RGB: rgb(255, 255, 255)
HSL: hsl(0, 0%, 100%)
Usage: Card backgrounds, text on dark backgrounds, pure white
CSS Variable: var(--white)
```

#### Border Color
```
Color Name: Border
Hex Value: #E5E7EB
RGB: rgb(229, 231, 235)
HSL: hsl(210, 14%, 89%)
Usage: Borders, dividers, subtle separators
CSS Variable: var(--border)
```

### Secondary Color

#### Cyan Accent
```
Color Name: Secondary
Hex Value: #00D4FF
RGB: rgb(0, 212, 255)
HSL: hsl(188, 100%, 50%)
Usage: Accent color, highlights, special elements
CSS Variable: var(--secondary)
Note: Currently not heavily used, available for future enhancements
```

---

## Color Usage Guide

### By Component

#### Headers & Navigation
- **Background**: Primary gradient (Primary → Primary Dark)
- **Text**: White
- **Hover**: Slightly lighter with shadow

#### Cards & Containers
- **Background**: White
- **Border**: Border color or Primary (left accent)
- **Shadow**: Shadow MD or LG on hover

#### Buttons
- **Primary Button**: Primary gradient background, white text
- **Secondary Button**: Gray Light background, dark text
- **Hover**: Darker shade with larger shadow

#### Text
- **Headings**: Dark
- **Body Text**: Dark
- **Labels**: Gray
- **Helper Text**: Gray Light

#### Status Indicators
- **Income/Positive**: Success (Green)
- **Expense/Negative**: Danger (Red)
- **Warning**: Warning (Amber)
- **Neutral**: Gray

#### Backgrounds
- **Page Background**: Gray Light
- **Card Background**: White
- **Hover State**: Gray Light or Primary with opacity

---

## Accessibility Considerations

### Contrast Ratios

| Color Combination | Ratio | Level |
|------------------|-------|-------|
| Dark on White | 12.6:1 | AAA |
| Gray on White | 4.5:1 | AA |
| Primary on White | 3.8:1 | AA |
| White on Primary | 3.8:1 | AA |
| White on Primary Dark | 4.5:1 | AA |

### Color Blindness
- ✅ Avoid relying solely on color to convey information
- ✅ Use icons and text labels in addition to colors
- ✅ Use patterns or textures for additional distinction
- ✅ Test with color blindness simulators

### Best Practices
1. Always provide text labels with colored elements
2. Use sufficient contrast ratios (minimum AA)
3. Don't use color as the only means of communication
4. Test with accessibility tools
5. Consider users with color vision deficiency

---

## Gradient Examples

### Primary Gradient (Diagonal)
```css
background: linear-gradient(135deg, #5B63FF 0%, #4A4FD9 100%);
```
**Usage**: Headers, hero sections, primary buttons

### Primary Gradient (Horizontal)
```css
background: linear-gradient(90deg, #5B63FF 0%, #4A4FD9 100%);
```
**Usage**: Navigation bars, horizontal accents

### Subtle Gradient
```css
background: linear-gradient(135deg, #5B63FF 0%, #5B63FF 100%);
```
**Usage**: Solid color with gradient effect

---

## Color Combinations

### Recommended Pairings

#### Primary + White
```css
background: var(--primary);
color: var(--white);
```
**Usage**: Primary buttons, headers, important sections

#### White + Dark
```css
background: var(--white);
color: var(--dark);
```
**Usage**: Cards, containers, main content

#### Gray Light + Dark
```css
background: var(--gray-light);
color: var(--dark);
```
**Usage**: Subtle backgrounds, secondary sections

#### Primary + Success
```css
/* Use for income/positive indicators */
color: var(--success);
```

#### Primary + Danger
```css
/* Use for expense/negative indicators */
color: var(--danger);
```

---

## Color Variations

### Opacity Variations

#### Primary with Opacity
```css
background: rgba(91, 99, 255, 0.1);  /* 10% opacity */
background: rgba(91, 99, 255, 0.15); /* 15% opacity */
background: rgba(91, 99, 255, 0.2);  /* 20% opacity */
```

#### White with Opacity (on dark backgrounds)
```css
background: rgba(255, 255, 255, 0.1);  /* 10% opacity */
background: rgba(255, 255, 255, 0.15); /* 15% opacity */
background: rgba(255, 255, 255, 0.25); /* 25% opacity */
```

---

## Implementation Examples

### Header
```css
.header {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: var(--white);
}
```

### Card
```css
.card {
  background: var(--white);
  border-left: 4px solid var(--primary);
  box-shadow: var(--shadow-md);
}
```

### Income Transaction
```css
.income {
  color: var(--success);
  background: rgba(16, 185, 129, 0.1);
}
```

### Expense Transaction
```css
.expense {
  color: var(--danger);
  background: rgba(239, 68, 68, 0.1);
}
```

### Warning Alert
```css
.warning {
  background: rgba(245, 158, 11, 0.1);
  border-left: 4px solid var(--warning);
  color: var(--dark);
}
```

---

## Color Palette Hex Codes (Quick Reference)

```
Primary:      #5B63FF
Primary Dark: #4A4FD9
Primary Light: #7B84FF
Secondary:    #00D4FF
Success:      #10B981
Warning:      #F59E0B
Danger:       #EF4444
Dark:         #1F2937
Dark Light:   #374151
Gray:         #6B7280
Gray Light:   #F3F4F6
White:        #FFFFFF
Border:       #E5E7EB
```

---

## Design System Integration

All colors are defined as CSS variables in `frontend/src/index.css`:

```css
:root {
  --primary: #5B63FF;
  --primary-dark: #4A4FD9;
  --primary-light: #7B84FF;
  --secondary: #00D4FF;
  --success: #10B981;
  --warning: #F59E0B;
  --danger: #EF4444;
  --dark: #1F2937;
  --dark-light: #374151;
  --gray: #6B7280;
  --gray-light: #F3F4F6;
  --white: #FFFFFF;
  --border: #E5E7EB;
}
```

**Always use CSS variables instead of hardcoding hex values!**

---

## Future Enhancements

Potential color additions for future features:
- Info color (for informational messages)
- Success Light (lighter shade of success)
- Danger Light (lighter shade of danger)
- Custom brand colors for white-label versions

---

## Questions?

Refer to:
- `DESIGN_SYSTEM_REFERENCE.md` - Complete design system guide
- `QUICK_CSS_REFERENCE.md` - Quick reference for developers
- `index.css` - Source of truth for all color values
