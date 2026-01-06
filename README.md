# Thirsty Tippler Website

A modern, professional website for Thirsty Tippler - an elevated mobile bar service for weddings and special events.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
thirsty-tippler/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── booking/           # Booking/Inquiry page
│   ├── contact/            # Contact page
│   ├── gallery/            # Gallery page
│   ├── services/           # Services page
│   ├── layout.tsx          # Root layout with Header & Footer
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/             # Reusable components
│   ├── Header.tsx          # Navigation header
│   └── Footer.tsx          # Footer component
├── public/                 # Static assets
│   └── gallery/            # Gallery images (create this folder)
└── package.json            # Dependencies and scripts
```

## 🎨 Customization Guide

### 1. Update Content

Each page is ready for you to customize:

- **Home Page** (`app/page.tsx`): Update hero text, features, and service previews
- **About Page** (`app/about/page.tsx`): Add your story, mission, and team information
- **Services Page** (`app/services/page.tsx`): Customize service packages and pricing
- **Gallery Page** (`app/gallery/page.tsx`): Replace placeholder images with your photos
- **Contact Page** (`app/contact/page.tsx`): Update contact information and form handling
- **Booking Page** (`app/booking/page.tsx`): Customize booking form fields

### 2. Add Images

1. Create a `public/gallery/` directory
2. Add your gallery images
3. Update `app/gallery/page.tsx` to use Next.js `Image` component:

```tsx
import Image from 'next/image';

<Image
  src="/gallery/your-image.jpg"
  alt="Description"
  width={400}
  height={400}
  className="object-cover"
/>
```

### 3. Update Contact Information

Update contact details in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

### 4. Customize Colors

The website uses amber/gold colors as the primary brand color. To change:

1. Update Tailwind classes throughout components (search for `amber-600`, `amber-700`, etc.)
2. Or configure custom colors in `tailwind.config.ts`

### 5. Form Handling

Currently, forms use placeholder submission logic. To implement:

1. Set up a form service (e.g., Formspree, EmailJS, or your own API)
2. Update form submission handlers in:
   - `app/contact/page.tsx`
   - `app/booking/page.tsx`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with Tailwind CSS
- ✅ SEO-friendly structure
- ✅ Contact and booking forms
- ✅ Gallery page ready for images
- ✅ Professional navigation
- ✅ Accessible components

## 🎯 Next Steps

1. **Add Your Content**: Replace placeholder text with your actual business information
2. **Add Photos**: Upload gallery images and update the gallery page
3. **Set Up Forms**: Connect contact and booking forms to your email service or API
4. **Customize Branding**: Update colors, fonts, and styling to match your brand
5. **Add Analytics**: Set up Google Analytics or similar tracking
6. **SEO Optimization**: Add meta descriptions, Open Graph tags, and structured data
7. **Deploy**: Deploy to Vercel, Netlify, or your preferred hosting platform

## 📝 Notes

- All pages are fully functional with placeholder content
- Forms currently use simulated submission (update with real form handling)
- Gallery uses placeholder images (replace with actual photos)
- Contact information is placeholder (update with real details)

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Deploy to Other Platforms

Build the project:
```bash
npm run build
```

The `out` directory will contain the static export (if using static export) or follow your platform's Next.js deployment guide.

## 📄 License

Private project for Thirsty Tippler business.

---

**Built with:** Next.js 16, React 19, TypeScript, Tailwind CSS
