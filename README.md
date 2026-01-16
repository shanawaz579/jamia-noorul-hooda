# Jamia Noorul Huda - جامعة نور الهدى

A premium, modern website for Jamia Noorul Huda Arabic College & Madrasa in Nellore, featuring world-class UI/UX design with full RTL (Right-to-Left) support for Arabic content.

## ✨ Features

### 🎨 Premium Design
- **Modern UI/UX**: Clean, contemporary design with smooth animations
- **Islamic Aesthetics**: Emerald green & gold color palette with geometric patterns
- **Glass-morphism Effects**: Premium glassmorphic cards and elements
- **Responsive Design**: Perfect display on all devices (mobile, tablet, desktop)

### 🌍 RTL & Multilingual Support
- **Full RTL Support**: Properly aligned Arabic text and layout
- **Arabic-Optimized Fonts**:
  - Cairo (Headings)
  - Noto Naskh Arabic (Body)
  - Tajawal (Alternative)
- **Bilingual Content**: Arabic with English translations

### 🚀 Key Pages

#### 1. Homepage (`/`)
- Hero section with animated gradient background
- Statistics showcase (500+ students, 15+ years)
- Features grid highlighting benefits
- Programs overview
- Upcoming events
- Call-to-action sections

#### 2. Programs (`/programs`)
- Detailed course catalog:
  - Quranic Studies (دراسات القرآن الكريم)
  - Hadith Studies (الحديث النبوي الشريف)
  - Islamic Jurisprudence (الفقه الإسلامي)
  - Arabic Language & Literature (اللغة العربية والأدب)
  - Islamic Theology (العقيدة الإسلامية)
  - Dawah & Oratory (الدعوة والخطابة)
- Program details, duration, and success rates
- Direct application links

#### 3. Contact (`/contact`)
- Contact information cards
- Interactive contact form
- Google Maps integration
- WhatsApp quick contact button
- Office hours and location details

### 🎯 Technical Features

#### Performance
- **Next.js 16**: Latest App Router for optimal performance
- **Turbopack**: Ultra-fast development with Turbopack bundler
- **Optimized Fonts**: Google Fonts with display swap
- **Image Optimization**: Next.js Image component

#### Animations
- **Framer Motion**: Smooth, professional animations
- **Scroll Animations**: Elements animate on scroll into view
- **Micro-interactions**: Hover effects and transitions
- **Loading States**: Shimmer effects and skeleton screens

#### UI Components
- **Reusable Components**:
  - Navbar (sticky with glass effect)
  - Footer (comprehensive with social links)
  - Premium Cards
  - Gradient Buttons
  - Form Elements

#### Styling
- **Tailwind CSS 4**: Utility-first CSS framework
- **Custom CSS Variables**: Easy theme customization
- **Dark Mode Ready**: Supports system preference
- **Custom Scrollbar**: Themed scrollbar design

## 🛠️ Tech Stack

- **Framework**: Next.js 16.0.7
- **React**: 19.2.0
- **TypeScript**: Type-safe development
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Arabic + Latin)

## 📦 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to `http://localhost:3000`

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

## 📁 Project Structure

```
jamia-noorul-hooda/
├── app/
│   ├── layout.tsx          # Root layout with Arabic fonts
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles & custom CSS
│   ├── programs/
│   │   └── page.tsx        # Programs page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   └── Footer.tsx          # Footer component
├── public/                 # Static assets
├── package.json
└── README.md
```

## 🎨 Color Palette

```css
--color-emerald-primary: #047857  /* Main brand color */
--color-emerald-dark: #065f46     /* Dark variant */
--color-gold: #d4af37             /* Accent color */
--color-gold-light: #f3e5ab       /* Light accent */
--color-cream: #faf8f3            /* Background variant */
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1280px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Customization

### Update Colors
Edit the CSS variables in `app/globals.css`:
```css
:root {
  --color-emerald-primary: #047857;
  --color-gold: #d4af37;
  /* ... other colors */
}
```

### Update Content
- Homepage content: `app/page.tsx`
- Programs data: `app/programs/page.tsx`
- Contact info: `app/contact/page.tsx`

### Update Fonts
Modify font imports in `app/layout.tsx`:
```typescript
import { Cairo, Noto_Naskh_Arabic, Tajawal } from "next/font/google";
```

## 📞 Contact Information

**Jamia Noorul Huda**
- **Location**: Santhi Nagar, Nellore, Andhra Pradesh, India
- **Phone**: +91 861 XXX XXXX
- **Email**: info@jamianoorulhuda.edu
- **WhatsApp**: Available for quick inquiries

## 🎓 About Jamia Noorul Huda

Jamia Noorul Huda is a premier Arabic College and Islamic Madrasa in Nellore, offering:
- Quality Islamic and Arabic education
- Free meals for all students
- Friendly and supportive environment
- Modern facilities
- Experienced faculty
- Recognized accreditation

## 📝 License

This project is private and proprietary to Jamia Noorul Huda.

## 🤝 Contributing

This is a private project. For any inquiries or suggestions, please contact the administration.

---

**Built with ❤️ for Jamia Noorul Huda**

*جامعة نور الهدى - نور العلم والمعرفة*
