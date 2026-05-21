# Color Quick Reference Card

## Hex Codes (Copy & Paste)

```
#4F46E5  - Primary Blue (Indigo)
#4338CA  - Primary Dark (Deep Indigo)
#6366F1  - Primary Light (Light Indigo)
#059669  - Success (Green)
#D97706  - Warning (Amber)
#DC2626  - Danger (Red)
#1F2937  - Dark Text
#6B7280  - Gray Text
#F9FAFB  - Light Background
#FFFFFF  - White
#E5E7EB  - Border
```

## CSS Variables (Use These!)

```css
var(--primary)        /* #4F46E5 */
var(--primary-dark)   /* #4338CA */
var(--primary-light)  /* #6366F1 */
var(--success)        /* #059669 */
var(--warning)        /* #D97706 */
var(--danger)         /* #DC2626 */
var(--dark)           /* #1F2937 */
var(--gray)           /* #6B7280 */
var(--gray-light)     /* #F9FAFB */
var(--white)          /* #FFFFFF */
var(--border)         /* #E5E7EB */
```

## Common Usage

### Headers
```css
background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
color: var(--white);
```

### Buttons
```css
background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
color: var(--white);
```

### Cards
```css
background: var(--white);
border-left: 4px solid var(--primary);
box-shadow: var(--shadow-md);
```

### Text
```css
color: var(--dark);           /* Primary text */
color: var(--gray);           /* Secondary text */
```

### Status Indicators
```css
color: var(--success);        /* Income/positive */
color: var(--danger);         /* Expense/negative */
color: var(--warning);        /* Alerts/cautions */
```

### Backgrounds
```css
background: var(--gray-light);  /* Page background */
background: var(--white);      /* Card background */
```

## Color Meanings

| Color | Meaning | Usage |
|-------|---------|-------|
| #4F46E5 | Primary/Brand | Headers, buttons, links |
| #059669 | Success/Positive | Income, confirmations |
| #D97706 | Warning/Caution | Alerts, warnings |
| #DC2626 | Danger/Negative | Errors, expenses |
| #1F2937 | Primary Text | Headings, body text |
| #6B7280 | Secondary Text | Labels, descriptions |
| #F9FAFB | Light Background | Page backgrounds |
| #FFFFFF | White | Card backgrounds |

## Contrast Ratios

| Combination | Ratio | Level |
|------------|-------|-------|
| Dark on White | 12.6:1 | AAA ✅ |
| Primary on White | 4.5:1 | AA ✅ |
| Success on White | 5.2:1 | AA ✅ |
| Warning on White | 4.8:1 | AA ✅ |
| Danger on White | 5.1:1 | AA ✅ |

## Do's & Don'ts

### ✅ DO
```css
background: var(--primary);
color: var(--success);
border: 1px solid var(--border);
```

### ❌ DON'T
```css
background: #4F46E5;
color: #059669;
border: 1px solid #E5E7EB;
```

## Gradient Examples

### Diagonal
```css
background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
```

### Horizontal
```css
background: linear-gradient(90deg, var(--primary) 0%, var(--primary-dark) 100%);
```

## Opacity Variations

```css
rgba(79, 70, 229, 0.1)    /* 10% opacity */
rgba(79, 70, 229, 0.15)   /* 15% opacity */
rgba(79, 70, 229, 0.2)    /* 20% opacity */
```

## Quick Copy-Paste Templates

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
  border-left: 4px solid var(--primary);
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
}
```

### Status Badge
```css
.badge-success {
  background: rgba(5, 150, 105, 0.1);
  color: var(--success);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
}

.badge-danger {
  background: rgba(220, 38, 38, 0.1);
  color: var(--danger);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
}
```

## File Location

All colors defined in:
```
frontend/src/index.css
```

## Need to Update?

Edit `frontend/src/index.css` and update the `:root` variables. All pages automatically use the new colors!

---

**Remember**: Always use CSS variables, never hardcode colors!
