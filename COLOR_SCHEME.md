# Color Scheme Update

The website has been updated to match the Thirsty Tippler logo colors.

## Color Palette

### Primary Color: Brown/Olive
Based on the dark brown/olive background from the logo.

- **primary-600**: `#5c4a3a` - Main dark brown/olive (used for headers, text accents)
- **primary-700**: `#4a3728` - Darker shade
- **primary-800**: `#3d2817` - Darkest shade (used in gradients)
- **primary-500**: `#7d5a3a` - Medium shade
- **primary-50**: `#f5f1eb` - Light background tint

### Secondary Color: Yellow/Gold
Based on the golden/yellow elements from the logo.

- **secondary-500**: `#d4a574` - Main golden-brown (used for buttons, CTAs)
- **secondary-600**: `#c9a961` - Darker gold (hover states)
- **secondary-400**: `#fbbf24` - Bright yellow accent

## Usage

- **Primary colors** are used for:
  - Main headings and text accents
  - Hero section backgrounds
  - Section backgrounds
  - Navigation hover states
  - Brand name in header

- **Secondary colors** are used for:
  - Call-to-action buttons
  - "Book Now" buttons
  - Important interactive elements
  - Footer brand name
  - Link hover states in footer

## Files Updated

All components and pages have been updated:
- `components/Header.tsx`
- `components/Footer.tsx`
- `app/page.tsx` (Home)
- `app/about/page.tsx`
- `app/services/page.tsx`
- `app/gallery/page.tsx`
- `app/contact/page.tsx`
- `app/booking/page.tsx`
- `tailwind.config.ts` (new file with custom colors)

## Tailwind Classes

Use these Tailwind classes throughout the site:
- `text-primary-600` - Primary text color
- `bg-primary-600` - Primary background
- `bg-primary-800` - Darker primary background
- `bg-primary-50` - Light primary background
- `bg-secondary-500` - Secondary button/CTA background
- `hover:bg-secondary-600` - Secondary hover state
- `text-secondary-500` - Secondary text color

