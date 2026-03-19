# Oriental Wellness

A premium Eastern-inspired gentle movement and wellness platform for English-speaking users worldwide.

## 🌿 Overview

Oriental Wellness is a modern web application offering Chinese-style gentle exercise tutorials, 
wellness courses, community features, and practice tools. Built with a focus on stress relief, 
relaxation, and holistic well-being.

**Live Demo:** https://orientalwellness.com

## ✨ Features

### Core Modules
- **Home** - Hero landing page with featured practices, stats, testimonials, and CTAs
- **Tutorial Library** - Filterable video tutorials with search functionality
- **Course Center** - Structured learning programs with payment integration
- **Community** - Social feed, events calendar, and interest groups
- **Wellness Shop** - E-commerce for practice equipment and apparel
- **Practice Tools** - Breathing guide, timer, streak tracker, ambient sounds

### Technical Features
- ⚡ Fast performance (sub-3 second load times)
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Tailwind CSS with custom color palette
- 🍪 GDPR-compliant with cookie consent
- 💳 Stripe & PayPal payment ready
- 📊 Google Analytics integration
- 🔒 Security headers configured

## 🎨 Design System

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Rice White | `#F9F7F4` | Primary background |
| Rice Cream | `#F5F1EA` | Secondary background |
| Pine Green | `#5B7A5C` | Primary accent/CTA |
| Pine Dark | `#4A6B4B` | Hover states |
| Ink Black | `#1A1A1A` | Primary text |
| Charcoal | `#2D2D2D` | Secondary text |
| Stone | `#8B8680` | Muted text |
| Sand | `#D4CFC7` | Borders/dividers |
| Mist | `#E8E4DF` | Subtle backgrounds |
| Bamboo | `#7BA376` | Secondary accent |

### Typography
- **Display:** Cormorant Garamond (headlines)
- **Body:** Inter (UI elements, body text)

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS 4
- **Routing:** React Router 7
- **Animation:** Framer Motion
- **Icons:** React Icons
- **Build Tool:** Vite
- **Hosting:** Vercel

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/oriental-wellness.git
cd oriental-wellness

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Google Analytics
VITE_GA_ID=your_ga_tracking_id

# Stripe
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key

# PayPal
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id

# API Base URL (if applicable)
VITE_API_URL=https://api.orientalwellness.com
```

## 📁 Project Structure

```
oriental-wellness/
├── src/
│   ├── components/       # Reusable UI components
│   │   └── Layout.jsx    # Main layout with nav & footer
│   ├── pages/            # Page components
│   │   ├── Home.jsx
│   │   ├── TutorialLibrary.jsx
│   │   ├── CourseCenter.jsx
│   │   ├── Community.jsx
│   │   ├── Shop.jsx
│   │   ├── Tools.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   ├── TermsOfService.jsx
│   │   └── CookiePolicy.jsx
│   ├── assets/           # Static assets
│   ├── App.jsx           # App component with routes
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles & Tailwind config
├── dist/                 # Production build
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── vercel.json           # Vercel deployment config
└── package.json
```

## 🌍 Deployment

### Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel`

Or connect your GitHub repository to Vercel for automatic deployments.

### Manual Deployment

```bash
npm run build
# Upload the `dist` folder to your hosting provider
```

## 🔒 GDPR Compliance

This website includes:
- ✅ Privacy Policy page with GDPR-compliant language
- ✅ Cookie Policy with detailed cookie table
- ✅ Terms of Service with user rights section
- ✅ Cookie consent mechanism (implementation ready)
- ✅ Google Analytics with IP anonymization
- ✅ Data deletion rights documentation

## 📝 Content Guidelines

- All content is wellness-focused (no medical claims)
- Terminology emphasizes: wellness, relaxation, gentle fitness, stress relief
- Cultural elements: minimalist oriental aesthetics (clouds, mountains, bamboo)
- No religious symbols or medical terminology

## 🎯 Performance Targets

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: 90+

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact

- Website: https://orientalwellness.com
- Email: support@orientalwellness.com
- Social: @orientalwellness

---

Made with 💚 for mindful movement worldwide.
