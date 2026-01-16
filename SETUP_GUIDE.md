# Setup Guide - Jamia Noorul Huda Website

## Quick Start

### 1. Start Development Server

If there's already a dev server running, stop it first:

```bash
# Find the process
lsof -ti:3000

# Kill the process (replace PID with actual process ID)
kill -9 PID
```

Then start the dev server:

```bash
npm run dev
```

The website will be available at: `http://localhost:3000`

### 2. View the Website

Open your browser and navigate to:
- Homepage: `http://localhost:3000`
- Programs: `http://localhost:3000/programs`
- Contact: `http://localhost:3000/contact`

## What's Been Built

### ✅ Core Pages

1. **Homepage** (`/`)
   - Stunning hero section with Arabic title "جامعة نور الهدى"
   - Animated blob backgrounds
   - Statistics section (500+ students, 15+ years, etc.)
   - Features showcase (6 key features)
   - Programs overview (4 major programs)
   - Upcoming events section
   - Call-to-action section

2. **Programs Page** (`/programs`)
   - 6 detailed program cards:
     - Quranic Studies
     - Hadith Studies
     - Islamic Jurisprudence
     - Arabic Language & Literature
     - Islamic Theology
     - Dawah & Oratory
   - Each with duration, success rate, and curriculum details
   - Direct application buttons

3. **Contact Page** (`/contact`)
   - 4 contact info cards (address, phone, email, hours)
   - Interactive contact form
   - Google Maps embed
   - WhatsApp quick contact
   - Visit information

### ✅ Components

1. **Navbar** (`components/Navbar.tsx`)
   - Sticky navigation with glass effect
   - Responsive mobile menu
   - Arabic navigation items
   - Call-to-action buttons
   - Smooth scroll animations

2. **Footer** (`components/Footer.tsx`)
   - Comprehensive footer with 4 columns
   - Social media links
   - Quick links, resources, and contact info
   - WhatsApp integration
   - Copyright and legal links

### ✅ Design Features

#### Premium UI/UX Elements
- **Colors**: Emerald green (#047857) and gold (#d4af37) Islamic theme
- **Typography**: 3 Arabic-optimized fonts (Cairo, Noto Naskh Arabic, Tajawal)
- **Animations**: Framer Motion with smooth scroll effects
- **Effects**: Glass-morphism, gradients, shadows, hover states
- **Responsive**: Mobile-first design with breakpoints for all devices

#### RTL Support
- Full right-to-left text direction for Arabic
- Properly aligned navigation and content
- Bidirectional support for mixed content

#### Islamic Design Patterns
- Subtle geometric patterns
- Emerald and gold color palette
- Mosque and Islamic iconography
- Culturally appropriate imagery

## Customization Guide

### Update Contact Information

Edit `/app/contact/page.tsx`:

```typescript
const contactInfo = [
  {
    icon: MapPin,
    title: 'العنوان',
    details: ['Your Address Line 1', 'Your Address Line 2', 'PIN: XXXXXX'],
    link: 'https://maps.google.com/?q=Your+Address'
  },
  {
    icon: Phone,
    title: 'الهاتف',
    details: ['+91 YOUR NUMBER', '+91 ANOTHER NUMBER'],
    link: 'tel:+91YOURNUMBER'
  },
  // ... update other sections
];
```

### Update WhatsApp Number

Search for `wa.me/91861XXXXXXX` in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

Replace with your actual WhatsApp number.

### Update Programs

Edit `/app/programs/page.tsx`:

```typescript
const programs = [
  {
    id: 1,
    title: 'Your Program Title in Arabic',
    titleEn: 'Program Title in English',
    duration: 'Duration in Arabic',
    level: 'Level/Degree',
    description: 'Description in Arabic',
    features: [
      'Feature 1',
      'Feature 2',
      // ... more features
    ],
    gradient: 'from-color-500 to-color-600',
    students: 'XX+',
    successRate: 'XX%'
  },
  // ... add more programs
];
```

### Update Statistics

Edit `/app/page.tsx`:

```typescript
const stats = [
  { icon: Users, value: '500+', label: 'طلاب نشطون' },
  { icon: Award, value: '15+', label: 'سنوات من التميز' },
  // ... update values
];
```

### Update Events

Edit `/app/page.tsx`:

```typescript
const events = [
  {
    date: '15',
    month: 'ديسمبر',
    title: 'حفل التخرج السنوي',
    time: '10:00 صباحاً',
    type: 'حفل'
  },
  // ... add more events
];
```

### Change Colors

Edit `/app/globals.css`:

```css
:root {
  --color-emerald-primary: #047857;  /* Change this */
  --color-gold: #d4af37;              /* And this */
  /* ... other colors */
}
```

### Add New Pages

1. Create a new directory in `/app/your-page-name/`
2. Add `page.tsx` file
3. Import Navbar and Footer
4. Add your content
5. Update navigation in `components/Navbar.tsx`

Example:
```bash
mkdir app/admissions
touch app/admissions/page.tsx
```

## Production Deployment

### Build for Production

```bash
npm run build
```

This will:
- Compile TypeScript
- Optimize images and fonts
- Generate static pages
- Create production bundle

### Test Production Build Locally

```bash
npm run build && npm start
```

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project on Vercel
3. Deploy automatically

### Deploy to Other Platforms

The built files will be in `.next` directory. Follow your hosting provider's Next.js deployment guide.

## Troubleshooting

### Port Already in Use

```bash
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Build Errors

Clear Next.js cache:
```bash
rm -rf .next
npm run dev
```

### Font Issues

Fonts are loaded from Google Fonts. Ensure internet connection during development.

### Map Not Showing

Update the Google Maps embed URL in `/app/contact/page.tsx` with your actual location coordinates.

## Performance Optimization

The website is already optimized with:
- ✅ Next.js App Router for optimal performance
- ✅ Turbopack for fast development
- ✅ Google Fonts optimization
- ✅ Image lazy loading
- ✅ Code splitting
- ✅ Minimal bundle size

## Browser Testing

Test in:
- Chrome/Edge (Chromium)
- Firefox
- Safari (macOS/iOS)
- Mobile browsers

## SEO Optimization

The website includes:
- ✅ Proper meta tags
- ✅ Arabic and English descriptions
- ✅ Open Graph tags for social sharing
- ✅ Semantic HTML
- ✅ Fast load times

## Next Steps

1. **Add Real Images**
   - Replace placeholder content with actual photos
   - Add college building images
   - Add faculty photos
   - Add student activities

2. **Add More Pages**
   - About Us page
   - Admissions page
   - Events page
   - Resources/Downloads page
   - Faculty page
   - Gallery

3. **Add Backend**
   - Contact form submission
   - Admission applications
   - Student portal
   - Content management system

4. **Add Analytics**
   - Google Analytics
   - Facebook Pixel
   - User behavior tracking

5. **Add Features**
   - Blog/News section
   - Online course catalog
   - Student testimonials
   - Virtual tour

## Support

For questions or issues:
- Email: info@jamianoorulhuda.edu
- WhatsApp: +91 861 XXX XXXX

---

**Website Built with Premium UI/UX Standards**

*May Allah bless this institution - بارك الله في هذه المؤسسة*
